import { Atmosphere } from "@/components/motion/Atmosphere";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";

/** Dark, smog-textured header shared by the interior pages. */
export function PageHeader({
  eyebrow,
  title,
  lead,
  children,
  aside,
  drift = false,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  children?: React.ReactNode;
  aside?: React.ReactNode;
  /** Add the drifting smoke layer over the static texture. */
  drift?: boolean;
}) {
  return (
    <section
      data-theme="dark"
      className="grain relative isolate overflow-hidden bg-smog-900 pb-20 pt-36 text-white md:pb-28 md:pt-44"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[url(/textures/smoke.webp)] bg-cover bg-center opacity-80"
      />
      {drift && <Atmosphere kind="smoke" className="-z-10" />}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-black/30 via-transparent to-smog-950"
      />
      <div
        aria-hidden="true"
        className="absolute -right-40 top-0 -z-10 h-full w-[45rem] bg-[radial-gradient(closest-side,rgba(62,155,214,0.25),transparent)]"
      />
      <div className={`container-x grid items-center gap-14 ${aside ? "md:grid-cols-12" : ""}`}>
        <div className={aside ? "md:col-span-7" : "max-w-4xl"}>
          <Reveal immediate>
            <p className="eyebrow text-sky-300">{eyebrow}</p>
          </Reveal>
          <SplitHeading
            as="h1"
            immediate
            className="mt-7 text-[clamp(2.6rem,6vw,5.4rem)] font-light leading-[1.02] tracking-[-0.02em] text-balance"
          >
            {title}
          </SplitHeading>
          {lead && (
            <Reveal delay={0.2} immediate>
              <p className="mt-7 max-w-2xl text-[1.1rem] leading-relaxed text-steel-300 md:text-[1.2rem]">{lead}</p>
            </Reveal>
          )}
          {children && (
            <Reveal delay={0.3} className="mt-10" immediate>
              {children}
            </Reveal>
          )}
        </div>
        {aside && <div className="md:col-span-5">{aside}</div>}
      </div>
    </section>
  );
}

export function SectionLabel({ children, tone = "light" }: { children: React.ReactNode; tone?: "light" | "dark" }) {
  return (
    <div className="flex items-center gap-4">
      <span className={`h-px w-10 ${tone === "light" ? "bg-sky-600/40" : "bg-sky-300/40"}`} />
      <span className={`eyebrow ${tone === "light" ? "text-ocean-700" : "text-sky-200"}`}>{children}</span>
    </div>
  );
}
