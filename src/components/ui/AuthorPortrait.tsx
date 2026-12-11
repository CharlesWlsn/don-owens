import Image from "next/image";
import { author } from "@/content/site";

/**
 * Don's portrait. Until real photos land in `author.portrait`, renders a
 * designed monogram card in the same smog-to-sky language as the cover.
 */
export function AuthorPortrait({
  className = "",
  sizes = "(min-width: 768px) 40vw, 90vw",
  priority = false,
}: {
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  if (author.portrait) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image
          src={author.portrait.src}
          alt={`Portrait of ${author.name}`}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
          data-portrait-img
        />
      </div>
    );
  }

  // TODO(content): replace with Don's headshot by setting author.portrait in src/content/site.ts
  return (
    <div
      role="img"
      aria-label={`${author.name}`}
      className={`relative overflow-hidden bg-smog-900 ${className}`}
    >
      <div data-portrait-img className="absolute inset-0">
        <div className="absolute inset-0 bg-[url(/textures/smoke.webp)] bg-cover bg-center" />
        <div
          className="absolute inset-0 bg-[url(/textures/sky.webp)] bg-cover bg-center"
          style={{ clipPath: "polygon(58% 0, 100% 0, 100% 100%, 38% 100%)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ocean-950/80 via-transparent to-transparent" />
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="display grad-text grad-silver-sky text-[clamp(6rem,14vw,11rem)] font-extralight tracking-[0.02em]">
          DO
        </span>
      </div>
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-white md:p-8">
        <div>
          <p className="display text-lg font-light">{author.name}</p>
          <p className="mt-1 text-xs tracking-wide text-white/70">Engineer · Inventor · Lawyer</p>
        </div>
      </div>
    </div>
  );
}
