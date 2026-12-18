# Monospace Design System (MDS)

A calm, mobile-first, **AI-native** design system starter — organized around real
product patterns, not a catalog of components.

It feels **friendly, calm, clear, fast, and human**. Drawn from Apple's Human
Interface Guidelines, Arc, and iOS-native apps; deliberately free of enterprise
heaviness, Material aesthetics, and dense, border-heavy layouts.

```
Friendly · Calm · Clear · Fast · Forgiving
```

## Stack

- **Next.js** (App Router) + **React 19** + **TypeScript** (strict, no `any`)
- **Tailwind CSS v4** with design tokens as CSS variables
- **Base UI** for accessible primitives (Dialog → Sheet, Command Bar)
- **Lucide** icons · **Motion** for animation
- Vercel-deployable out of the box

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

```bash
npm run build      # production build
npm run typecheck  # strict TypeScript, no emit
```

## What's inside

| Page          | Route         | Purpose                                  |
| ------------- | ------------- | ---------------------------------------- |
| Overview      | `/`           | A miniature design-system site           |
| Tokens        | `/tokens`     | Spacing, radius, type, motion, shadow    |
| Components     | `/components` | The eight core primitives, live          |
| Patterns      | `/patterns`   | Nine interactive product screens         |

## Structure

```
src/
  components/   Text, Icon, Button, Input, Card, Sheet, Surface, Stack
                + ThemeProvider / ThemeToggle
  patterns/     AppShell, Settings, Profile, List+Detail, Search,
                CommandBar, AIChat, EmptyState, LoadingState
  tokens/       Typed token source of truth
  lib/          Small framework-free utilities
app/            App Router pages + presentational chrome
docs/           design.md · patterns.md · principles.md
```

## Design tokens

All tokens live as CSS custom properties in [`app/globals.css`](./app/globals.css)
and are mirrored as typed objects in [`src/tokens/tokens.ts`](./src/tokens/tokens.ts).

- **Spacing** — 4, 8, 12, 16, 24, 32, 48, 64
- **Radius** — 8, 12, 16, 24
- **Motion** — 100ms, 200ms, 300ms
- **Typography** — Display, Heading, Body, Label, Caption
- **Shadows** — xs, sm, md, lg

Dark mode is class-based (`.dark` on `<html>`), set before paint to avoid flashes,
with a system-preference fallback.

## Documentation

- [docs/design.md](./docs/design.md) — values, voice, layout, motion, accessibility
- [docs/principles.md](./docs/principles.md) — the five principles and how to apply them
- [docs/patterns.md](./docs/patterns.md) — every pattern, what it's for, where it lives

## Deploy

Push to a Git repo and import into Vercel — zero configuration. The default Next.js
build settings apply.

## Use the theme in a shadcn/ui project

MDS publishes its look as a shadcn registry theme, so existing shadcn components
take on the MDS colours, radius and type in light and dark:

```bash
npx shadcn@latest add https://mds.monospace.studio/r/mds-theme.json
```

See [docs/consuming-with-shadcn.md](./docs/consuming-with-shadcn.md). Need a whole
app front end in this style (login, app shell, projects, billing, team)? That's
[Monokit](https://monospace.studio/products/monokit).

## Licence

MIT. See [LICENSE](./LICENSE).

---

A starting point, not a rulebook. Fork it, retune the tokens, and make it yours.
