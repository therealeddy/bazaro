# Bazaro

Marketplace multi-tenant de produtos digitais. Cada lojista tem uma loja servida no próprio subdomínio do domínio do projeto.

## Estrutura

Monorepo com pnpm workspaces e Turborepo, Node 24 e TypeScript em tudo.

| Pasta                 | O que é                                                   | Deploy  |
| --------------------- | --------------------------------------------------------- | ------- |
| `apps/api`            | API em Express                                            | Railway |
| `apps/dashboard`      | Painel do lojista, SPA em React + Vite                    | Vercel  |
| `apps/landing`        | Site institucional em Next.js                             | Vercel  |
| `apps/storefront`     | Páginas das lojas em Next.js                              | Vercel  |
| `packages/ui`         | Componentes e tema (Tailwind + Radix) usados pelos fronts |         |
| `packages/shared`     | Código compartilhado entre os apps                        |         |
| `packages/monitoring` | Configuração do Sentry pra cada plataforma                |         |
| `packages/config`     | Presets de ESLint e tsconfig (só desenvolvimento)         |         |

### Como os pacotes são usados

- `shared` e `monitoring` também são usados pela API, que roda direto no Node. Por isso eles são compilados pra JavaScript (`dist/`), e os imports levam `.js`.
- `ui` só é usado pelos fronts, que já têm um bundler. Por isso ele não tem build: os apps compilam o TypeScript dele junto com o próprio código (no Next, pelo `transpilePackages` do `next.config.ts`), e os imports não levam extensão.

### `packages/ui`

- Cada componente numa pasta em `src/components/` (`Button/index.tsx`); `styles.ts` só quando há algo específico.
- Utilitários em `src/utils/` e o tema em `src/theme/theme.css` (tokens de cor, fonte e o estilo base comum a todos os apps).
- Componente não tem texto escrito dentro dele: o texto vem por prop, do app que usa o componente. Assim cada app passa o texto no seu idioma.

### `packages/monitoring`

- Erros vão pro Sentry por este pacote. Nunca importar `@sentry/*` direto num app; o que faltar entra no pacote.

## Comandos

Todos rodam da raiz.

| Comando                                       | O que faz                                                    |
| --------------------------------------------- | ------------------------------------------------------------ |
| `pnpm dev`                                    | Sobe todos os apps em modo watch                             |
| `pnpm dev:<app>`                              | Sobe um app só (`api`, `dashboard`, `landing`, `storefront`) |
| `pnpm build` / `pnpm test` / `pnpm typecheck` | Build, testes e checagem de tipos de todos os pacotes        |
| `pnpm lint` / `pnpm lint:fix`                 | ESLint: confere / corrige o que der                          |
| `pnpm prettier` / `pnpm prettier:fix`         | Prettier: confere / formata os arquivos                      |
| `pnpm docker:up` / `pnpm docker:down`         | Sobe e derruba o Postgres e o Redis locais                   |
| `pnpm commit`                                 | Commit guiado no padrão Conventional Commits (commitizen)    |

Pra rodar outra tarefa num app só: `pnpm turbo run <tarefa> --filter=@bazaro/<app>`.

Antes de dizer que uma mudança está pronta, rodar `pnpm prettier`, `pnpm lint` e `pnpm typecheck`. Testes e build ficam pro CI.

## Código

- Tudo em inglês: código, nomes de arquivos e pastas, commits. Só este arquivo e as descrições de PR são em português.
- Clean code: o código é escrito pra outro dev abrir e entender sem ajuda. Nomes que dizem o que a coisa é ou faz, funções e componentes pequenos com uma responsabilidade só, nada duplicado e cada arquivo organizado do mesmo jeito que os vizinhos.
- Sem comentários no código: se algo precisa de comentário pra ser entendido, o código é que precisa melhorar.
- Pasta que agrupa vários módulos (componentes, utilitários, seções…) tem um `index.ts` que exporta o que tem dentro, e quem usa importa da pasta.
- O estilo é do Prettier e do ESLint; não brigar com eles.

## Dependências

- Instalar no pacote que usa, não na raiz: `pnpm add <pacote> --filter @bazaro/<app>`. A raiz só tem as ferramentas do monorepo.
- Versão usada por mais de um pacote, ou que precisa andar junto com outra, vai no `catalog` do `pnpm-workspace.yaml` e é referenciada como `"catalog:"`.
- Código que roda em produção vai em `packages/shared` ou `packages/monitoring`, nunca em `packages/config`.

