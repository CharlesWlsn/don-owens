import Link from "next/link";
import { book, nav, site } from "@/content/site";
import { SubscribeForm } from "./SubscribeForm";

export function Footer() {
  return (
    <footer data-theme="dark" className="relative overflow-hidden bg-ocean-950 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/50 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-sky-500/10 blur-3xl"
      />
      <div className="container-x relative grid gap-14 py-20 md:grid-cols-12 md:py-24">
        {/* Target of the hero's "Read chapter one free" buttons. */}
        <div id="subscribe" className="scroll-mt-24 md:col-span-5">
          <p className="eyebrow text-sky-300">Stay in the loop</p>
          <p className="mt-5 max-w-md text-2xl leading-snug text-white/90 text-balance">
            Practical climate wins from Don, a few times a year. Plus Chapter One, free.
          </p>
          <div className="mt-8 max-w-md">
            <SubscribeForm compact cta="Subscribe" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-10 md:col-span-6 md:col-start-7 md:grid-cols-3">
          <div>
            <p className="eyebrow text-white/60">Explore</p>
            <ul className="mt-5 space-y-3 text-[0.95rem]">
              <li>
                <Link href="/" className="text-white/75 transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-white/75 transition-colors hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow text-white/60">Get the book</p>
            <ul className="mt-5 space-y-3 text-[0.95rem]">
              {book.amazon.formats.map((f) => (
                <li key={f.label}>
                  <a
                    href={f.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/75 transition-colors hover:text-white"
                  >
                    {f.label} on Amazon
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow text-white/60">Follow</p>
            <ul className="mt-5 space-y-3 text-[0.95rem]">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/75 transition-colors hover:text-white"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Sized in container units: the text is ~12.3em wide, so 6.7cqw fills ~83% of the
          box at every width. (vw sizing outgrew the 88rem cap, and bg-clip-text hid the overflow.) */}
      <div className="container-x relative [container-type:inline-size]">
        <p
          aria-hidden="true"
          className="display select-none whitespace-nowrap bg-gradient-to-b from-white/16 to-white/0 bg-clip-text pb-4 text-center text-[6.7cqw] leading-[0.9] text-transparent"
        >
          Burn Fuel Better
        </p>
      </div>

      <div className="container-x relative flex flex-col gap-3 border-t border-white/10 py-8 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {COPYRIGHT_YEAR} {site.author}. All rights reserved.
        </p>
        <p>
          <a href={`mailto:${site.email.general}`} className="transition-colors hover:text-white">
            {site.email.general}
          </a>
        </p>
      </div>
    </footer>
  );
}

// Static on purpose: prerendered pages can't read the clock. Bump yearly.
const COPYRIGHT_YEAR = 2026;
