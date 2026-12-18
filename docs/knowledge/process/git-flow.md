---
type: Process
title: Git Flow & Conventional Commits
description: Стратегия веток, формат коммитов, работа через Pull Requests с AI-ревью агента (ponytail)
tags:
    - git
    - workflow
    - conventional-commits
    - pull-requests
    - ponytail
    - code-review
status: stable
generated:
    by: opencode/okf-note
    at: '2026-08-27T10:00:00Z'
verified:
    by: human:sogohlopec
    at: '2026-08-27T10:00:00Z'
sources:
    - id: git-flow-note
      resource: /docs/notes/Git flow.md
      title: Git flow (raw notes)
      author: human:sogohlopec
      last_modified: '2026-03-21'
    - id: arch-note
      resource: /docs/notes/Архитектура - PORTFOLIO.md
      title: Архитектура - PORTFOLIO (раздел Git flow)
      author: human:sogohlopec
      last_modified: '2026-03-17'
---

# Обзор

Документированный и применяемый в проекте Git workflow: защищённая ветка `main`, feature-ветки для всей работы, Conventional Commits, Pull Requests с отдельным шагом ревью (ponytail) до создания PR и разрешением пользователя на коммит/пуш.

---

# Ветки

| Префикс      | Назначение                                                   | Примеры                                                   |
| ------------ | ------------------------------------------------------------ | --------------------------------------------------------- |
| `main`       | **Всегда production-ready**. Никаких экспериментов напрямую. | —                                                         |
| `feature/*`  | Новые фичи: страницы, компоненты, логика                     | `feature/projects-section`, `feature/theme-toggle`        |
| `fix/*`      | Багфиксы: сломанный рендер, ошибки в данных                  | `fix/mdx-render`, `fix/hydration-error`                   |
| `chore/*`    | Инфраструктура: конфиги, CI, депы, линтеры                   | `chore/config-static-export`, `chore/setup-quality-tools` |
| `content/*`  | Контент: новые проекты, статьи, переводы                     | `content/add-zennek-case`, `content/translate-ru`         |
| `refactor/*` | Переписывание кода без изменения функционала                 | `refactor/extract-hooks`, `refactor/simplify-toggle`      |

**Базовый минимум**: `main` + `feature/*` уже даёт 80% пользы. Остальные типы добавляются по мере роста.

---

# Conventional Commits

Формат: `<тип>(<область>): <сообщение>` — **на английском**.

| Тип        | Смысл                                    | Пример                                                  |
| ---------- | ---------------------------------------- | ------------------------------------------------------- |
| `feat`     | Новая функциональность                   | `feat(ui): add theme toggle component`                  |
| `fix`      | Исправление бага                         | `fix: resolve hydration mismatch in ThemeToggle`        |
| `chore`    | Инфраструктура, конфиги, депы            | `chore(deps): pin devDependencies to exact versions`    |
| `docs`     | Документация                             | `docs: update architecture decision log`                |
| `refactor` | Рефакторинг без изменения поведения      | `refactor(ui): use useSyncExternalStore in ThemeToggle` |
| `style`    | Форматирование, пробелы, точки с запятой | `style: prettier format globals.css`                    |
| `test`     | Добавление/исправление тестов            | `test: add unit tests for date formatting`              |

**Область (scope)**: опционально, в скобках — логическая единица (`ui`, `config`, `deps`, `theme`, `i18n`, `content`).

---

# Pull Request Workflow

**Полный цикл разработки задачи**:

1. **Создать ветку** из актуального `main`:

    ```bash
    git checkout main && git pull origin main
    git checkout -b feature/имя-задачи
    ```

2. **Работать**: писать код, запускать проверки — `npm run lint`, `npm run build`; если затронут `docs/knowledge/**`, ещё OKF validate.

3. **Ревью до PR**: запустить `/ponytail-review` на изменениях ветки/рабочем дереве. Это **отдельный шаг**, не часть `/create-pr`: исправить Must fix, обсудить Should fix с пользователем.

4. **Коммит**: агент делает `git commit` только с явного разрешения пользователя (правило в `AGENTS.md`, «Git permissions»); пользователь может коммитить сам. Перед коммитом проверить дифф на секреты и локальные пути — репозиторий публичный.

5. **Пуш ветки**: только с явного разрешения пользователя:

    ```bash
    git push -u origin feature/имя-задачи
    ```

