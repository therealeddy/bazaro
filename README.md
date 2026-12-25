# Bazaro

Marketplace multi-tenant de produtos digitais. Cada lojista tem uma loja no próprio subdomínio.

## Stack

Monorepo com pnpm workspaces e Turborepo, Node 24 e TypeScript.

| App               | O que é                          |
| ----------------- | -------------------------------- |
| `apps/api`        | API REST (Express + Prisma)      |
| `apps/dashboard`  | Painel do lojista (SPA em React) |
| `apps/landing`    | Site institucional (Next.js)     |
| `apps/storefront` | Páginas das lojas (Next.js)      |

## Como rodar

```bash
pnpm install
cp apps/api/.env.example apps/api/.env   # repetir pra cada app
pnpm docker:up
pnpm db:migrate
pnpm dev
```

## Scripts

| Comando                              | O que faz                        |
| ------------------------------------ | -------------------------------- |
| `pnpm dev`                           | Sobe todos os apps em modo watch |
| `pnpm build` / `pnpm typecheck`      | Build / checagem de tipos        |
| `pnpm lint` / `pnpm format:check`    | ESLint / Prettier                |
| `pnpm test` / `pnpm test:coverage`   | Testes unitários e de integração |
| `pnpm test:e2e` / `pnpm test:e2e:ui` | Testes E2E (Playwright)          |

Pra rodar num pacote só: `pnpm dev --filter=@bazaro/api`.
