---
name: branch
description: Sugere o nome e a base de uma branch nova seguindo o Gitflow do projeto e mostra os comandos pra criá-la. Usar quando o usuário vai começar um trabalho novo, pedir uma branch ou quiser abrir uma release ou um hotfix.
argument-hint: <o que você quer fazer>
---

# Criar branch

O que o usuário quer fazer: $ARGUMENTS

Se não estiver claro pela descrição ou pela conversa, pergunte e pare.

1. Leia a seção **Git workflow** do `CLAUDE.md`: ela define os tipos de branch, a base de cada um, o padrão de nome e como calcular a versão de `release` e `hotfix`. Na dúvida entre dois tipos, pergunte.
2. Pode ler o repositório pra decidir (`git status`, `git fetch --tags`, `git tag`, `git log`), mas não crie a branch, a não ser que o usuário peça explicitamente pra você criar: aí rode os comandos do passo 4.
3. Mostre o nome, a base e, em uma linha, por que esse tipo. Se houver mudanças não commitadas, avise que elas vão junto.
4. Passe os comandos:

   ```
   git fetch origin
   git switch <base>
   git pull --ff-only
   git switch -c <nome>
   ```
