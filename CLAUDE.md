@AGENTS.md

# Burn Fuel Better: project rules

The marketing site for Don Owens' book *Burn Fuel Better*. It's built with Next.js 16 (App Router), Tailwind v4, GSAP, and Lenis. There's no database.

## Git (always follow)

- **Identity:** every commit, push, and merge is authored and committed as **Charles Wilson <charles.wilson@booksidepress.com>**. Check `git config user.name` / `user.email` before committing, and set them at repo level if they're wrong.
- **No AI attribution:** no `Co-Authored-By`, no `Claude-Session`, no "Generated with" lines in commits, merges, or anything pushed.
- **Branches:** `feat/<topic>`, `fix/<topic>`, or `chore/<topic>`. Never `claude/`.
- **Flow:** branch from an up-to-date `main`, then commit. Merge directly into `main` (`--ff-only` when possible, otherwise a merge commit), push `main`, and delete the branch. No PRs unless asked.
- **Before merging:** run the verification below. Never force-push `main` without explicit approval.

## Commands

```bash
npm run dev          # localhost:3000
npm run lint
npx tsc --noEmit
npm run build        # every page prerenders static except /api/subscribe
```

## Where things live

- `src/content/site.ts`: **all copy, links, stats, reviews.** Placeholders are tagged `TODO(content)`. Never invent statistics: every stat needs a `source` and a `sourceUrl`.
- `src/components/home/*`: home sections in page order (Hero → Problem → Turn → InsideBook → AuthorTeaser → Praise → FinalCta).
- `src/components/ui/*`: shared UI (Book3D, Nav, Footer, Button, PageHeader, Accordion, Timeline, VideoGallery, SpecularButton).
- Buttons: `Button` renders a `SpecularButton` (React Bits, ported to TSX): the variant's fill plus a WebGL light on the edge that follows the cursor. Use `specularColors` from `Button.tsx` for one-off buttons (Nav, VideoGallery; the Contact email pill styles its own gradient). WebGL starts only after the first interaction, once on screen, in idle time; until then a CSS hairline draws the edge. `specular={false}` gives the plain button.
- `src/components/motion/*`: Reveal, SplitHeading, Counter, Parallax, Marquee, SmoothScroll (Lenis).
- `src/lib/gsap.ts`: plugin registration and the `MQ` media queries. `src/lib/schedule.ts`: `useDeferredGSAP`.
- `src/app/api/subscribe/route.ts` + `src/lib/kit.ts`: Kit v4 signup endpoint, kept for a future form (no page posts to it right now). It runs in stub mode when `KIT_API_KEY` or `KIT_FORM_ID` is missing.

## Next.js 16 specifics

- Cache Components is on. Don't use `new Date()`, `Math.random()`, or other request-time values in prerendered components (that's why the footer year is a constant).
- Read `node_modules/next/dist/docs/` before using an unfamiliar API (see AGENTS.md).

## Motion conventions

- Wrap every animation in `gsap.matchMedia()` using `MQ`, and give it a reduced-motion path: no pins and no scrubs, with content visible and static.
- Below-the-fold setup uses `useDeferredGSAP` (idle-time). Above-the-fold setup passes `immediate`. Only Hero, Nav, and `template.tsx` use plain `useGSAP`.
- Above-the-fold elements that animate in carry `data-intro`. The inline `js-intro` class hides them before paint, and `SmoothScroll` releases it.
- The hero book entrance is CSS (`[data-hero-book]` in `globals.css`), so the cover paints early for LCP. Don't move it to JS or add an opacity fade.
- Animate `transform` / `clip-path` / CSS vars only. Never animate `left`/`top`, which causes layout shift.
- Don't put a CSS `transition-transform` on elements that GSAP animates (they fight). Use `transition-[translate]` or another specific property.
- Pinned sections (Hero, Turn, InsideBook) must stay in DOM order, so the trigger positions below them stay correct.

## Design and accessibility

- Tokens are in `globals.css` `@theme`: `smog-*` (dark), `ocean-*`, `sky-*`, `cloud-50`, `leaf-*`.
- White-text buttons use `bg-cta` / `hover:bg-cta-hover` (#1f78b4, 4.8:1). Don't use `sky-500` behind white text.
- On light backgrounds, keep body/meta text at `text-ocean-900/70` or stronger.
- Every full-width section sets `data-theme="dark" | "light"` so the floating nav adapts.

## Verification before merge

1. `npm run lint`, `npx tsc --noEmit`, `npm run build`: all clean.
2. Playwright (Chromium is preinstalled): screenshots at 1440×900 and 390×844, a `reducedMotion: 'reduce'` pass, and no console errors or horizontal overflow.
3. Lighthouse mobile on `/` stays ≥ 90 in every category (baseline: 98 / 100 / 100 / 100, CLS 0).
