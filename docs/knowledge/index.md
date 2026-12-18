---
okf_version: '0.2'
---

# Portfolio

- [Начало работы](getting-started.md) - отправная точка бандла.
- [Архитектура](/architecture/) - статический экспорт Next.js, i18n через [lang], дизайн-система shadcn/ui, темная тема, анимации
- [Фазы реализации](/phases/) - Phase 0 (DevOps), Phase 1 (Фундамент), Phase 2 (Design System), Phase 3 (i18n Core)
- [Процессы и решения](/process/) - Git flow, i18n стратегия, тестирование
- [Архитектурные решения](/decisions/) - полная дорожная карта проекта
- Рабочие заметки
    - [2026-12-18 — Agent permissions, public repo guard, ponytail 5.4.0](/work/2026-12-18-agent-permissions-public-repo.md) - агент спрашивает разрешение перед commit/push/PR; ревью отдельно от create-pr; защита публичного репозитория; ponytail 5.3.3 → 5.4.0.
    - [2026-12-18 — Phase 3 i18n Core](/work/2026-12-18-phase-3-i18n-core.md) - PR #13: сегмент `[lang]` (en/ru), `generateStaticParams`/`dynamicParams=false`, JSON-словари, `LanguageSwitcher`, корневой redirect `public/index.html`.
    - [2026-11-08 — Удаление CodeRabbit, ревью агентом ponytail](/work/2026-11-08-coderabbit-removal-ponytail.md) - PR #12: CodeRabbit удалён (конфиг, App, документация); ponytail как ревью-агент; скилл `create-pr`.
    - [2026-09-10 — Настройка AI-агентов Next.js](/work/2026-09-10-ai-agents-setup.md) - managed-блок nextjs-agent-rules в AGENTS.md, logging.browserToTerminal, MCP-сервер next-devtools для opencode.
    - [2026-08-27 — Миграция заметок в OKF бандл](/work/2026-08-27-notes-migration.md) - преобразованы 14 сырых заметок из `/docs/notes/` в 8 структурированных концептов.
    - [2026-08-25 — Настройка OKF-инструментария](/work/2026-08-25-okf-tooling-setup.md) - установлены OKF-скиллы, создана команда `/okf-note`, Obsidian выбран как просмотрщик.
