# Bazaro

Marketplace multi-tenant de produtos digitais. Cada lojista tem uma loja, servida no próprio subdomínio (`<slug>.usebazaro.com`).

## Stack

Monorepo com pnpm workspaces + Turborepo, Node 24, TypeScript em tudo.

| Pasta                 | O que é                                                         | Porta | Deploy  |
| --------------------- | --------------------------------------------------------------- | ----- | ------- |
| `apps/api`            | API em Express                                                  | 3333  | Railway |
| `apps/dashboard`      | Painel do lojista, SPA React + Vite                             | 5173  | Vercel  |
| `apps/landing`        | Site institucional, Next.js                                     | 3000  | Vercel  |
| `apps/storefront`     | Páginas das lojas, Next.js                                      | 3001  | Vercel  |
| `packages/shared`     | Código compartilhado entre os apps                              |       |         |
| `packages/monitoring` | Configuração do Sentry pra cada plataforma                      |       |         |
| `packages/ui`         | Componentes e tema (Tailwind + Radix) usados pelos fronts       |       |         |
| `packages/config`     | Presets de ESLint e tsconfig (só ferramenta de desenvolvimento) |       |         |

## Comandos

Rodar da raiz:

- `pnpm dev`: todos os apps em modo watch
- `pnpm lint`, `pnpm format:check`, `pnpm typecheck`, `pnpm test`, `pnpm build`
- `pnpm turbo run <task> --filter=@bazaro/<app>`: só um app
- `pnpm docker:up` / `pnpm docker:down`: Postgres e Redis locais

Antes de dizer que uma mudança está pronta, rodar `pnpm format:check`, `pnpm lint` e `pnpm typecheck`. Testes e build ficam pro CI.

## Regras de código

- Tudo do projeto em inglês: código, nomes de arquivos e pastas, commits. Só as descrições de PR e este arquivo são em português.
- Comentários curtos só quando explicam o porquê de algo que não é óbvio; não comentar o que o código já diz.
- O estilo é do Prettier e do ESLint; não brigar com eles.
- No `packages/ui`, cada componente fica numa pasta própria em `src/components/` (`Button/index.tsx`). Classes do Tailwind ficam direto no JSX; `styles.ts` só existe quando há algo específico, como as variantes do `cva`. O que não é componente vai em `src/utils/`, e o tema (CSS) em `src/theme/`. `components/` e `utils/` têm um `index.ts` que exporta o que tem dentro, e o `src/index.ts` exporta os dois. O pacote não tem build: os apps importam o TypeScript direto (`transpilePackages` no Next), então os imports não levam extensão. Componente do ui não tem texto fixo: o que aparece na tela ou é lido pelo leitor de tela (`aria-label`) chega por prop, já no idioma do app. Estilo base que vale pra todos os apps (como a rolagem suave) fica no `theme.css`.
- Na landing, `src/app/` só tem os arquivos que o Next exige ali (`layout`, `page`, `not-found`, `global-error`, `opengraph-image`, `robots`, `sitemap`). O resto vai em `sections/` (uma seção por arquivo), `components/` (uma pasta por componente, igual ao ui), `config/` (`env.ts`, `locale.ts`), `styles/` e `assets/`. `sections/` e `components/` têm um `index.ts` que exporta o que tem dentro.

## Textos e i18n

O i18n ainda não existe, mas os fronts já são escritos pra recebê-lo sem mexer nos componentes:

- Nenhum texto solto no JSX, nem `aria-label`. Cada seção (ou página) tem uma constante no topo com todos os textos dela; o JSX só lê dessa constante. A constante fica no próprio arquivo e não é exportada.
- Texto com valor dentro vira função (`` stepLabel: (number) => `Passo ${number}` ``), não concatenação no JSX: a ordem das palavras muda de idioma pra idioma.
- O idioma vem de `src/config/locale.ts`; `<html lang>`, Open Graph e `Intl` (preço, data) leem dali, nunca de um `'pt-BR'` escrito na mão.
- Quando o i18n entrar, cada constante vira o bloco daquela seção no arquivo de mensagens do idioma.

## Dependências

- Versão usada por mais de um pacote, ou que precisa andar junto com outra, vai no `catalog` do `pnpm-workspace.yaml` e é referenciada como `"catalog:"`.
- Nunca adicionar exceção no `minimumReleaseAge` do pnpm. Se a versão é nova demais, usar uma anterior.
- Código que roda em produção vai em `packages/shared` ou `packages/monitoring`, nunca em `packages/config`.

## Variáveis de ambiente

Cada app tem o seu `.env` na própria pasta, só pro ambiente local. O `.env` pode ser lido e editado, mas nunca vai pro Git; o `.env.example` mostra quais variáveis existem.

Onde ficam os valores:

| Ambiente       | API                             | Fronts                                                            |
| -------------- | ------------------------------- | ----------------------------------------------------------------- |
| Local          | `apps/api/.env`                 | `.env` de cada app                                                |
| Dev e produção | Variáveis do serviço no Railway | Vars e secrets do GitHub Actions, passadas no build pelo `cd.yml` |

O que é público e o que pode ser segredo (token, senha, chave):

- **Next**: variável sem prefixo só existe no servidor e pode ser segredo. Com `NEXT_PUBLIC_`, vai pro JavaScript do navegador e qualquer pessoa consegue ver.
- **Vite (dashboard)**: não tem servidor, todo o código roda no navegador. Só as `VITE_` chegam no código, e todas são públicas. Sem prefixo, a variável só existe no build (`vite.config.ts`).
- **API**: tudo roda no servidor, pode ser segredo.

Ao criar uma variável nova:

1. Adicionar no `.env.example` do app.
2. Se for obrigatória, adicionar no schema do zod em `src/config/env.ts` do app (a landing já tem): sem ela o `next dev`/`next build` nem sobe. Se o build roda no CI, passar um valor de exemplo no `ci.yml`.
3. Se o front usa no build, adicionar no `turbo.json` (`env`, ou `passThroughEnv` se for segredo), senão o Turborepo não repassa.
4. Avisar que o valor precisa ser configurado em dev e produção (Railway ou GitHub).

## Git e entrega

- Gitflow: `feature/*`, `fix/*`, `chore/*` e `ci/*` saem da `develop`; `release/x.y.z` vai da `develop` pra `main`; `hotfix/x.y.z` sai da `main` e é mergeado na `main` e de volta na `develop`.
- Commits no formato Conventional Commits (`tipo: descrição`). O commitlint, no hook `commit-msg` do Husky, recusa commit fora do padrão.
- `develop` e `main` só mudam por PR, com o check `ci` passando e a branch atualizada.
- Título do PR no formato Conventional Commits; descrição em português.
- Merge na `develop` publica em dev (`dev.usebazaro.com`); merge na `main` publica em produção (`usebazaro.com`) depois de uma aprovação manual.

## Monitoramento

Os erros vão pro Sentry pelo `@bazaro/monitoring`. Nunca importar `@sentry/*` direto num app; o que faltar entra no pacote.
