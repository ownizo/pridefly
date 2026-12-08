# PrideFly (pridefly.com)

Site de informação e comparação de seguros de viagem para viajantes LGBTQ+. Gerido pela Ownizo, Unipessoal Lda.
Não vende seguros. O comparador é um marcador de posição (não ligado a nenhuma seguradora, não mostra preços, não recolhe dados).

- Astro 6, estático. `npm install && npm run build` → `dist/`. Pré-visualização: `npx astro preview`.
- Línguas: `/pt` (português europeu, PT-PT), `/en`, `/es`, `/fr`, `/de`. A raiz `/` é uma página de escolha de língua (x-default).
- Textos: `src/content/{pt,en,es,fr,de}.ts`. Rotas e slugs traduzidos: `src/routes.ts`.
- Logo: `public/brand/` (gerado por `scripts/build_logo.py`).
- Regra: a franquia é sempre mencionada, nunca omitida.
- Ainda NÃO publicado: falta repositório remoto / Netlify / DNS, com o OK do Hugo.
