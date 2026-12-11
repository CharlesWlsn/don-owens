# Burn Fuel Better: book website

The marketing site for *Burn Fuel Better: From Helpless to Hopeful in the Race Against Climate Change* by Don Owens.

It's built with Next.js 16 (App Router), Tailwind CSS v4, GSAP (ScrollTrigger + SplitText), and Lenis smooth scroll. There's no database. The free-chapter signup posts to Kit (ConvertKit) through `/api/subscribe`.

## Run it

```bash
npm install
cp .env.example .env.local   # add Kit keys (optional; the form runs in stub mode without them)
npm run dev                  # http://localhost:3000
```

```bash
npm run build && npm start   # production build
```

## Replace the placeholder content

All copy, links, and stats live in **`src/content/site.ts`**. Every placeholder is tagged `TODO(content)`:

```bash
grep -rn "TODO(content)" src
```

| What | Where |
|---|---|
| Amazon links (paperback, Kindle) | `book.amazon` |
| Synopsis, chapters, audience | `book.synopsis`, `book.chapters`, `book.audience` |
| Bio, highlights, timeline | `author.*` |
| Headshot | Put a file in `public/images/` and set `author.portrait = { src: "/images/don.jpg", width, height }`. The monogram card disappears automatically. |
| Reviews / endorsements | `praise` |
| Climate stats (each with its source) | `stats` |
| Press kit files and appearances | `media.downloads`, `media.appearances` |
| Emails and socials | `site.email`, `site.socials` |
| Domain | `NEXT_PUBLIC_SITE_URL` env var (used for canonical URLs, sitemap, OG) |
| Book cover | `public/images/cover.webp`. A higher-res file (1600×2400) sharpens the 3D book. |
| Social share image | `src/app/opengraph-image.jpg` (1200×630) |

## Kit (free chapter) setup

1. In Kit, create a form (or use an existing one) and set its **incentive email** to deliver the Chapter One PDF.
2. Under Settings → Developer, create a **v4 API key**.
3. Set `KIT_API_KEY` and `KIT_FORM_ID` (the number in the form's URL) in `.env.local`, and in Vercel under Project → Settings → Environment Variables.

Without the keys, `/api/subscribe` validates input and returns `{ ok: true, stub: true }`, so the UI can be tested end to end. The route also has a honeypot field to block simple bots.

## Deploy (Vercel)

Import the repo in Vercel, add the three env vars from `.env.example`, and deploy. Every page is prerendered static except `/api/subscribe`.

## How the motion is built

- **`src/lib/gsap.ts`** registers the plugins and defines the shared media queries (`desktop`, `mobile`, `reduce`).
- **`src/lib/schedule.ts`** provides `useDeferredGSAP`. Below-the-fold animation setup runs in idle time, so hydration stays fast (Lighthouse mobile: performance 98–100).
- **Hero** (`src/components/home/Hero.tsx`) is a smog/sky split driven by the `--split` CSS variable. The `TwoTone` component renders text twice and clips each copy to one side, so the title changes color where the divider crosses it. Scrolling pins the hero while the smog takes over.
- **The turn** (`Turn.tsx`) is a pinned scrub where the background clears from smog to sky and the nav flips theme at the midpoint.
- **Inside the book** (`InsideBook.tsx`) uses vertical scroll to drive a horizontal card track on desktop and falls back to native swipe on mobile.
- **`Book3D`** is a CSS 3D paperback (cover, spine, pages) built from the flat cover image.
- With `prefers-reduced-motion`, nothing pins or scrubs and all content renders statically.
- The nav reads the `data-theme` of the section beneath it, so it stays legible on dark and light sections.
