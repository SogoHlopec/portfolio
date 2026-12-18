# Журнал изменений

## 2026-12-18

- **Рабочая заметка**: [Agent permissions, public repo guard, ponytail 5.4.0](/work/2026-12-18-agent-permissions-public-repo.md) — агент спрашивает разрешение перед `git commit`/`git push`/`gh pr create|edit` (правило в `AGENTS.md` + `permissions` в `.opencode/opencode.json`, merge запрещён), `/ponytail-review` вынесен из `create-pr` в отдельный шаг до PR, добавлено правило защиты публичного репозитория (`AGENTS.md`, `/okf-note`, `create-pr`), ponytail обновлён 5.3.3 → 5.4.0; в `git-flow.md` цикл и branch protection приведены к реальности.
- **Phase 3 — i18n Core**: добавлен концепт [Phase 3 — Internationalization (i18n) Core](/phases/phase-3-i18n-core.md) — динамический сегмент `[lang]` для статического экспорта (`en`/`ru`), `generateStaticParams` + `dynamicParams = false`, JSON-словари с ленивым импортом и единым `LOCALES`, `LanguageSwitcher`, корневой redirect через `public/index.html`.
- **Рабочая заметка**: [Phase 3 — i18n Core](/work/2026-12-18-phase-3-i18n-core.md) — сессия реализации в ветке `feature/i18n-core`, сборка в [PR #13](https://github.com/SogoHlopec/portfolio/pull/13); мерж выполняет владелец.
- **Обновление**: [Multilingual Strategy (i18n)](/process/multilingual-strategy.md) — реализованный загрузчик словарей, `LOCALES` как единый источник, корневой redirect; [Portfolio Architecture](/architecture/portfolio-architecture.md) — актуальные пути и структура `[lang]`; индексы `phases/` и `work/` дополнены.

## 2026-11-08

- **Рабочая заметка**: сессия удаления CodeRabbit и перехода на ревью агентом записана в [Удаление CodeRabbit, ревью агентом ponytail](/work/2026-11-08-coderabbit-removal-ponytail.md) — конфиг удалён, GitHub App uninstalled владельцем, ponytail запинан в `.opencode/opencode.json` (`/ponytail-review` как гейт), добавлен проектный скилл `/create-pr`. Всё собрано в [PR #12](https://github.com/SogoHlopec/portfolio/pull/12); мерж выполняет владелец.

## 2026-11-06

- **Удаление CodeRabbit AI**: конфиг `.coderabbit.yaml` удалён из репозитория; ревью PR выполняет агент — ponytail (`/ponytail-review`), плагин запинан в `.opencode/opencode.json` (все команды ponytail). Актуальный процесс: [Git Flow](/process/git-flow.md). [Phase 0](/phases/phase-0-planning-devops.md) помечена как deprecated. GitHub App CodeRabbit uninstalled владельцем; ветка `coderabbitai/docstrings/f23bb86` на GitHub отсутствует (локальный stale-ref — отдельная локальная чистка, на репо не влияет).

## 2026-09-10

- **Рабочая заметка**: подключена интеграция Next.js для AI-агентов — managed-блок `nextjs-agent-rules` в `AGENTS.md`, `logging.browserToTerminal` в `next.config.ts`, MCP-сервер `next-devtools` в `.opencode/opencode.json` (только для opencode). См. [Настройка AI-агентов Next.js](/work/2026-09-10-ai-agents-setup.md).

## 2026-08-27

- **Создание**: Добавлены концепты архитектуры и фаз реализации в OKF бандл:
    - [Portfolio Architecture](/architecture/portfolio-architecture.md) — полная архитектура статического портфолио
    - [Phase 0 — Planning & DevOps Setup](/phases/phase-0-planning-devops.md) — настройка репозитория и CodeRabbit
    - [Phase 1 — Project Setup](/phases/phase-1-project-setup.md) — Next.js, static export, shadcn/ui, качество кода
    - [Phase 2 — Design System & Theming](/phases/phase-2-design-system.md) — темы, ThemeToggle, CSS переменные, шрифты
    - [Git Flow & Conventional Commits](/process/git-flow.md) — стратегия веток, коммиты, PR workflow
    - [Multilingual Strategy (i18n)](/process/multilingual-strategy.md) — динамические роуты, словари, решение про BE
    - [Testing Strategy](/process/testing-strategy.md) — Vitest + RTL + Playwright, прагматичный подход
    - [Project Plan & Roadmap](/decisions/project-plan.md) — 10 фаз, CI/CD, Content/MDX, чек-лист релиза
- **Обновление**: Корневой `index.md` и директориальные индексы обновлены для навигации по новым концептам.

## 2026-08-24

- **Рабочая заметка**: зафиксирована настройка OKF-инструментария — скиллы установлены в `.opencode/skills`, создана команда `/okf-note`, `visualize` удалён в пользу Obsidian. См. [Настройка OKF-инструментария](/work/2026-08-25-okf-tooling-setup.md).
- **Создание**: бандл Portfolio развёрнут через `okf_init.py` — см. [Начало работы](getting-started.md).
