# Site — Bernardo Sales

Site-vitrine do advogado **Bernardo Sales** (origem Git / Estúdio Sites).

- Layout e rotas neste repositório
- Textos, depoimentos e WhatsApp via `GET /api/site-vitrine/bernardo-sales` (com fallback local)
- Domínio legado `bernardosales.adv.br` permanece no WordPress até cutover explícito

## Dev

```bash
pnpm install
pnpm dev
```

Build Worker:

```bash
pnpm build
```

## Publicar

Pelo painel (tenant `bernardo-sales`, origem Git) ou:

```bash
gh workflow run publicar-site-git.yml \
  -R thiago-tap/plataforma-fotografos \
  -f tenant=bernardo-sales \
  -f repoUrl=https://github.com/thiago-tap/site-bernardo-sales
```
