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

## Acesso
- Dois logins: Diana e Ester (`netlify/lib/auth.mjs`). Cada uma cria a senha no primeiro acesso e troca em "Minha conta".
- `netlify/functions/auth.mjs` (`/api/auth`): entrar, trocar senha, sair. Senhas com scrypt em `usuarios/<nome>`, sessões em `sessoes/`.
- Visitante: entra sem senha ("Só quero olhar"), vê só a lista de lugares do guia, sem marcas pessoais nem indicações, e não edita.
- Caixa de indicações: `netlify/functions/sugestoes.mjs` (`/api/sugestoes`). Qualquer pessoa logada manda; só a Diana lê, aproveita (vira Indicação) ou apaga.
- Lugares são comuns; já conheci, favorito, nota, anotação e indicação são de cada uma (`marcas/<nome>/<id>`).
- Para zerar a senha de alguém: apagar o blob `usuarios/<nome>` no store `durnenes` (a pessoa cria outra no próximo acesso).

## O que serve (comida)

Cada lugar tem `comidas` (sushi, carnes, burger, pizza, massas, regional, mar, asia, mexicana, contemp, petisco, espetinho, cafe, drinks, cerveja, vinho). É um campo comum às contas, validado em `netlify/functions/locais.mjs` (`COMIDAS`) e mostrado como a fileira "Comer:" acima do filtro Para conhecer / Já conheci.

## Variáveis na Netlify (escopo Functions)
- `GOOGLE_PLACES_KEY` — chave da Google Places API (New), para fotos, comentários e busca

## Deploy
Conectar este repositório na Netlify (ramo `main`). Não há etapa de build.

## Vercel (desde 2026-12-15)

Também roda na Vercel (projeto `guia-fortaleza-085`, time dgrcreative): `api/*.mjs` envolvem as mesmas funções de `netlify/functions/`, e `netlify/lib/blobs.mjs` troca o Netlify Blobs por um único JSON privado no Vercel Blob (store `guia-fortaleza-dados`, variável `BLOB_READ_WRITE_TOKEN`). Na primeira leitura, se o JSON não existir, ele começa com `netlify/lib/dados-importados.json` (dados exportados da Netlify; fica fora do git). Publicar: `vercel deploy --prod` numa cópia com `.vercel/project.json` apontando para o projeto.
