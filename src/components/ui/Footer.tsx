import { site } from "@/content/site";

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
      {/* Sized in container units: the text is ~12.3em wide, so 6.7cqw fills ~83% of the
          box at every width. (vw sizing outgrew the 88rem cap, and bg-clip-text hid the overflow.) */}
      <div className="container-x relative pt-16 [container-type:inline-size] md:pt-20">
        <p
          aria-hidden="true"
          className="display select-none whitespace-nowrap bg-gradient-to-b from-white/16 to-white/0 bg-clip-text pb-4 text-center text-[6.7cqw] leading-[0.9] text-transparent"
        >
          Burn Fuel Better
        </p>
      </div>

      <div className="container-x relative border-t border-white/10 py-8 text-center text-xs text-white/60">
        <p>
          © {COPYRIGHT_YEAR} {site.author}. Powered by Inks and Bindings | RR
        </p>
      </div>
    </footer>
  );
}

// Static on purpose: prerendered pages can't read the clock. Bump yearly.
const COPYRIGHT_YEAR = 2026;
