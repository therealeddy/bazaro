---
name: branch
description: Sugere o nome e a base de uma branch nova seguindo o Gitflow do projeto e mostra os comandos pra criá-la. Usar quando o usuário vai começar um trabalho novo, pedir uma branch ou quiser abrir uma release ou um hotfix.
argument-hint: <o que você quer fazer>
---

# Criar branch

O que o usuário quer fazer: $ARGUMENTS

Se a descrição estiver vazia e a conversa não deixar claro o que ele vai fazer, pergunte e pare.

Esta skill não cria nada: ela decide o nome e a base e entrega os comandos pro usuário rodar. Pode ler o repositório pra decidir (`git status`, `git branch`, `git fetch`, `git tag`, `git log`), mas nunca rode comando que mude branch, arquivo ou histórico.

## 1. Escolher o tipo, a base e o nome

| Tipo        | Quando                                                      | Base      |
| ----------- | ----------------------------------------------------------- | --------- |
| `feature/*` | funcionalidade nova                                         | `develop` |
| `fix/*`     | correção de algo que ainda não está em produção             | `develop` |
| `chore/*`   | configuração, dependências, ferramentas, testes, docs       | `develop` |
| `ci/*`      | workflows do GitHub Actions                                 | `develop` |
| `release/*` | levar o que está na `develop` pra produção                  | `develop` |
| `hotfix/*`  | correção urgente de um bug que já está em produção (`main`) | `main`    |

- `feature`, `fix`, `chore` e `ci`: nome curto em inglês, kebab-case, dizendo o que muda (ex.: `feature/store-signup`, `fix/slug-error-message`).
- `release` e `hotfix`: o nome é a versão (`release/0.3.0`, `hotfix/0.2.2`). Rode `git fetch --tags` e pegue a maior tag com `git tag --list 'v*' --sort=-v:refname | head -1`. Se não houver tag, pergunte a versão.
  - `release`: leia `git log <maior tag>..origin/develop --format=%B`. Algum `feat` → sobe o minor (`0.2.1` → `0.3.0`); só `fix` e o resto → sobe o patch. Se aparecer breaking change (`feat!:` ou `BREAKING CHANGE`), avise e pergunte a versão. Se não houver commit novo, avise que não há o que lançar e pare.
  - `hotfix`: sobe o patch da maior tag.
- Se ficar em dúvida entre dois tipos (ex.: `fix` ou `hotfix`), pergunte em vez de chutar.

## 2. Mostrar a sugestão e os comandos

Mostre o nome, a base e, em uma linha, por que esse tipo. Rode `git status --short`: se houver mudanças não commitadas, avise que elas vão junto pra branch nova (ou que é melhor commitá-las ou guardá-las antes).

Em seguida, passe os comandos pro usuário rodar, num bloco só:

```
git fetch origin
git switch <base>
git pull --ff-only
git switch -c <nome>
```

Termine dizendo que a branch vai pro remoto quando o PR for aberto (`/pr`). Se o usuário quiser outro nome, ajuste e mostre os comandos de novo.
