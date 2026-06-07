# UI Components

Generic, **reusable** visual primitives (button, input, badge, card, …). Nothing
here may import from features/pages — components in this folder must stay
app-agnostic so they can be dropped into any screen.

Use [`button.tsx`](./button.tsx) as the reference implementation. Every new
component follows the same pattern.

## Behavior & special cases

- **Interactive components → wrap a Base UI primitive** (`@base-ui/react/*`).
  Don't hand-roll focus, keyboard, or ARIA. Style the primitive's parts with
  `tv()` and key off its `data-*` state attributes (e.g.
  `data-[checked]:bg-accent-green`). These are Client Components — add
  `"use client"`. See [`switch.tsx`](./switch.tsx).
- **Server-only rendering → keep it a Server Component.** Some components must
  run only on the server (no client JS). [`code-block.tsx`](./code-block.tsx)
  highlights with Shiki (`vesper` theme) in an `async` function — never add
  `"use client"` to it.

## Compound components (Pattern Design)

When a component has many parts or props, split it into sub-components instead
of one component with a long prop list. Examples:
[`score-ring.tsx`](./score-ring.tsx), [`diff-line.tsx`](./diff-line.tsx),
[`table-row.tsx`](./table-row.tsx), [`analysis.tsx`](./analysis.tsx).

- **Name parts `Root`, `Title`, `Content`, …** Define them with short internal
  names, then export each as its own `ComponentPart` named export. **Do not bundle
  them into a namespace object** (`export const X = { Root }`) — a namespace
  object exported from a `"use client"` module is a single client reference, so
  `X.Root` is `undefined` when a Server Component renders it. Individual exports
  each become their own client reference and work everywhere:

  ```tsx
  function Root(props) { ... }
  function Value(props) { ... }
  export { Root as ScoreRingRoot, Value as ScoreRingValue }; // <ScoreRingRoot>…
  ```

  Set `Root.displayName = "ScoreRing.Root"` on each part for clean devtools.

- **Share state between parts via React Context** (`Root` provides, children
  consume) — this is the only clean way and it makes the family a Client
  Component (`"use client"`), as in `diff-line.tsx` / `score-ring.tsx`. If parts
  don't need shared state, take a plain prop instead and stay a Server Component
  (`table-row.tsx`, `analysis.tsx`).

- **Style multiple parts from one `tv({ slots: { … } })`.** Slots keep a shared
  variant in sync across parts; destructure the slot fns and pass `className`
  into each (`diff-line.tsx`).

## The pattern

1. **Variants with `tailwind-variants`.** Declare styles with `tv()`. Group
   visual options under `variants`, set sensible `defaultVariants`, and export
   the result as `<name>Variants` so siblings (e.g. an `<a>` styled like a
   button) can reuse it.

2. **Never join classes with string interpolation.** A Tailwind-aware merge
   must always resolve conflicts so a consumer override wins. Two cases:

   - **Has `tv()` variants → pass `className` into the variants call.** `tv`
     merges with `tailwind-merge` internally, so don't reach for `twMerge`:

     ```tsx
     className={buttonVariants({ variant, size, className })}
     ```

   - **Joining classes outside `tv` → use `twMerge`.** When you combine
     non-variant classes (CSS-module classes, conditionals, the `className`
     prop), use `twMerge` from `tailwind-merge` — never a template literal like
     `` `base ${className}` ``. See [`code-block.tsx`](./code-block.tsx):

     ```tsx
     className={twMerge(styles.code, showLineNumbers && styles.lineNumbers, "p-3", className)}
     ```

3. **Extend the native element props.** Intersect `ComponentProps<"...">` with
   `VariantProps<typeof xVariants>` so consumers get `onClick`, `disabled`,
   `aria-*`, `ref`, etc. for free. Export the props type as `<Name>Props`.

   ```tsx
   export type ButtonProps = ComponentProps<"button"> &
     VariantProps<typeof buttonVariants>;
   ```

4. **Named exports only — never `export default`.** Export the component, its
   `Variants` object, and its `Props` type.

5. **Style with design tokens, not raw hex.** Use the Tailwind utilities backed
   by the `@theme` tokens in [`globals.css`](../../app/globals.css). Sourced from
   `pencil/devroast.pen` (Dark theme):

   | Utility group | Tokens |
   | --- | --- |
   | Surfaces | `bg-background` `bg-surface` `bg-elevated` `bg-input` |
   | Borders / ring | `border-border` `border-border-subtle` `ring-ring` |
   | Text | `text-foreground` `text-muted-foreground` `text-subtle-foreground` |
   | Accents | `accent-green` `accent-amber` `accent-cyan` `accent-red` (use as `bg-*` / `text-*`) |
   | Fonts | `font-mono` (JetBrains Mono) `font-sans` (Geist) |

6. **File naming:** lowercase, one component per file (`button.tsx`,
   `input.tsx`).

When you add a component, also add it to the visual gallery at
[`src/app/components/page.tsx`](../../app/components/page.tsx) with all its
variants so we can eyeball it.

## Skeleton

```tsx
import type { ComponentProps } from "react";
import { tv, type VariantProps } from "tailwind-variants";

export const xVariants = tv({
  base: [],
  variants: {},
  defaultVariants: {},
});

export type XProps = ComponentProps<"div"> & VariantProps<typeof xVariants>;

export function X({ className, ...props }: XProps) {
  return <div className={xVariants({ className })} {...props} />;
}
```
