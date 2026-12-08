# PrideFly (pridefly.com)

Plataforma de marketing e publicidade sobre seguros de viagem para viajantes LGBTQ+. Gerida pela Ownizo, Unipessoal Lda.
Não vende seguros e não é mediador. O comparador é o widget (iframe) da HelloSafe, o mediador de seguros (HELLO SAFE SAS, ORIAS 21008038), configurado em `src/widget.ts` (ref de afiliado 5uvvbc8h-2upmr66b, contact=0).
Páginas legais (aviso legal, privacidade, termos) em `src/content/legal/`. Dados da Ownizo e da HelloSafe em `src/content/legal/data.ts`.
Sem GTM/GA nem cookies. Contador de visitas próprio em `src/components/VisitTracker.astro`: envia as visitas e os eventos do widget HelloSafe (quote_viewed, offer_clicked, sale_confirmed) para o CRM (admin.adlerrochefort.com/api/site-track, módulo Site visits, repo ownizo/adlerpro). Excluir as próprias visitas: abrir `pridefly.com/?no-count=1` uma vez em cada dispositivo.

- Astro 6, páginas estáticas com o adapter `@astrojs/netlify`: só as rotas com `prerender = false` (API de teste e webhook) correm como funções Netlify. `npm install && npm run build` → `dist/` + `.netlify/`. Desenvolvimento: `npm run dev`.
- Línguas: `/pt` (português europeu, PT-PT), `/en`, `/es`, `/fr`, `/de`. A raiz `/` é uma página de escolha de língua (x-default).
- Textos: `src/content/{pt,en,es,fr,de}.ts`. Rotas e slugs traduzidos: `src/routes.ts`.
- Logo: `public/brand/` (gerado por `scripts/build_logo.py`).
- Regra: a franquia é sempre mencionada, nunca omitida.
- Publicado no Netlify a partir de `main` em github.com/ownizo/pridefly.

## API HelloSafe (Travel Insurance API / Atlas)

O comparador público continua a ser o widget. A API serve para testes e para o futuro MCP.

- Cliente reutilizável (só servidor): `src/lib/atlas/` (`getMeta`, `createQuote`, `createLink`, `listSales`, `verifyAtlasWebhook`). Assinatura v2 no servidor; o segredo nunca vai para o browser.
- Página de teste interna: `/teste-api` (noindex, fora do sitemap e do menu). Chama `/api/teste-api/{status,meta,quotes,links,sales,webhooks}`, protegidas pelo cabeçalho `x-test-token`.
- Webhook de vendas: `POST /api/webhooks/hellosafe` (sale.confirmed / sale.cancelled, assinatura v1). Sem `ATLAS_WEBHOOK_SECRET` responde 503. Não envia emails; regista um resumo no log da função e em memória.
- Variáveis de ambiente (Netlify → Site configuration → Environment variables; localmente num `.env` ignorado pelo git, ver `.env.example`):
  - `ATLAS_KEY_ID` (ak_test_… sandbox ou ak_live_… produção) e `ATLAS_SIGNING_SECRET`
  - `ATLAS_TEST_PAGE_TOKEN`: token pedido pela página de teste. Sem ele, as rotas de teste recusam tudo.
  - `ATLAS_WEBHOOK_SECRET`: segredo do webhook de vendas (painel HelloSafe → Técnico → Webhooks).
- Sandbox: preços fictícios e quota diária; o link de subscrição sandbox pode abrir o funil real (não pagar).
