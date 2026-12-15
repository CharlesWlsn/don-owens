import { Atmosphere } from "@/components/motion/Atmosphere";
import { Parallax } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Book3D } from "@/components/ui/Book3D";
import { Button } from "@/components/ui/Button";
import { book } from "@/content/site";

export function FinalCta() {
  return (
    <section
      id="buy"
      data-theme="light"
      aria-labelledby="buy-title"
      className="relative isolate overflow-hidden bg-sky-200 py-28 text-ocean-900 md:py-40"
    >
      <Parallax speed={16} className="absolute inset-x-0 -top-[15%] -z-10 h-[130%]">
        <div aria-hidden="true" className="size-full bg-[url(/textures/sky.webp)] bg-cover bg-center" />
        <Atmosphere kind="clouds" />
      </Parallax>
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-white/70 to-transparent" />

      <div className="container-x grid items-center gap-16 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="eyebrow text-ocean-700">Available now</p>
          <SplitHeading
            id="buy-title"
            as="h2"
            className="display mt-8 text-[clamp(2.6rem,6.6vw,6.2rem)] font-light"
          >
            Burn fuel better. Starting today.
          </SplitHeading>
          <Reveal>
            <p className="mt-8 max-w-lg text-[1.08rem] leading-relaxed text-ocean-900/80">{book.hook}</p>
          </Reveal>
          <Reveal stagger={0.1} className="mt-10 flex flex-wrap gap-3">
            {book.amazon.formats.map((f, i) => (
              <Button key={f.label} href={f.href} variant={i === 0 ? "ocean" : "outline-light"} size="lg">
                {f.label} on Amazon
              </Button>
            ))}
          </Reveal>
        </div>
        <div className="flex justify-center md:col-span-5">
          <Book3D width="min(60vw, 300px)" rotate={26} shadow="light" interactive />
        </div>
      </div>
    </section>
  );
}
