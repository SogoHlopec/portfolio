<!-- BEGIN:nextjs-agent-rules -->

# Next.js: ALWAYS read docs before coding

Before any Next.js work, find and read the relevant doc in `node_modules/next/dist/docs/`. Your training data is outdated — the docs are the source of truth.

<!-- END:nextjs-agent-rules -->

# AGENTS.md

Next.js 16 (App Router) + React 19 + TypeScript 5.9 + Tailwind CSS v4 portfolio site (V2). Static export deployed to GitHub Pages. Old version lives on the `portfolio_old` branch. Site content mixes English and Russian.

## Commands

- `npm run dev` — dev server (runs at site root, no base path)
- `npm run build` — production build; **this is the typecheck gate** (no separate `tsc` script). Output goes to `out/`.
- `npm run lint` — ESLint. `eslint-config-prettier` disables ESLint rules that
  conflict with Prettier; it does not run or enforce Prettier formatting.
- `npm run start` — serve production build
- No test suite.

## Formatting & hooks

- Prettier config deviates from defaults: **4-space indent, single quotes, semicolons, printWidth 100**. Match it manually.
- Husky pre-commit runs lint-staged (`eslint --fix` + `prettier --write`) on staged files, so push clean formatting or commits get rewritten.

## Toolchain quirks

- **Tailwind v4 has no config file.** All theme tokens are CSS variables in `src/app/globals.css` (`:root` / `.dark` plus `@theme inline`). Dark mode is the `.dark` class on `<html>` via next-themes. Custom tokens to know: `--radius`, `--card-shadow*`, `--hero-max-width`, `--section-gap`.
- **shadcn/ui** (style `radix-nova`): components live in `src/components/ui`; add new ones with `npx shadcn@latest add <name>`. Icons from `lucide-react`.
- Path alias `@/*` → `src/*`.
- React Compiler is enabled (`reactCompiler: true` in next.config.ts).
- `next/font/google`: Inter + JetBrains Mono, both with the **`cyrillic` subset** (content is partly Russian — keep it when touching fonts).
- Static export constraints in `next.config.ts`: `output: 'export'`, `basePath`/`assetPrefix` `/portfolio` only in production, `trailingSlash: true`, `images.unoptimized: true`. No API routes or dynamic SSR — every page must be statically exportable. Production links resolve under `/portfolio/`, dev links at root.

## Project context

- OKF knowledge bundle lives in `docs/knowledge/` — start at `docs/knowledge/index.md` for progressive disclosure. Roadmap is in `TODO.md`.
- Keep the bundle in sync after code changes: record work notes via the `/okf-note` command, check conformance with the `validate` skill.
- Full git workflow (branch types, PRs, agent review via ponytail) is documented in `docs/knowledge/process/git-flow.md`.

## Git permissions

- **Never** run `git commit`, `git push`, `gh pr create`, `gh pr edit` or `gh pr merge` without the user's explicit permission for that action. The agent never merges a PR — merge is always the user's.
- When work is done, report what is done and what remains, print the exact commit/push commands, and ask before running them.
- `/ponytail-review` is a separate step the user runs (or asks you to run) before creating a PR; `/create-pr` only opens the PR and does not chain review.

## Public repository

The repository is **public**. Never put critical or private information into commits, code, docs, OKF notes, commit messages or PR title/body:

- secrets, tokens, keys, passwords, `.env` files and environment variable values;
- local absolute paths (`/home/...`, `/Users/...`, `C:\...`), usernames, hostnames and other personal data;
- internal URLs/configs or anything not meant for the public.

Before preparing a commit or PR, check the diff and text for such data; if found, stop and tell the user.

## Conventions

- Conventional Commits: `feat(scope):`, `fix(scope):`, `chore(scope):`, `docs:` (see git log).
- Branches per git-flow docs: `feature/*`, `fix/*`, `chore/*`, `content/*`, `refactor/*`, merged into `main` via PRs.
- No env files or secrets needed for this app.
