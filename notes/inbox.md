# Inbox

Handovers between sessions. Newest first; only the top section is live.

## Handover — 2026-12-18

MDS is in the portfolio (cloned to `~/Developer/mds`) and open source from this PR (MIT). Derry's plan, 2026-12-18:

1. **Now: free and open, and Monokit's design layer.** MDS stays a public, free design system. Its look reaches paying builders as a Monokit theme ("Calm"), so Monokit holds the depth: blocks, flows and app screens.
2. **Later: a paid pack, marketed on its own.** Friendly, simple and B2C, with basic widgets only, not B2B scale. Buyers who outgrow it upgrade to Monokit with the MDS theme.
3. **Widgets are the focus.** A simple page of widgets is the showcase that fits this design system best.

Live at https://mds.monospace.studio (Vercel project `designdna`, team monospacestudio; its Git link still names the old repo `monospace-design-system`, which GitHub redirects to `mds`). The shadcn theme is served at `/r/mds-theme.json`.

- [ ] @ready Widgets page: `/widgets` with a handful of small, friendly widgets (weather, timer, habit streak, quick note, poll, rating…) in MDS components; also the seed of the paid pack. Monokit's 14 chat widgets (`monokit-site`, `docs/widgets-roadmap.md`) are the reference for scope, not for code (Monokit is shadcn/Radix, MDS is Base UI)
- [ ] @ready Monokit side: port the MDS look as a Monokit theme ("Calm"), using the `mds-theme` registry values; goes with the theme work already in progress in `monokit-site` (feat/sproutt-theme). Monokit's sales page then names MDS as the free way in
- [ ] @ready Product card on monospace.studio/products (free, open, links to the live site and GitHub)
- [ ] @decision Rename the Vercel project `designdna` → `mds` and re-point its Git link at `derrybirkett/mds`
- [ ] @decision Paid pack: name, price (one-off, below Monokit's $149) and what's in it beyond the free widgets; Polar like Monokit. The repo is public, so the pack has to be a separate private repo or download
- [ ] @ready Dependencies are from 2026-06 (Next 15.5, Base UI 1.0 beta); upgrade before building widgets
