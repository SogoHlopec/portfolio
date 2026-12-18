---
type: Phase Notes
title: Phase 3 — Internationalization (i18n) Core
description: Динамический сегмент [lang] для статического экспорта, generateStaticParams для en/ru, JSON-словари с ленивым импортом, LanguageSwitcher, корневой redirect через public/index.html
tags:
    - phase-3
    - i18n
    - nextjs
    - static-export
    - dictionaries
    - routing
status: stable
generated:
    by: opencode/okf-note
    at: '2026-12-18T17:11:32Z'
sources:
    - id: pr-13
      resource: https://github.com/SogoHlopec/portfolio/pull/13
      title: 'PR #13 — feat(i18n): internationalization core with [lang] dynamic route'
    - id: commit-restructure
      resource: https://github.com/SogoHlopec/portfolio/commit/a5c70ba
      title: 'feat(i18n): restructure app directory to use [lang] dynamic route'
    - id: commit-dictionaries
      resource: https://github.com/SogoHlopec/portfolio/commit/90a11a4
      title: 'feat(i18n): create dictionaries and fetcher utility'
    - id: commit-switcher
      resource: https://github.com/SogoHlopec/portfolio/commit/0f90664
      title: 'feat(ui): create LanguageSwitcher component'
    - id: commit-locales
      resource: https://github.com/SogoHlopec/portfolio/commit/c2d45b8
      title: 'refactor(i18n): derive locales list from a single source'
    - id: multilingual-strategy
      resource: /docs/knowledge/process/multilingual-strategy.md
      title: Multilingual Strategy (i18n)
---

# Обзор

Phase 3 перевела приложение на двухъязычный статический экспорт: главная страница собирается отдельно для `en` и `ru`, тексты интерфейса вынесены в JSON-словари, а язык переключается в UI. Встроенный i18n Next.js в `output: 'export'` не работает — язык живёт в самом маршруте через динамический сегмент `[lang]`.[^pr-13][^multilingual-strategy]

При `npm run build` Next.js вызывает `generateStaticParams` и создаёт физические каталоги `out/en/` и `out/ru/`, которые GitHub Pages раздаёт как обычную статику.

---

# Задачи и выполнение

## 1. `feat(i18n): restructure app directory to use [lang] dynamic route`

**Цель**: вынести локаль в URL, сохранив статический экспорт.

**Реализация**: `src/app/layout.tsx` и `src/app/page.tsx` переехали в `src/app/[lang]/`. `<html lang={lang}>` теперь получает язык из `params`, поэтому корневой layout живёт внутри `[lang]` (доки Next разрешают вложенный root layout), а импорт стилей стал `../globals.css`.[^commit-restructure]

```tsx
// src/app/[lang]/layout.tsx
export function generateStaticParams() {
    return LOCALES.map((lang) => ({ lang }));
}

export const dynamicParams = false; // неизвестный язык → 404

export default async function RootLayout({ children, params }) {
    const { lang } = await params;
    if (!hasLocale(lang)) notFound();
    // ...
}
```

**Важно**: в Next 16 `params` — это `Promise`, его нужно `await`. Тип в компоненте — `Promise<{ lang: string }>`.

**Проблема корня `/`**: без `src/app/page.tsx` корень сайта отдаёт 404, а GitHub Pages открывает репозиторий именно по `/`. Решение — статический `public/index.html` с meta-refresh на `en/`:

```html
<meta http-equiv="refresh" content="0; url=en/" />
```

Путь относительный, поэтому работает и в dev (`/` → `/en/`), и в проде (`/portfolio/` → `/portfolio/en/`). Альтернатива «EN прямо в корне, остальные языки под префиксом» рассмотрена и отклонена: она требует второго дерева роутов (корень + `[lang]`) и дублирования каждой будущей страницы.

**Цена решения**: в dev корень `/` отдаёт 404 (нет `app/page.tsx`) — заходить нужно сразу на `/en` или `/ru`.

## 2. `feat(i18n): create dictionaries and fetcher utility`

**Файлы**: `src/dictionaries/en.json`, `src/dictionaries/ru.json`, `src/lib/i18n.ts`.

Словари пока содержат только строки главной (`home.status/title/subtitle/ctaContact/ctaProjects`). Сложный контент (MDX) и плоские данные (skills, socials) остаются вне словарей — см. [Multilingual Strategy](/process/multilingual-strategy.md).[^commit-dictionaries]

**Единственный источник списка языков** — объект `dictionaries`; `LOCALES` выводится из его ключей, чтобы `generateStaticParams` и лоадеры не разъехались при добавлении `be`:[^commit-locales]

```ts
const dictionaries = {
    en: () => import('@/dictionaries/en.json').then((m) => m.default),
    ru: () => import('@/dictionaries/ru.json').then((m) => m.default),
};

type Locale = keyof typeof dictionaries;

export const LOCALES = Object.keys(dictionaries) as Locale[];

export const hasLocale = (lang: string): lang is Locale => lang in dictionaries;

export const getDictionary = (locale: Locale) => dictionaries[locale]();
```

