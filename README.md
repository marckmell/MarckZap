# MarckZap

[![Licença MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-green.svg)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-16-black.svg)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue.svg)](https://www.typescriptlang.org)

**▶ [Testar o painel agora (modo demonstração, sem cadastro)](https://marck-zap.vercel.app/login)**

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
- **Dashboard** — métricas reais de leads, conversões, mensagens e receita, com gráficos por mês e por status.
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

1. Rode os SQLs de `supabase/` (schema, atualizações e `rls_policies.sql`).
2. Abra `/cadastro`, crie a conta com o nome da empresa, e-mail e senha.
   A empresa e o perfil de administrador são criados automaticamente.
   (Se a confirmação de e-mail estiver ativa no seu Supabase, confirme o
   e-mail antes de entrar.)
3. Entre em `/login` e use o painel: dashboard com métricas reais, Kanban
   de leads, conversas com IA e OCR de comprovantes.

Para o WhatsApp, você precisa de uma instância da
[Evolution API](https://github.com/EvolutionAPI/evolution-api) rodando
(self-hosted), apontar `EVOLUTION_API_URL`/`EVOLUTION_API_KEY` para ela,
gravar o nome da instância em `companies.whatsapp_instance` e configurar o
webhook da instância para `https://seu-dominio/api/whatsapp/webhook`.
Mensagens recebidas criam o lead automaticamente e aparecem em Conversas.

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

## Contribuindo

Issues e pull requests são bem-vindos. Para rodar localmente, siga "Como rodar"
acima; para só ver a interface, use o modo demonstração
(`NEXT_PUBLIC_DEMO_MODE=1 npm run dev`), que libera o painel com dados de
exemplo, sem banco e sem login.

Se o MarckZap te ajudar, deixe uma ⭐ no repositório — ajuda o projeto a
chegar a mais pequenos negócios.
