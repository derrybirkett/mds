# MDS Patterns

Patterns are the reason MDS exists. A component answers "what does a button look
like?" A pattern answers "what does a settings screen feel like?" — and that's the
question product teams actually need answered.

Each pattern is a real, interactive React component in `src/patterns/`. They use
placeholder content but production-grade structure: copy them into an app and swap
the data.

---

## App Shell

`src/patterns/AppShell.tsx` · _Clear, Fast_

The frame every screen lives in: a quiet top bar, a scrollable content well, and a
thumb-reachable bottom tab bar. The active tab is marked with the accent and a label
— never a hard border. A floating action button sits within thumb reach.

**Use it for:** the root layout of a mobile app.

---

## Settings Screen

`src/patterns/SettingsScreen.tsx` · _Calm, Clear_

iOS-style inset groups with monospace section labels. Toggles give instant feedback;
navigational rows reveal a soft chevron. Dense information made calm through grouping
and whitespace rather than dividers.

**Use it for:** preferences, account, configuration.

---

## Profile Screen

`src/patterns/ProfileScreen.tsx` · _Friendly, Clear_

A warm introduction: a soft gradient cover, an avatar overlapping the seam for depth,
airy stats, and paired primary/secondary actions so the next step is obvious.

**Use it for:** user and entity profiles, public pages.

---

## List + Detail

`src/patterns/ListDetail.tsx` · _Fast, Clear_

A responsive master/detail flow. On narrow screens the list pushes to a full-screen
detail with a back affordance; on wide screens the two panes sit side by side.
Selection state is shared across both layouts.

**Use it for:** inboxes, files, any browse-then-read flow.

---

## Search Screen

`src/patterns/SearchScreen.tsx` · _Fast, Forgiving_

Forgiving discovery. The empty field offers recents and trending so the user is never
staring at a blank page. Results filter live as they type, and a clear button keeps
correction one tap away. A friendly no-results state suggests what to try.

**Use it for:** global search, pickers, find-as-you-type.

---

## Command Bar

`src/patterns/CommandBar.tsx` · _Fast, Clear_

Keyboard-first navigation. Open with ⌘K, type to filter, move with the arrow keys,
run with Enter. The active item shows the accent and a Return glyph. Focus is trapped
and restored by Base UI's Dialog.

**Use it for:** power-user navigation and quick actions.

---

## AI Chat Screen

`src/patterns/AIChatScreen.tsx` · _Friendly, Calm_

A calm conversation with an assistant. Bubbles animate in gently, a three-dot
indicator stands in while the assistant "thinks", and reply suggestions lower the
cost of the next message. All motion respects reduced-motion.

**Use it for:** assistants, copilots, conversational interfaces.

---

## Empty State

`src/patterns/EmptyState.tsx` · _Friendly, Forgiving_

Nothing here yet, framed as an opportunity. A soft illustration, one warm line of
copy, a single obvious primary action, and a quieter secondary path.

**Use it for:** first runs, cleared lists, zero-data views.

---

## Loading State

`src/patterns/LoadingState.tsx` · _Calm, Fast_

Skeletons that mirror the real layout, so nothing jumps when content lands. A gentle
pulse signals activity without anxiety — calm placeholders, never blocking spinners.

**Use it for:** initial loads and content fetches.

---

## Extending the catalog

New patterns should: compose the eight core components, carry realistic placeholder
content, be tagged with the principles they embody, and register themselves in
`src/patterns/registry.ts` so they appear on the Patterns page automatically.