**Грабли типизации**: попытка применить `satisfies Record<Locale, () => Promise<unknown>>` к `dictionaries` размыла типы — контекстная типизация от `satisfies` сделала лоадеры `Promise<unknown>`, и `dict.home.title` перестал компилироваться. Итоговый вариант типы не размывает.

`hasLocale` — type guard: сужает `string` до `Locale` и отдаёт 404 на неизвестной локали вместо падения на `dictionaries[undefined]`. При `dynamicParams = false` незнакомый `/de/` отсекается ещё до рендера; guard остаётся защитой от рассинхрона «язык есть в JSON, но забыт в `LOCALES`».

## 3. `feat(ui): create LanguageSwitcher component`

`src/components/language-switcher.tsx` — клиентский дропдаун с иконкой Globe (`lucide-react`), стоит рядом с `ThemeToggle`.[^commit-switcher]

- `usePathname()` даёт путь **без** `basePath` (проверено в исходниках Next: app-router обрезает префикс) — поэтому новый путь строится заменой первого сегмента: `/ru/...` → `/en/...`.
- Навигация — через `next/link` (добавляет `basePath` сам), а не `router.push`: бесплатно получаем prefetch и нормальную семантику ссылок.
- Закрытие: клик вне меню и `Escape`; пункты — `role="menuitemradio"` с `aria-checked`.
- Текущий язык приходит пропом из серверной страницы — переключатель не парсит путь для определения языка.

```tsx
const hrefFor = (code: string) => {
    const segments = pathname.split('/');
    segments[1] = code;
    return segments.join('/') || `/${code}`;
};
```

---

# Ключевые решения

| Решение                                      | Обоснование                                                                       |
| -------------------------------------------- | --------------------------------------------------------------------------------- |
| `[lang]` вместо встроенного i18n Next.js     | Встроенный i18n не работает в `output: 'export'`                                  |
| Корневой layout внутри `[lang]`              | `<html lang={lang}>` — корректно для SEO и скринридеров                           |
| `dynamicParams = false`                      | Неизвестная локаль = 404, а не пустая страница                                    |
| `public/index.html` с meta-refresh на `en/`  | Корень `/` обязан работать на GitHub Pages; relative-путь корректен в dev и проде |
| EN остаётся на `/en/`, а не в корне          | Нет второго дерева роутов и дублирования каждой будущей страницы                  |
| JSON-словари + ленивый `import()`            | 0 зависимостей, в серверный бандл попадает только нужный язык                     |
| `LOCALES` из ключей `dictionaries`           | Один источник правды: добавление языка не может разъехаться с лоадерами           |
| `hasLocale` + `notFound()`                   | Защита на границе: несуществующая локаль не роняет рендер                         |
| `next/link` в переключателе                  | Prefetch + `basePath` из коробки                                                  |
| Без сохранения выбора языка в `localStorage` | URL и так помнит язык; авто-детект без сервера невозможен (статика)               |

---

# Проверка

- `npm run build` ✓ — `out/en/index.html`, `out/ru/index.html`, корневой `out/index.html`; маршруты `/en` и `/ru` в выводе SSG.
- `npm run lint` ✓.
- Dev-сервер: `/en/` и `/ru/` отдают правильные строки и `<html lang>`; `/de/` → 404.
- Клик по меню в реальном браузере не автоматизирован (браузерный инструмент в окружении не установлен) — проверена SSR-разметка.
- `basePath` проверен чтением исходников Next: `usePathname` префикс обрезает, `Link` добавляет.
- OKF `validate`: conformant.

---

# Известные ограничения и шум

- **React 19 + next-themes**: в dev-консоли появляется `Encountered a script tag while rendering React component` — инлайн boot-скрипт next-themes создаётся заново при клиентском ре-рендере layout (например, при смене языка). Это шум dev-режима: тема работает, production-сборка предупреждения вырезает, в `next-themes@1.0.0-beta.0` поведение то же.
- **dev-корень** `/` → 404; используйте `/en` или `/ru`.
- **Белорусский** не включён (решение — см. [Multilingual Strategy](/process/multilingual-strategy.md)); добавление = `be.json` + лоадер в `dictionaries`, остальное выводится автоматически.
- **Metadata/SEO** (`generateMetadata`, `alternateLocales`, canonical) — Phase 7.
- **Header/Footer** и переезд переключателя в хедер — Phase 4.

---

# Связанные концепты

- [Portfolio Architecture](/architecture/portfolio-architecture.md) — где это используется
- [Multilingual Strategy (i18n)](/process/multilingual-strategy.md) — стратегия и три слоя контента
- [Phase 2 — Design System & Theming](/phases/phase-2-design-system.md) — предыдущая фаза

[^pr-13]: PR #13 — feat(i18n): internationalization core with [lang] dynamic route

[^commit-restructure]: feat(i18n): restructure app directory to use [lang] dynamic route

[^commit-dictionaries]: feat(i18n): create dictionaries and fetcher utility

[^commit-switcher]: feat(ui): create LanguageSwitcher component

[^commit-locales]: refactor(i18n): derive locales list from a single source

[^multilingual-strategy]: Multilingual Strategy (i18n) — стратегия статического i18n
