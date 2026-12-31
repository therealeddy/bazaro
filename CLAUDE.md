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

- `ui` e `shared` não têm build: os apps compilam o TypeScript deles junto com o próprio código (no Next, pelo `transpilePackages` do `next.config.ts`; na API, o tsdown embute o `shared` no bundle pelo `noExternal`), e os imports não levam extensão.
- `monitoring` é compilado pra JavaScript (`dist/`), e os imports levam `.js`, porque cada app instala o SDK do Sentry que ele usa.

### `packages/shared`

- Os schemas do zod e os tipos que a API e o dashboard usam juntos (o contrato da API) ficam em `src/modules/<módulo>/`, em `schemas.ts` e `types.ts`. O que só um app usa fica no app.
- O dashboard estende os schemas do `shared` quando o formulário precisa de algo só da tela, sem repetir as regras.
- O import diz a pasta de onde vem (`@bazaro/shared/modules`, `@bazaro/shared/i18n`, `@bazaro/shared/errors`); não existe import pela raiz do pacote.

### `packages/ui`

- Cada componente numa pasta em `src/components/` (`Button/index.tsx`); `styles.ts` só quando há algo específico. Componentes da mesma família ficam juntos numa pasta, sem repetir o nome dela nas subpastas (`Theme/Toggle`, `Theme/Script`).
- Utilitários em `src/utils/` e o tema em `src/theme/theme.css` (tokens de cor, fonte e o estilo base comum a todos os apps).
- Componente não tem texto escrito dentro dele: o texto vem por prop, do app que usa o componente. Assim cada app passa o texto no seu idioma.

### Cores e tema

Os componentes são os mesmos em todas as lojas; o que muda são as cores. Cada lojista vai poder personalizar as cores da loja, no tema escuro e no claro.

- As cores são tokens (`--color-*`) em `packages/ui/src/theme/theme.css`, com um valor padrão em cada tema. O storefront aplica as cores do lojista sobrescrevendo esses tokens.
- Componente usa só as classes dos tokens (`bg-primary`, `text-muted`), nunca hex nem a paleta do Tailwind, que está desligada.

### `packages/monitoring`

- Erros vão pro Sentry por este pacote. Nunca importar `@sentry/*` direto num app; o que faltar entra no pacote.

### `apps/api`

- Roda no Node, mas o build passa pelo tsdown, que junta o código num arquivo só. Por isso os imports não levam extensão, igual nos fronts.
- Cada módulo em `src/modules/<módulo>/` tem `controller.ts`, `docs.ts`, `repository.ts`, `routes.ts` e `service.ts`; `types.ts` (tipos que só a API usa) só quando precisa. Os schemas do zod vêm do `packages/shared`. Fora isso, só `messages/` e `helpers/`.
- A documentação (Swagger) sai do `docs.ts` de cada módulo, gerada dos schemas do `shared`: rota nova entra nele. Os resumos e as descrições ficam em português; nomes, campos e exemplos, em inglês. Fica em `/swagger`, aberta no local, com usuário e senha (`SWAGGER_USERNAME` e `SWAGGER_PASSWORD`) em dev e desligada em produção.
- As migrations são criadas em local com `pnpm db:migrate` e vão no commit. No Railway, o pre-deploy roda `npm run db:deploy`, que só aplica as pendentes.

### `apps/landing`

- Cada seção fica em `src/sections/<Seção>/`, com os subcomponentes dela em `components/`.
- O landing precisa ranquear bem no Google: a página é estática, com metadados, `hreflang`, sitemap e dados estruturados (JSON-LD). Mudanças nele não podem quebrar isso.

## Comandos

Todos rodam da raiz.

| Comando                                       | O que faz                                                 |
| --------------------------------------------- | --------------------------------------------------------- |
| `pnpm dev`                                    | Sobe todos os apps em modo watch                          |
| `pnpm build` / `pnpm test` / `pnpm typecheck` | Build, testes e checagem de tipos de todos os pacotes     |
| `pnpm test:coverage` / `pnpm test:e2e`        | Testes com cobertura / testes E2E                         |
| `pnpm test:e2e:ui`                            | Testes E2E na interface do Playwright, vendo o navegador  |
| `pnpm lint` / `pnpm lint:fix`                 | ESLint: confere / corrige o que der                       |
| `pnpm format:check` / `pnpm format`           | Prettier: confere / formata os arquivos                   |
| `pnpm docker:up` / `pnpm docker:down`         | Sobe e derruba o Postgres e o Redis locais                |
| `pnpm db:migrate`                             | Cria e aplica as migrations do Prisma no banco local      |
| `pnpm db:generate` / `pnpm db:studio`         | Gera o client do Prisma / abre o Prisma Studio            |
| `pnpm commit`                                 | Commit guiado no padrão Conventional Commits (commitizen) |

