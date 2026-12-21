# Contribuindo com o MarckZap

Obrigado pelo interesse! O MarckZap é uma plataforma open source de automação
de atendimento no WhatsApp para pequenos negócios brasileiros.

## Como começar

1. Faça um fork e clone o repositório.
2. `npm install`
3. Para ver a interface sem configurar banco: `NEXT_PUBLIC_DEMO_MODE=1 npm run dev`
4. Para o ambiente completo, copie `.env.example` para `.env.local`, preencha
   com suas chaves (Supabase, OpenRouter, Evolution API) e rode os SQLs de
   `supabase/` no seu projeto Supabase.

## Antes de abrir um pull request

- `npm run lint` sem erros
- `npm run build` aprovando
- Descreva o que mudou e por quê, em português ou inglês

## Issues

Relatos de bug com passos para reproduzir são muito bem-vindos. Ideias de
funcionalidade também — conte o problema do pequeno negócio que ela resolve.
