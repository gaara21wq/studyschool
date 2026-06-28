import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const { email, nome, numero_aluno, data_nascimento, turma } = await req.json();

    if (!email || !nome || !numero_aluno || !turma) {
      return new Response(JSON.stringify({ error: "Campos obrigatórios em falta" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabaseAdmin = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    // 1. Convida o utilizador
    const { data: inviteData, error: inviteError } = await supabaseAdmin.auth.admin.inviteUserByEmail(email, {
      data: { nome, role: "aluno" },
      redirectTo: "https://studyschooll.netlify.app/reset.html",
    });

    if (inviteError) throw inviteError;

    const uid = inviteData.user.id;

    // 2. Insere na tabela alunos
    const { error: insertError } = await supabaseAdmin
      .from("alunos")
      .insert([{ id: uid, numero_aluno, nome, data_nascimento: data_nascimento || null, turma, email }]);

    if (insertError) throw insertError;

    // 3. Garante que o perfil tem role aluno
    await supabaseAdmin
      .from("perfis")
      .update({ role: "aluno", nome })
      .eq("id", uid);

    return new Response(JSON.stringify({ success: true }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Erro desconhecido";
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});