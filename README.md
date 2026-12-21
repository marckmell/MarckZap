# MarckZap

Plataforma open source de automação de atendimento no WhatsApp para pequenos
negócios brasileiros: CRM de leads, chat com IA e leitura de comprovantes de
pagamento por OCR, em um único painel.

> Open-source WhatsApp customer-service automation platform for Brazilian
> small businesses: lead CRM, AI chat and OCR payment-receipt reading in a
> single dashboard.

## O que ele faz

- **Atendimento no WhatsApp** — instâncias via Evolution API, com webhook de
  mensagens recebidas (`src/app/api/whatsapp/webhook`).
- **Chat com IA** — respostas geradas por modelos de linguagem via OpenRouter
  (`src/services/openrouter.ts`, rota `src/app/api/chat`).
- **CRM de leads** — pipeline e tabela de leads com status
  (novo, contato, convertido, perdido), multi-empresa.
- **OCR de comprovantes** — upload de imagem/PDF e extração de texto com
  Tesseract.js e pdf-parse (`src/app/api/ocr`).
- **Dashboard** — métricas, gráficos de conversão e origem de leads.
- **Autenticação e banco** — Supabase Auth + Postgres com Row Level Security
  (schema em `supabase/`).

## Stack

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Supabase ·
Evolution API · OpenRouter · Tesseract.js

## Como rodar

Pré-requisitos: Node.js 20+ e um projeto no [Supabase](https://supabase.com).

```bash
git clone https://github.com/marckmell/MarckZap.git
cd MarckZap
npm install
cp .env.example .env.local   # preencha as variáveis
npm run dev
```

Abra http://localhost:3000.

### Banco de dados

Execute os SQLs de `supabase/` no SQL Editor do seu projeto Supabase, nesta
ordem: `schema.sql`, `schema_update.sql`, `update_leads_schema.sql` e
`rls_policies.sql`.

### Primeiro acesso

Ainda não há tela de cadastro: o primeiro usuário é criado no painel do
Supabase.

1. Em **Authentication → Users**, crie o usuário (e-mail e senha).
2. No **SQL Editor**, crie a empresa e vincule o usuário a ela:

```sql
insert into companies (name) values ('Minha Empresa') returning id;
insert into profiles (id, company_id, role)
values ('<id-do-usuario>', '<id-da-empresa>', 'admin');
```

3. Entre em `/login` com esse e-mail e senha.

Para o WhatsApp, você precisa de uma instância da
[Evolution API](https://github.com/EvolutionAPI/evolution-api) rodando
(self-hosted) e apontar `EVOLUTION_API_URL`/`EVOLUTION_API_KEY` para ela.

### Variáveis de ambiente

Veja `.env.example`. As chaves de Evolution API e OpenRouter são usadas só no
servidor; nunca exponha essas chaves no navegador.

## Estrutura

```
src/app/          páginas (landing, login, dashboard) e rotas de API
src/components/   componentes de CRM, chat, dashboard e layout
src/services/     integrações (WhatsApp/Evolution API, IA/OpenRouter)
src/lib/          clientes Supabase (browser e servidor)
supabase/         schema do banco e políticas RLS
```

## Status

Projeto em desenvolvimento ativo, mantido por
[Márcio Domiciano](https://github.com/marckmell). Contribuições são
bem-vindas: abra uma issue ou um pull request.

## Licença

[MIT](LICENSE)
