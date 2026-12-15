/**
 * Endless drifting smoke (dark sections) or clouds (light sections).
 * Two seamless sprite layers loop at different speeds for depth. Pure CSS
 * transform animation, so it runs on the compositor and costs no main-thread
 * time; reduced motion leaves both layers static. Styles live in globals.css.
 */
export function Atmosphere({
  kind,
  tone,
  reverse = false,
  className = "",
}: {
  kind: "smoke" | "clouds";
  /** "pale": shaded clouds that still read on near-white backgrounds. */
  tone?: "pale";
  /** Drift left-to-right instead of right-to-left. */
  reverse?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      data-atmo={kind}
      data-tone={tone}
      data-reverse={reverse ? "" : undefined}
      className={`atmo pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <div className="atmo-layer" data-layer="back" />
      <div className="atmo-layer" data-layer="front" />
    </div>
  );
}
