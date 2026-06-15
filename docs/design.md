# Monospace Design System

A calm, mobile-first, AI-native design system. MDS is organized around **product
patterns**, not a catalog of components — the patterns are where the system proves
its worth.

## Values

- **Friendly**
- **Calm**
- **Clear**
- **Fast**
- **Forgiving**

See [principles.md](./principles.md) for how each value is applied and tested.

## Voice

Short sentences.
Plain language.
No jargon.

Write to a calm, capable friend. Prefer verbs to nouns, concrete to abstract. If a
sentence can be shorter, make it shorter.

## Layout

Mobile first.
Comfortable spacing.
Readable typography.

- Design the small screen first; scale up with intent.
- Lean on the spacing scale (4 → 64) for a consistent rhythm.
- Body text stays at a relaxed line height; lines don't run too long.
- Avoid excessive borders — separate with space, shadow, and surface tone.

## Type

A humanist sans (**IBM Plex Sans**) carries reading text. A monospace
(**JetBrains Mono**) carries labels, metadata, and the wordmark — the signature
that gives MDS its name.

| Role    | Family | Use                                            |
| ------- | ------ | ---------------------------------------------- |
| Display | Sans   | Page titles and hero moments. Used sparingly.  |
| Heading | Sans   | Section titles and card headers.               |
| Body    | Sans   | Default reading text.                          |
| Label   | Mono   | Eyebrows, tags, metadata. Uppercase, tracked.  |
| Caption | Sans   | Helper text, timestamps, secondary detail.     |

## Color

Warm paper neutrals with a single calm accent. Status colors (success, warning,
danger) are reserved for meaning, never decoration. Every token is defined for both
light and dark; dark mode is a soft, warm charcoal — never pure black.

All foreground/background pairings meet **WCAG AA** contrast.

## Motion

Subtle.
Functional.
Never decorative.

- Three durations: 100ms (fast), 200ms (base), 300ms (slow).
- A single expressive easing curve (`--ease-out`) for entrances and movement.
- Motion communicates: where something came from, that an action registered.
- All motion respects `prefers-reduced-motion`.

## Accessibility

Keyboard support.
Focus visibility.
AA contrast minimum.

- Every interactive element is reachable and operable by keyboard.
- A calm, high-contrast focus ring is always visible for keyboard users.
- Labels, hints, and errors are wired with the correct `aria` relationships.
- Overlays (Sheet, Command Bar) trap focus and restore it on close.

## Tokens

All values are exposed as CSS custom properties in `app/globals.css` and mirrored as
typed objects in `src/tokens/tokens.ts`. Change a variable and the system follows.

- **Spacing:** 4, 8, 12, 16, 24, 32, 48, 64
- **Radius:** 8, 12, 16, 24
- **Motion:** 100ms, 200ms, 300ms
- **Typography:** Display, Heading, Body, Label, Caption
- **Shadows:** xs, sm, md, lg

## Architecture

```
src/
  components/   Eight core primitives + theme infrastructure
  patterns/     Nine product patterns (the heart of MDS)
  tokens/       Typed token source of truth
  lib/          Small framework-free utilities
app/            Next.js App Router pages (Overview, Tokens, Components, Patterns)
docs/           This documentation
```
