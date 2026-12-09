# Guia Fortaleza 085

Guia de restaurantes, cafés, bares, lugares para date e passeios em Fortaleza.
Site estático (`public/index.html`) + Netlify Functions + Netlify Blobs.

## Estrutura
- `public/index.html` — o site inteiro (HTML, CSS e JS num arquivo só)
- `netlify/functions/locais.mjs` — lista, adiciona, edita e exclui lugares (`/api/locais`)
- `netlify/functions/google.mjs` — fotos, nota e comentários do Google de um lugar (`/api/google`)
- `netlify/functions/foto.mjs` — entrega as fotos do Google sem expor a chave (`/api/foto`)
- `netlify/functions/buscar.mjs` — busca no Google para o "Adicionar rápido" (`/api/buscar`)
- `netlify/lib/seed.mjs` — os 53 lugares iniciais (gravados uma única vez no primeiro acesso)

## Variáveis na Netlify (escopo Functions)
- `EDIT_CODE` — opcional. Sem ela, qualquer pessoa pode adicionar, editar e excluir; com ela, o site pede esse código
- `GOOGLE_PLACES_KEY` — chave da Google Places API (New), para fotos, comentários e busca

## Deploy
Conectar este repositório na Netlify (ramo `main`). Não há etapa de build.
