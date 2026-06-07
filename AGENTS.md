<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# DevRoast — Agent Guide

Keep this file short. Deep component rules live in
[`src/components/ui/AGENTS.md`](src/components/ui/AGENTS.md).

## Stack

Next.js (App Router, React Server Components) · React 19 · Tailwind CSS v4 ·
Biome (lint + format) · `tailwind-variants` + `tailwind-merge` · Base UI
(headless behavior) · Shiki (syntax highlighting).

## Design system

- Tokens live in [`src/app/globals.css`](src/app/globals.css) under `@theme`,
  sourced from `pencil/devroast.pen`. **Style with token utilities**
  (`bg-background`, `text-foreground`, `accent-green`, `font-mono`/`font-sans`),
  never raw hex.

## Components

- **Generic UI primitives → [`src/components/ui/`](src/components/ui/)** (Button,
  Badge, Card, Switch, CodeBlock, DiffLine, TableRow, ScoreRing, Analysis).
  App-specific components (Navbar, RoastForm, …) live in `src/components/`.
- Style variants with `tv()` and **pass `className` into the variants call**;
  join classes outside `tv` with `twMerge` — **never** string interpolation.
- **Named exports only.** Extend native element props
  (`ComponentProps<"...">` + `VariantProps`). Compound components export each
  part individually (`ComponentRoot`, `ComponentTitle`, …) — not a namespace
  object (breaks across the RSC boundary).
- Interactive components wrap a **Base UI** primitive and style its `data-*`
  state (e.g. `data-checked:`, `data-disabled:`). These are Client Components.
- Syntax highlighting goes through [`src/lib/highlighter.ts`](src/lib/highlighter.ts)
  (Shiki, `vesper` theme). `CodeBlock` is server-only; `CodeEditor` is the
  client editor.

## Data

No API yet — everything is static. Mock data is JSON in
[`src/data/`](src/data/) and imported directly.

## Quality gate

Before finishing, these must pass:
`npx tsc --noEmit` · `npx biome check src` · `npx next build`.
