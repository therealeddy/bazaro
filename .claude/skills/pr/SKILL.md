---
name: pr
description: Lê o que a branch atual muda, escreve o título e a descrição do PR, sugere os commits e mostra os comandos pra commitar, dar push e abrir o PR. Usar quando o usuário terminou um trabalho e quer abrir um PR, ou quer só preparar os commits.
argument-hint: <observações opcionais>
---

# Preparar pull request

Observações do usuário: $ARGUMENTS

1. Leia a seção **Git workflow** do `CLAUDE.md`: ela define a base de cada tipo de branch, o padrão dos commits e o que acontece no PR, na release e no hotfix.
2. Leia o que a branch muda em relação à base: commits, diff e o que ainda não foi commitado. Se a branch for `develop` ou `main`, pare e sugira criar uma branch.
3. Escreva o título e a descrição do PR e espere a aprovação:
   - Título em Conventional Commits, em inglês, resumindo a branch.
   - Descrição em português, nas seções do `.github/pull_request_template.md`, sem os comentários `<!-- -->` e sem assinatura. Curta: o porquê, não o diff.
   - Em "Como testar", o que foi testado aparece como conferido e o resto vira passo pra quem revisar. Pendências conhecidas vão em "Pontos de atenção".
4. Se houver mudança não commitada, sugira os commits (um por assunto, com a mensagem e os arquivos, nunca `.env` ou arquivo de fora do escopo) e espere a aprovação.
5. Salve a descrição num arquivo temporário fora do repositório e passe os comandos:

   ```
   git add <arquivos>
   git commit -m "<mensagem>"
   git push origin <branch>
   gh pr create --base <base> --title "<título>" --body-file "<arquivo>"
   ```

   Se o usuário só quiser commitar, pare nos commits.

6. Em `release` e `hotfix`, depois do merge na `main`, passe também os comandos da tag:

   ```
   git switch main
   git pull --ff-only
   git tag vx.y.z
   git push origin vx.y.z
   ```

   No hotfix, passe ainda o do segundo PR: `gh pr create --base develop --head <branch>`.

## Regras

- Por padrão você só lê o repositório e entrega os comandos. Se o usuário pedir pra você rodar, rode os comandos que ele liberar.
- Nunca use nem sugira `--force`, `--no-verify` ou `--amend`. Se algo for recusado, peça o erro e ajuste.
