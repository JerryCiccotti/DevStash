@AGENTS.md

# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — start the dev server (http://localhost:3000)
- `npm run build` — production build
- `npm run start` — serve the production build
- `npm run lint` — run ESLint (flat config via `eslint-config-next`)

There is no test runner configured in this project.

## Architecture

This is a bare Next.js **App Router** project (`next@16.2.10`, `react@19.2.4`) bootstrapped from `create-next-app` and still close to that starting state — most functionality has not been built yet.

- `src/app/layout.tsx` — root layout; loads the `Geist`/`Geist_Mono` fonts via `next/font/google` and exposes them as CSS variables (`--font-geist-sans`, `--font-geist-mono`) on the `<html>` element.
- `src/app/page.tsx` — the `/` route.
- `src/app/globals.css` — global stylesheet, imports Tailwind (`@import "tailwindcss"`).
- Path alias `@/*` resolves to `./src/*` (see `tsconfig.json`).

**Styling**: Tailwind CSS v4, configured CSS-first through the `@tailwindcss/postcss` PostCSS plugin (`postcss.config.mjs`) — there is no `tailwind.config.*` file.

**Next.js version note**: per `AGENTS.md`, this Next.js version has breaking changes relative to training data — check `node_modules/next/dist/docs/` before relying on remembered APIs/conventions. Docs are split by router: `01-app/` for the App Router (used here) and `02-pages/` for the Pages Router.