Pra rodar num app ou pacote só, passar o filtro do Turborepo: `pnpm dev --filter=@bazaro/api`, `pnpm test --filter=@bazaro/ui`. Scripts que não passam pelo Turborepo (`test:watch`, `db:deploy`) rodam com `pnpm --filter @bazaro/<app> <script>`.

Antes de dizer que uma mudança está pronta, rodar `pnpm format:check`, `pnpm lint` e `pnpm typecheck`. Testes e build ficam pro CI.

## Código

- Tudo em inglês: código, nomes de arquivos e pastas, commits. Só este arquivo, o `README.md` e as descrições de PR são em português.
- Clean code: o código é escrito pra outro dev abrir e entender sem ajuda. Nomes que dizem o que a coisa é ou faz, funções e componentes pequenos com uma responsabilidade só, nada duplicado e cada arquivo organizado do mesmo jeito que os vizinhos.
- Sem comentários no código: se algo precisa de comentário pra ser entendido, o código é que precisa melhorar.
- Pasta que agrupa vários módulos (componentes, utilitários, seções…) tem um `index.ts` que exporta o que tem dentro, e quem usa importa da pasta.
- O estilo é do Prettier e do ESLint; não brigar com eles.

## Dependências

- Instalar no pacote que usa, não na raiz: `pnpm add <pacote> --filter @bazaro/<app>`. A raiz só tem as ferramentas do monorepo.
- Dependência usada por mais de um app ou pacote do monorepo vai no `catalog` do `pnpm-workspace.yaml` e é referenciada como `"catalog:"`, pra todos usarem a mesma versão. Dependência usada num lugar só fica com a versão no `package.json` dele, mesmo que tenha pacotes irmãos que andam juntos (como os do Prisma na API).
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

## Idiomas (i18n)

Os apps falam português (`pt-BR`, o padrão) e inglês americano (`en-US`).

- A lista de idiomas, o padrão e o `isLocale` (confere se um valor salvo é um idioma válido) ficam em `packages/shared`. Nenhum app escreve essa lista na mão.
- Cada app guarda as próprias traduções em `src/i18n/messages/<idioma>.json`. O `pt-BR.json` é a referência: o tipo das mensagens sai dele, e o `en-US.json` precisa ter as mesmas chaves.
- O texto nunca fica escrito no componente; vem das mensagens. Quando uma lista tem ícone ou configuração, as chaves do JSON viram os ids dos itens no código.
- Biblioteca: `next-intl` no landing e `use-intl` (o núcleo dela) no dashboard e na API, todos com o mesmo formato de mensagem (ICU).
- **Landing**: português em `/` e inglês em `/en`, sem detecção automática.
- **Dashboard**: idioma salvo no `localStorage`, `pt-BR` se não houver nada salvo. Em `src/i18n/messages/` ficam só as mensagens usadas em mais de um lugar; cada página ou layout guarda as suas numa pasta `messages/` própria.
- **API**: idioma da requisição pelo header `Accept-Language`, escolhido pelo `resolveLocale` (cai no `pt-BR` quando não reconhece); o tradutor fica em `res.locals.t`. Em `src/i18n/messages/` ficam só as mensagens gerais; cada módulo guarda as suas em `src/modules/<módulo>/messages/`, com as chaves prefixadas pelo nome dele (`users.errors.emailAlreadyInUse`).
- **Storefront**: ainda vai ser desenvolvido.

## localStorage e cookies

As chaves de `localStorage` de cada front ficam na constante `storageKeys`, em `src/utils/storage.ts`, no formato `@bazaro:<nome>`. Na API, cada módulo guarda os nomes dos cookies dele em `helpers/cookies.ts`, em snake_case (`access_token`), porque cookie não aceita `@` nem `:` no nome; quem precisa ler um cookie de outro módulo usa a função dele (`readAccessToken`).

## Testes

- Vitest, com os testes em `tests/` repetindo o caminho do `src/` (`src/utils/get-initials.ts` → `tests/utils/get-initials.test.ts`). O landing não tem testes.
- Componentes com Testing Library.
- API: rotas com Supertest, num banco de testes separado do de desenvolvimento, e serviços externos (gateway de pagamento, APIs de terceiros) simulados com MSW, sem chamar o serviço de verdade.
- E2E com Playwright em `apps/dashboard/e2e/`, num navegador de verdade, contra a API e um banco próprio (`bazaro_e2e`). Cobre só os fluxos críticos.
- Cobertura mínima de 90% em cada pacote, conferida no CI.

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