## Variáveis de ambiente

Cada app tem um `.env` só pro ambiente local (pode ser lido e editado, nunca vai pro Git) e um `.env.example` com as variáveis que existem. Em dev e produção, os valores da API ficam no Railway e os dos fronts nas vars e secrets do GitHub Actions, passados no build pelo `cd.yml`.

O que pode ser segredo:

- **Next**: sem prefixo só existe no servidor e pode ser segredo; com `NEXT_PUBLIC_` vai pro navegador e é pública.
- **Vite (dashboard)**: não tem servidor, todo o código vai pro navegador. Só as variáveis `VITE_` chegam no código, e qualquer pessoa consegue ver o valor delas; nunca coloque segredo numa `VITE_`.
- **API**: tudo roda no servidor, pode ser segredo.

Ao criar uma variável:

1. Adicionar no `.env.example` do app.
2. Se for obrigatória, adicionar no schema do zod em `src/config/env.ts` (sem ela o app não sobe). Como o CI faz o build sem `.env`, colocar também um valor de exemplo no `env` do passo de build do `ci.yml`.
3. Se o front usa a variável no build, adicionar no `turbo.json`, senão o Turborepo não repassa: em `env` se ela muda o resultado do build (como as `NEXT_PUBLIC_`), em `passThroughEnv` se for segredo.
4. Avisar que o valor precisa ser configurado em dev e produção.

## Git workflow

O projeto segue o Gitflow. `main` é produção e `develop` é o ambiente de dev; as duas só mudam por PR, com o check `ci` passando e a branch atualizada com a base.

Quem roda os comandos git é o usuário. O Claude não commita, não dá push e não abre PR: as skills `/branch` e `/pr` decidem o nome, escrevem os textos e entregam os comandos prontos.

### Branches

| Tipo        | Quando                                                | Sai de    | Volta pra          |
| ----------- | ----------------------------------------------------- | --------- | ------------------ |
| `feature/*` | funcionalidade nova                                   | `develop` | `develop`          |
| `fix/*`     | correção de algo que ainda não está em produção       | `develop` | `develop`          |
| `chore/*`   | configuração, dependências, ferramentas, testes, docs | `develop` | `develop`          |
| `ci/*`      | workflows do GitHub Actions                           | `develop` | `develop`          |
| `release/*` | levar o que está na `develop` pra produção            | `develop` | `main`             |
| `hotfix/*`  | correção urgente de um bug que já está em produção    | `main`    | `main` e `develop` |

`feature`, `fix`, `chore` e `ci` têm nome curto em inglês e kebab-case (`feature/store-signup`). `release` e `hotfix` têm a versão no nome (`release/0.3.0`, `hotfix/0.3.1`), seguindo semver a partir da última tag: algum `feat` desde a tag sobe o minor; só correções sobem o patch.

### Do trabalho ao deploy

1. **Começar**: `/branch` sugere o nome e passa os comandos pra criar a branch a partir da base certa.
2. **Commitar**: mensagens em Conventional Commits (`tipo: descrição`, em inglês). O commitlint, no hook `commit-msg` do Husky, recusa o que estiver fora do padrão, e o lint-staged formata os arquivos no `pre-commit`.
3. **Abrir o PR**: `/pr` escreve o título (Conventional Commits) e a descrição em português seguindo o template, sugere os commits e passa os comandos de push e `gh pr create`.
4. **Revisar**: no PR rodam o `ci` (format, lint, typecheck, test e build) e o `Claude review`, que segue `.claude/agents/reviewer.md`.
5. **Mergear**: merge na `develop` publica em dev automaticamente pelo `cd.yml`.

### Release

1. `/branch` pra criar `release/x.y.z` a partir da `develop`.
2. `/pr` pra abrir o PR pra `main`. Como a `main` guarda o commit de merge da release anterior, o PR costuma aparecer desatualizado: é só clicar em "Update branch" no GitHub (nenhum arquivo muda).
3. Depois do merge, o deploy de produção espera uma aprovação manual no environment `production` do GitHub Actions.
4. Criar a tag da versão na `main` (`git tag vx.y.z` e `git push origin vx.y.z`).

### Hotfix

1. `/branch` pra criar `hotfix/x.y.z` a partir da `main`.
2. PR pra `main`, aprovação do deploy e tag, igual à release.
3. Segundo PR da mesma branch pra `develop`, pra correção não se perder na próxima release.
