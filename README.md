# PrideFly (pridefly.com)

Plataforma de marketing e publicidade sobre seguros de viagem para viajantes LGBTQ+. Gerida pela Ownizo, Unipessoal Lda.
Não vende seguros e não é mediador. O comparador é o widget (iframe) da HelloSafe, o mediador de seguros (HELLO SAFE SAS, ORIAS 21008038), configurado em `src/widget.ts` (ref de afiliado 5uvvbc8h-2upmr66b, contact=0).
Páginas legais (aviso legal, privacidade, termos) em `src/content/legal/`. Dados da Ownizo e da HelloSafe em `src/content/legal/data.ts`.
Sem GTM/GA: o script de eventos da HelloSafe só põe eventos no `window.dataLayer` local da página de comparação.

- Astro 6, estático. `npm install && npm run build` → `dist/`. Pré-visualização: `npx astro preview`.
- Línguas: `/pt` (português europeu, PT-PT), `/en`, `/es`, `/fr`, `/de`. A raiz `/` é uma página de escolha de língua (x-default).
- Textos: `src/content/{pt,en,es,fr,de}.ts`. Rotas e slugs traduzidos: `src/routes.ts`.
- Logo: `public/brand/` (gerado por `scripts/build_logo.py`).
- Regra: a franquia é sempre mencionada, nunca omitida.
- Publicado no Netlify a partir de `main` em github.com/ownizo/pridefly.