6. **Открыть Pull Request** на GitHub: `feature/*` → `main` скиллом `/create-pr`.
    - Скилл сам ревью не запускает, без разрешения не пушит и никогда не мержит.
    - Описать PR: что сделано, скриншоты, проверено ли на мобильной.

7. **Self-review**: просмотреть свои же изменения во вкладке _Files changed_.

8. **Исправить замечания** (если есть) → при существенных правках повторить `/ponytail-review` → коммит и пуш с разрешения пользователя → PR обновится.

9. **Merge**: _Squash and merge_ — всегда делает пользователь лично, не агент.

10. **Удалить ветку** на GitHub и локально (по предложению агента и с разрешения пользователя):
    ```bash
    git checkout main && git pull origin main
    git branch -d feature/имя-задачи
    ```

---

# Защита ветки `main` (Branch Protection Rules)

Проверено через `gh api` 2026-12-18 (GitHub Settings → Branches → `main`):

- ✅ Require a pull request before merging (обязательных approvals — 0, self-merge разрешён)
- ❌ Required status checks — не настроены (CI появится в Phase 8)
- ✅ Force pushes и удаление ветки запрещены
- ✅ Правила применяются и к администраторам (`enforce_admins`)

**Результат**: Прямой пуш в `main` невозможен. Код попадает в `main` только через PR; ревью (`/ponytail-review`) и self-review — обязательные шаги процесса, но технически на GitHub они не принуждаются, пока нет CI.

---

# Agent review (ponytail)

- Подключён как OpenCode-плагин в `.opencode/opencode.json` (ключ `plugins`, точная версия запинана — 5.4.0), файл коммитится — плагин подтянется автоматически при старте opencode.
- Ревью по запросу: `/ponytail-review` — читает дифф **и** связанный код (callers, тесты, потоки данных), а не только изменённые строки. Находит баги, security, гонки/нагрузку, недостающие тесты, медленные пути и лишний код. Отчёт без правок кода: _Must fix / Should fix / Nice to have_ + `Verdict: Ship.` или `Verdict: fix 1 and 3 first.` Запускается вручную и отдельно от `/create-pr` — до создания PR (или в любой момент).
- Сопутствующие команды: `/ponytail-audit` (аудит всего репозитория, ранжированный), `/ponytail-debt` (реестр `shortcut:` комментариев), `/ponytail-help`.
- В 5.4.0 появилась `/ponytail-task-to-pr` (сама делает ветку, коммит, пуш, PR и раунды ревью) — в нашем процессе не используется: она противоречит разделению ревью/PR и правилу спрашивать перед коммитом и пушем.
- Технический предохранитель: в `.opencode/opencode.json` (`permissions`) OpenCode спрашивает перед `git commit`, `git push`, `gh pr create/edit` и запрещает `gh pr merge`; основное правило — в `AGENTS.md`.
- Плагин также инжектирует always-on ruleset («ленивый сеньор»: меньше лишнего кода) каждый ход и в субагентов. Уровень по умолчанию — `full`; переключается `/ponytail lite|full|ultra|off` (`off` отключает ruleset, команды работают). Машинный дефолт: `PONYTAIL_DEFAULT_MODE` или `~/.config/ponytail/config.json`.
- **Правило**: не слепо применять замечания агента — те же требования, что были к CodeRabbit: если агент ошибается (как бот с Radix UI unified package) — аргументированно отклонить и зафиксировать почему.

> Заменил CodeRabbit AI (удалён 2026-11-06: `.coderabbit.yaml` удалён; GitHub App uninstalled владельцем — см. `log.md`).

---

# Почему это не "бюрократия"

- **+1 команда** (`git checkout -b`) — это всё overhead.
- **Снижает риски**: сломанный билд не попадает в прод, история понятная, контекст сохранён в PR.
- **Масштабируемость**: если проект вырастет или появится команда — не придётся переучиваться.
- **Портфолио-ценность**: работодатель видит зрелый engineering process в истории коммитов и PR.

---

# Связанные концепты

- [Phase 0 Planning & DevOps](/phases/phase-0-planning-devops.md) — где настраивалась защита веток (ревью с тех пор переведено с CodeRabbit на ponytail)
- [Project Plan](/decisions/project-plan.md) — полная дорожная карта с привязкой к типам веток

[^git-flow-note]: Git flow (raw notes)

[^arch-note]: Архитектура - PORTFOLIO (раздел Git flow)
