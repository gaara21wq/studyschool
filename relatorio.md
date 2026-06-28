# Sistema de Gestão Escolar
### Solução de Base de Dados para Instituições de Ensino

---

## 1. Visão Geral

O Sistema de Gestão Escolar é uma solução completa de base de dados desenvolvida para
centralizar, proteger e disponibilizar a informação de uma instituição de ensino. Construído
sobre o motor **PostgreSQL** — um dos SGBD mais robustos e fiáveis do mundo — e potenciado
pela plataforma **Supabase**, este sistema entrega segurança de nível profissional, uma
interface intuitiva e escalabilidade real, sem complexidade desnecessária.

---

## 2. Arquitetura da Base de Dados

O modelo de dados foi desenhado para refletir fielmente a realidade de uma escola, com
quatro tabelas interligadas:

| Tabela | Descrição |
|---|---|
| `perfis` | Gestão de utilizadores e controlo de acessos por papel (admin / consulta) |
| `alunos` | Registo completo dos alunos: número, nome, turma, data de nascimento e contacto |
| `disciplinas` | Catálogo de disciplinas por ano letivo, com código e créditos |
| `notas` | Avaliações por aluno, disciplina e período — escala de 0 a 20 valores |

A relação entre `alunos` e `disciplinas` é feita através da tabela `notas`, permitindo
que cada aluno tenha avaliações em múltiplas disciplinas e que cada disciplina abranja
múltiplos alunos — um modelo flexível e escalável.

A integridade dos dados está garantida por mecanismos nativos da base de dados:
- **Chaves estrangeiras com CASCADE** — eliminar um aluno remove automaticamente as suas notas, sem deixar registos inconsistentes
- **Restrições CHECK** — a base de dados rejeita automaticamente qualquer nota fora da escala válida (0–20)
- **Campos UNIQUE** — números de aluno e códigos de disciplina são sempre únicos no sistema

---

## 3. Segurança e Proteção de Dados

A segurança não é uma camada adicional — é uma característica central desta solução.

**Autenticação segura**
As credenciais dos utilizadores são geridas pelo módulo de autenticação do Supabase.
As passwords são sempre armazenadas com hash criptográfico, nunca em texto simples.

**Row Level Security (RLS) — segurança ao nível da linha**
Cada tabela possui políticas de acesso definidas diretamente na base de dados. Isto
significa que as regras de permissão estão na camada mais profunda do sistema:

- O utilizador **consulta** tem acesso exclusivo de leitura a todos os dados
- O utilizador **admin** tem controlo total — leitura, inserção, edição e remoção
- Qualquer tentativa de contornar estas regras pelo frontend é bloqueada diretamente pelo PostgreSQL

**Automação de perfis**
Um trigger ativo garante que cada novo utilizador registado no sistema recebe
automaticamente o seu perfil de acesso — sem intervenção manual e sem risco de inconsistência.

**Chaves de acesso segmentadas**
O frontend utiliza apenas a *anon key* (chave pública, limitada pelas políticas RLS).
A chave com privilégios totais nunca é exposta ao exterior.

**Transferência cifrada**
Toda a comunicação entre a aplicação e a base de dados é protegida por SSL/TLS.

**Backups automáticos**
O Supabase realiza cópias de segurança diárias, com capacidade de recuperação para
um ponto específico no tempo — os dados estão sempre salvaguardados.

---

## 4. Interface de Utilizador

A aplicação web disponibiliza uma experiência diferente consoante o papel do utilizador:

**Perfil Consulta**
Acesso imediato às três tabelas — alunos, disciplinas e notas. Pesquisa em tempo real
por nome, número, turma ou período. Visão completa dos dados, sem possibilidade de os alterar.

**Perfil Admin**
Todas as funcionalidades do perfil Consulta, acrescidas de inserção de novos registos em
qualquer tabela e remoção de entradas existentes. A interface adapta-se automaticamente
ao papel do utilizador — o Admin vê os controlos de edição; o Consulta não os vê sequer.

---

## 5. Conclusão — Potencialidades e Limitações

### Potencialidades

**PostgreSQL** é hoje um dos SGBD mais completos disponíveis no mercado. Suporta
transações ACID (garantindo que os dados nunca ficam em estado inconsistente), tipos de
dados avançados, e conta com décadas de maturidade e uma comunidade global ativa. É
utilizado em produção por empresas como Instagram, Spotify e GitHub.

**Supabase** posiciona-se como uma alternativa open-source ao Firebase, construída sobre
PostgreSQL. A plataforma entrega autenticação, API automática, painel de administração
visual e Row Level Security — tudo integrado — reduzindo drasticamente o tempo de
desenvolvimento sem sacrificar robustez. Os conhecimentos em SQL e modelação relacional
adquiridos nesta solução são totalmente transferíveis para qualquer outro SGBD relacional.

### Limitações

O **plano gratuito** do Supabase inclui algumas restrições operacionais: projetos inativos
podem ser pausados automaticamente, e existem limites de armazenamento e de utilizadores
autenticados — adequados para ambientes académicos e de teste, mas a considerar em
ambientes de produção com elevado volume.

As **políticas de RLS**, apesar de poderosas, exigem um conhecimento sólido para serem
configuradas corretamente. Uma política mal definida pode bloquear acessos legítimos ou,
em casos mais graves, expor dados que deveriam estar protegidos.

Por ser uma solução **cloud-hosted**, a disponibilidade do serviço está dependente de
ligação à internet e da infraestrutura do fornecedor — uma consideração relevante para
instituições com requisitos de disponibilidade offline ou de soberania de dados.

---

*Sistema desenvolvido com PostgreSQL 15 via Supabase · Segurança por Row Level Security · Interface web responsiva*
