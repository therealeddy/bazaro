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

O projeto segue o Gitflow, com dois ambientes e duas branches fixas:

| Branch    | Ambiente | Publica em                                        |
| --------- | -------- | ------------------------------------------------- |
| `develop` | dev      | domínio de dev, automaticamente a cada merge      |
| `main`    | produção | domínio principal, depois de uma aprovação manual |

Nenhuma das duas recebe commit direto: tudo entra por pull request, e o GitHub só libera o merge com o check `ci` passando e a branch atualizada com a base.

### Tipos de branch

Todo trabalho acontece numa branch própria, que sai de uma das duas fixas e volta pra ela por PR:

| Tipo        | Pra quê                                               | Sai de    | Volta pra          |
| ----------- | ----------------------------------------------------- | --------- | ------------------ |
| `feature/*` | funcionalidade nova                                   | `develop` | `develop`          |
| `fix/*`     | correção de algo que ainda não está em produção       | `develop` | `develop`          |
| `chore/*`   | configuração, dependências, ferramentas, testes, docs | `develop` | `develop`          |
| `ci/*`      | workflows do GitHub Actions                           | `develop` | `develop`          |
| `release/*` | levar o que está na `develop` pra produção            | `develop` | `main`             |
| `hotfix/*`  | correção urgente de um bug que já está em produção    | `main`    | `main` e `develop` |

As branches de trabalho têm nome curto em inglês e kebab-case (`feature/store-signup`). `release` e `hotfix` levam a versão no nome (`release/0.3.0`, `hotfix/0.3.1`).

### Versões

Cada release publicada ganha uma tag `vX.Y.Z` na `main`, em semver. A próxima versão sai dos commits desde a última tag: se entrou algum `feat`, sobe o minor (`0.2.1` → `0.3.0`); se só entraram correções e manutenção, sobe o patch (`0.3.0` → `0.3.1`). Um hotfix sempre sobe o patch.

### Commits

As mensagens seguem o Conventional Commits, em inglês (`feat: add store signup`). Dois hooks do Husky rodam a cada commit: o lint-staged formata os arquivos alterados no `pre-commit`, e o commitlint recusa a mensagem fora do padrão no `commit-msg`. Cada commit trata de um assunto só.

### Do desenvolvimento ao ambiente de dev

1. Uma branch de trabalho sai da `develop` atualizada.
2. O trabalho é commitado nela e, quando fica pronto, vai pro GitHub com um PR pra `develop`. O título do PR segue o Conventional Commits; a descrição, em português, segue o `.github/pull_request_template.md`.
3. No PR rodam dois workflows:
   - `ci`: prettier, lint, typecheck, testes e build dos pacotes afetados. É obrigatório pro merge.
   - `Claude review`: revisa o diff seguindo `.claude/agents/reviewer.md` e comenta no PR.
4. Com o `ci` verde, o PR é mergeado. O merge na `develop` dispara o `cd.yml`, que publica a API no Railway e os fronts na Vercel no ambiente de dev.

### Da `develop` pra produção (release)

1. Uma `release/x.y.z` sai da `develop` com tudo o que vai pra produção.
2. Ela abre um PR pra `main`. Como a `main` guarda o commit de merge da release anterior, que a `develop` não tem, o PR aparece desatualizado; o botão "Update branch" do GitHub traz esse commit sem mudar nenhum arquivo, e o `ci` roda de novo.
3. O merge na `main` dispara o `cd.yml` em produção, que espera uma aprovação manual no environment `production` do GitHub Actions antes de publicar.
4. Com produção no ar, a versão ganha a tag `vx.y.z` na `main`.

### Correção urgente em produção (hotfix)

1. Uma `hotfix/x.y.z` sai da `main`, porque a correção precisa partir do que está em produção.
2. Ela vai pra `main` por PR, passa pela mesma aprovação de deploy e ganha a tag, como uma release.
3. Depois, a mesma branch abre um segundo PR pra `develop`, pra correção não se perder na próxima release.
