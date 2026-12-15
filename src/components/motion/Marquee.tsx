/** Infinite, CSS-driven marquee. Pauses on hover and stops with reduced motion. */
export function Marquee({
  children,
  reverse = false,
  duration = 60,
  className = "",
}: {
  children: React.ReactNode;
  reverse?: boolean;
  duration?: number;
  className?: string;
}) {
  return (
    <div
      className={`marquee relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] ${className}`}
    >
      <div
        className="marquee-track flex w-max"
        data-reverse={reverse ? "" : undefined}
        style={{ "--marquee-duration": `${duration}s` } as React.CSSProperties}
      >
        <div className="flex shrink-0 gap-5 pr-5">{children}</div>
        {/* Visual duplicate for the seamless loop: hidden from assistive tech and focus. */}
        <div className="flex shrink-0 gap-5 pr-5" aria-hidden="true" inert>
          {children}
        </div>
      </div>
    </div>
  );
}
