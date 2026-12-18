# Рабочие заметки

Одна заметка на записанную сессию, новые сверху.

- [2026-12-18 — Agent permissions, public repo guard, ponytail 5.4.0](/work/2026-12-18-agent-permissions-public-repo.md) - разрешение перед commit/push/PR, ревью отдельно от `create-pr`, правило публичного репозитория, обновление ponytail 5.3.3 → 5.4.0
- [2026-12-18 — Phase 3 i18n Core: маршруты `[lang]`, словари, LanguageSwitcher](/work/2026-12-18-phase-3-i18n-core.md) - PR #13: динамический сегмент `[lang]` для `en`/`ru`, `generateStaticParams` + `dynamicParams = false`, JSON-словари с ленивым импортом, единый `LOCALES`, переключатель языка, корневой redirect на `en/`
- [2026-11-08 — Удаление CodeRabbit, ревью агентом ponytail](/work/2026-11-08-coderabbit-removal-ponytail.md) - PR #12: удалён `.coderabbit.yaml` и GitHub App CodeRabbit; ponytail как плагин OpenCode; PR-гейт `/ponytail-review`; скилл `create-pr` (merge только владельцем)
- [2026-09-10 — Настройка AI-агентов Next.js](/work/2026-09-10-ai-agents-setup.md) - добавлен managed-блок nextjs-agent-rules в AGENTS.md, включен logging.browserToTerminal, подключен MCP-сервер next-devtools только для opencode
- [2026-08-27 — Миграция заметок в OKF бандл](/work/2026-08-27-notes-migration.md) - преобразованы 14 сырых заметок из `/docs/notes/` в 8 структурированных концептов (архитектура, 3 фазы, 3 процесса, 1 решение) с полным frontmatter и cross-links
- [2026-08-25 — Настройка OKF-инструментария](/work/2026-08-25-okf-tooling-setup.md) - установлены OKF-скиллы в `.opencode/skills`, создана команда `/okf-note`, Obsidian выбран как просмотрщик бандла.
