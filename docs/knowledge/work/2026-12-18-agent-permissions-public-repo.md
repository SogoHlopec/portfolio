---
type: Work Note
title: 'Agent permissions, public repo guard, ponytail 5.4.0'
description: Агент больше не коммитит, не пушит и не открывает PR без разрешения; ревью вынесено из create-pr в отдельный шаг до PR; правило защиты публичного репозитория; обновлён ponytail 5.3.3 → 5.4.0
tags:
    - opencode
    - permissions
    - ponytail
    - git-flow
    - security
    - public-repo
status: stable
generated:
    by: opencode/okf-note
    at: '2026-12-18T18:01:26Z'
sources:
    - id: agents-md
      resource: /AGENTS.md
      title: 'AGENTS.md — Git permissions, Public repository'
    - id: opencode-config
      resource: /.opencode/opencode.json
      title: 'opencode project config (plugins, permissions)'
    - id: create-pr-skill
      resource: /.opencode/skills/create-pr/SKILL.md
      title: 'create-pr skill (без авто-ревью и пуша без разрешения)'
    - id: git-flow
      resource: /docs/knowledge/process/git-flow.md
      title: 'Git Flow & Conventional Commits (обновлённый цикл)'
    - id: okf-note
      resource: /.opencode/commands/okf-note.md
      title: 'okf-note command (правило публичного репозитория)'
    - id: ponytail-release
      resource: https://github.com/DietrichGebert/ponytail/releases/tag/v5.4.0
      title: 'Ponytail v5.4.0 release'
---

# Обзор

В сессии 2026-12-18 перестроен рабочий процесс агента: действия, меняющие удалённое состояние, выполняются только с явного разрешения владельца, ревью отделено от создания PR, введено правило защиты публичного репозитория, а плагин ponytail обновлён с 5.3.3 до 5.4.0.

# Что сделано

## 1. Разрешения на commit / push / PR

- В `AGENTS.md` добавлен раздел «Git permissions»: агенту запрещено выполнять `git commit`, `git push`, `gh pr create/edit`, `gh pr merge` без явного разрешения пользователя; merge всегда выполняет пользователь. После работы агент даёт отчёт «сделано / осталось», готовые команды и спрашивает разрешение.[^agents-md]
- В `.opencode/opencode.json` добавлены `permissions` (OpenCode V2): `ask` перед `git commit *`, `git push *`, `gh pr create *`, `gh pr edit *`; `deny` для `gh pr merge *`.[^opencode-config]
- Из скилла `create-pr` убран шаг автоматического `/ponytail-review`; пуш теперь только после явного разрешения (если ветки нет на origin или есть незапушенные коммиты — агент спрашивает и показывает команду). Скилл только открывает PR и не мержит.[^create-pr-skill]
- `git-flow.md`: цикл переписан — работа → проверки → отдельный `/ponytail-review` до PR → коммит/пуш с разрешения → `/create-pr` → self-review → merge пользователем. Секция branch protection приведена к фактическим настройкам GitHub (PR обязателен, approvals 0, status checks не настроены, force push/удаление запрещены, правила действуют на админов).[^git-flow]

## 2. Публичный репозиторий

- В `AGENTS.md` добавлен раздел «Public repository»: в коммиты, код, доки, OKF-заметки, сообщения коммитов и PR запрещено класть секреты, токены, ключи, пароли, `.env`, локальные абсолютные пути, имена пользователей/хостов и внутренние данные; перед коммитом/PR проверять дифф и текст.[^agents-md]
- В проектную команду `/okf-note` добавлено то же правило для OKF-заметок и `sources` (только repo-relative пути, хеши коммитов, публичные ссылки).[^okf-note]
- В `create-pr` добавлена проверка title/body PR на секреты и локальные пути.[^create-pr-skill]

## 3. Ponytail 5.3.3 → 5.4.0

- В `.opencode/opencode.json` версия плагина поднята до `@dietrichgebert/ponytail@5.4.0` (минорный релиз от 2026-12-12).[^opencode-config][^ponytail-release]
- Полезное для нас: `/ponytail-review` теперь проверяет значения на границах лимитов; исправления сохранения настроек и подсчёта субагентов.[^ponytail-release]
- Новая команда 5.4.0 `/ponytail-task-to-pr` (сама делает ветку, коммит, пуш, PR и ревью-раунды) в процессе не используется — противоречит разделению шагов и правилу разрешений; отмечено в `git-flow.md`.[^ponytail-release][^git-flow]

# Проверка

- `npm run build` — см. отчёт сессии (продуктовый код не менялся).
- OKF validate (`docs/knowledge`) — проверено после записи заметки.

# Дальше

- Владелец: проверить работу `permissions` в клиенте OpenCode (запрос перед commit/push/PR, запрет merge).
- Коммит и пуш ветки `chore/agent-permissions-public-guard` — только после разрешения владельца.

[^agents-md]: AGENTS.md — Git permissions, Public repository

[^opencode-config]: .opencode/opencode.json — plugins, permissions

[^create-pr-skill]: .opencode/skills/create-pr/SKILL.md — скилл создания PR

[^git-flow]: Git Flow & Conventional Commits — обновлённый PR workflow

[^okf-note]: .opencode/commands/okf-note.md — правило публичного репозитория

[^ponytail-release]: Ponytail v5.4.0 release notes
