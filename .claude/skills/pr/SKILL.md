---
name: pr
description: Lê o que a branch atual muda, escreve o título e a descrição do PR seguindo o template, sugere os commits e mostra os comandos pra commitar, dar push e abrir o PR. Usar quando o usuário terminou um trabalho e quer abrir um PR, ou quer só preparar os commits.
argument-hint: <observações opcionais>
---

# Preparar pull request

Observações do usuário: $ARGUMENTS

Esta skill não commita, não dá push e não abre o PR: ela escreve o texto e entrega os comandos pro usuário rodar. Pode ler o repositório (`git status`, `git log`, `git diff`, `git branch`, `git fetch`, `gh pr view`), mas nunca rode comando que mude branch, histórico ou o remoto.

Se o usuário disser que só quer commitar (sem abrir PR agora), faça os passos 1 e 3 e entregue só os comandos de commit.

## 1. Conferir a branch

- `git branch --show-current`. Se for `develop` ou `main`, pare: essas branches só mudam por PR. Sugira a skill `/branch` primeiro.
- Base: `release/*` e `hotfix/*` vão pra `main`; o resto vai pra `develop`.
- `git fetch origin` e leia tudo o que a branch muda em relação a `origin/<base>`: os commits (`git log --oneline origin/<base>..HEAD`), o diff commitado (`git diff origin/<base>...HEAD`) e o que ainda não foi commitado (`git status --short` e `git diff`, incluindo arquivos novos).
- Se não houver nenhuma mudança, avise e pare.

## 2. Título e descrição

- Título no formato Conventional Commits, em inglês (`tipo: descrição`), resumindo a branch inteira.
- Descrição em português, preenchendo as seções de `.github/pull_request_template.md` sem os comentários `<!-- -->`. Curta: explicar o porquê, não repetir o diff. Em "Como testar", só o que foi testado de verdade; o resto vira passo pro revisor. Sem linha de assinatura ou de "gerado por IA".

Mostre e espere o usuário aprovar ou pedir ajuste.

## 3. Commits

Se houver mudanças não commitadas, sugira como dividir em commits: cada um com uma mensagem Conventional Commits em inglês e a lista de arquivos. Um commit por assunto (ex.: refactor separado de feature); se for tudo um assunto só, um commit basta. Nunca inclua `.env` nem arquivos de fora do escopo da branch.

Mostre e espere a aprovação. Se não houver nada pra commitar, pule pro passo 4.

## 4. Entregar os comandos

Depois de tudo aprovado, salve a descrição num arquivo temporário fora do repositório e passe os comandos num bloco só, na ordem:

```
git add <arquivos do commit 1>
git commit -m "<mensagem 1>"
git add <arquivos do commit 2>
git commit -m "<mensagem 2>"
git push origin <branch>
gh pr create --base <base> --title "<título>" --body-file "<caminho completo do arquivo>"
```

No bloco, só sugira `git add .` quando o commit leva tudo; senão, liste os arquivos. Avise que, se o hook do commitlint recusar uma mensagem ou o push for rejeitado, é pra mandar o erro que você ajusta; nunca sugira `--force`, `--no-verify` ou `--amend`. Lembre que a revisão automática (`Claude review`) e o `ci` vão rodar no PR.

## Casos especiais

- `release/*`: rode `git log --oneline origin/<branch>..origin/main` (ou `HEAD..origin/main` se a branch ainda não está no remoto). Se houver commits, avise que a `main` tem commits que a branch não tem e que o PR vai ficar bloqueado até a branch ser atualizada; o jeito mais simples é o botão "Update branch" no PR. Depois do merge na `main`, passe os comandos da tag:

  ```
  git switch main
  git pull --ff-only
  git tag vX.Y.Z
  git push origin vX.Y.Z
  ```

- `hotfix/*`: depois do merge na `main`, passe os comandos da tag (iguais aos da release) e o do segundo PR, da mesma branch pra `develop`: `gh pr create --base develop --head <branch>`. Antes, rode `git log --oneline HEAD..origin/develop`: se houver commits, avise que a branch precisa ser atualizada com a `develop` antes do merge.
