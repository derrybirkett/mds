# Applying MDS to a shadcn/ui repo

shadcn components are themed entirely by CSS variables. So a shadcn repo doesn't
import MDS _components_ — it subscribes to the MDS **theme** and remaps shadcn's
semantic variables onto MDS tokens. Every existing shadcn component (Button, Card,
Dialog, Input…) then renders in the MDS style, in light and dark.

This repo publishes that theme as a **shadcn registry item** at:

```
https://designdna-lemon.vercel.app/r/mds-theme.json
```

> That is the live production deployment. While developing this repo locally you can
> also point at `http://localhost:3000/r/mds-theme.json` (`npm run dev`).

---

## One-time setup (in the consuming shadcn repo)

Requires shadcn with **Tailwind v4** (raw `oklch`/hex vars + `@theme inline`).
Check with `npx shadcn@latest --version` and that `globals.css` uses
`@import "tailwindcss";`.

### Option A — direct URL

```bash
npx shadcn@latest add https://designdna-lemon.vercel.app/r/mds-theme.json
```

This rewrites the CSS variables in the project's `globals.css` (`:root` and `.dark`)
to MDS values, plus `--radius` and the font stacks.

### Option B — namespaced registry (nicer for repeat use)

In the consumer's `components.json`:

```json
{
  "registries": {
    "@mds": "https://designdna-lemon.vercel.app/r/{name}.json"
  }
}
```

Then:

```bash
npx shadcn@latest add @mds/theme
```

---

## Subscribing to updates

Re-run the same `add` command whenever MDS changes:

```bash
npx shadcn@latest add @mds/theme    # pulls the latest token values
```

Pin a version by deploying MDS under a versioned path
(`/r/v1/mds-theme.json`, `/r/v2/...`) and pointing the consumer at the version it
wants — bump deliberately.

---

## Fonts (do this once in the consumer)

The registry sets `--font-sans` / `--font-mono`, but the fonts must be loaded.
In a Next.js consumer:

```ts
// app/layout.tsx
import { IBM_Plex_Sans, JetBrains_Mono } from "next/font/google";

const sans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-mds-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mds-mono" });
```

Then ensure the `--font-sans` value resolves to these — either set the variables to
`var(--font-mds-sans)` or use the literal family names (the registry already uses the
literal names, so just loading the fonts is enough).

---

## What gets mapped

| shadcn variable                | MDS token        |
| ------------------------------ | ---------------- |
| `--background`                 | `--mds-bg`       |
| `--foreground`                 | `--mds-text`     |
| `--card` / `--popover`         | `--mds-surface`  |
| `--primary`                    | `--mds-accent`   |
| `--primary-foreground`         | `--mds-accent-contrast` |
| `--secondary` / `--accent`     | `--mds-surface-2` |
| `--muted`                      | `--mds-bg-subtle` |
| `--muted-foreground`           | `--mds-text-muted` |
| `--border` / `--input`         | `--mds-border` (solid approx) |
| `--ring`                       | `--mds-focus`    |
| `--destructive`                | `--mds-danger`   |
| `--radius`                     | `16px` (MDS `lg`) |

> Note: shadcn's `--accent` is the neutral hover surface, **not** the brand accent —
> so it maps to MDS surface-2, while the brand colour lands on `--primary`.

---

## Caveats

- **Tailwind v3 shadcn** stores colours as HSL channels (`222 47% 11%`). This item
  ships hex, which won't fit that format — generate a channel-triplet variant first.
- **Borders/inputs** use a solid hex approximation of MDS's translucent border so
  components that stack borders stay crisp.
- This applies the **look**. MDS's richer primitives (Sheet drag handle, Command Bar,
  the monospace Label role) are patterns in `src/` — port those separately if wanted.
