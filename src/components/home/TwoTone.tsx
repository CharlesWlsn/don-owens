/**
 * Renders content twice and clips each copy to one side of the hero split
 * (`--split`, inherited from [data-hero]). Text over smog reads light, text
 * over sky reads dark, and the seam follows the divider as it moves.
 * Must span the full hero width so percentages line up with the background.
 */
export function TwoTone({
  children,
  className = "",
  lightClass = "text-cloud-50",
  darkClass = "text-ocean-900",
  ...rest
}: {
  children: React.ReactNode;
  className?: string;
  lightClass?: string;
  darkClass?: string;
} & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`relative w-full ${className}`} {...rest}>
      <div data-tone="light" className={lightClass} style={{ clipPath: "inset(-50% calc(100% - var(--split)) -50% 0)" }}>
        {children}
      </div>
      <div
        data-tone="dark"
        aria-hidden="true"
        className={`absolute inset-0 ${darkClass}`}
        style={{ clipPath: "inset(-50% 0 -50% var(--split))" }}
      >
        {children}
      </div>
    </div>
  );
}
