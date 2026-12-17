import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "./Icons";
import SpecularButton from "./SpecularButton";

type Variant = "primary" | "light" | "outline-dark" | "outline-light" | "ocean";

const variants: Record<Variant, string> = {
  primary:
    "bg-cta text-white shadow-[0_10px_40px_-12px_rgba(62,155,214,0.8)] hover:bg-cta-hover",
  ocean: "bg-ocean-900 text-white hover:bg-ocean-700 shadow-[0_10px_40px_-14px_rgba(14,58,92,0.9)]",
  light: "bg-white text-ocean-900 hover:bg-sky-100",
  "outline-dark": "border border-white/25 text-white hover:border-white/60 hover:bg-white/5 backdrop-blur-sm",
  "outline-light": "border border-ocean-900/25 text-ocean-900 hover:border-ocean-900/60 hover:bg-white/40 backdrop-blur-sm",
};

/**
 * Colors for the SpecularButton edge light, per variant. Fills stay what they were
 * (CTA blue, navy, white, glass) so contrast and hierarchy don't change; the edge adds
 * a light that follows the cursor.
 */
export const specularColors: Record<
  Variant,
  { tint: string; tintHover: string; tintOpacity: number; textColor: string; lineColor: string; baseColor: string; blur?: number }
> = {
  primary: {
    tint: "#1f78b4",
    tintHover: "#1a6aa0",
    tintOpacity: 1,
    textColor: "#ffffff",
    lineColor: "#ffffff",
    baseColor: "#6bb6e4",
  },
  ocean: {
    tint: "#0e3a5c",
    tintHover: "#1d5a85",
    tintOpacity: 1,
    textColor: "#ffffff",
    lineColor: "#ffffff",
    baseColor: "#1d5a85",
  },
  light: {
    tint: "#ffffff",
    tintHover: "#e6f2f9",
    tintOpacity: 1,
    textColor: "#0e3a5c",
    lineColor: "#3e9bd6",
    baseColor: "#97cce3",
  },
  "outline-dark": {
    tint: "#ffffff",
    tintHover: "#ffffff",
    tintOpacity: 0.06,
    textColor: "#ffffff",
    lineColor: "#ffffff",
    baseColor: "#8fa0a6",
    blur: 6,
  },
  "outline-light": {
    tint: "#0e3a5c",
    tintHover: "#0e3a5c",
    tintOpacity: 0.04,
    textColor: "#0e3a5c",
    lineColor: "#1d70a8",
    baseColor: "#97cce3",
    blur: 6,
  },
};

/** Each variant's drop shadow, applied alongside the edge light. */
const specularShadow: Record<Variant, string> = {
  primary: "shadow-[0_10px_40px_-12px_rgba(62,155,214,0.8)]",
  ocean: "shadow-[0_10px_40px_-14px_rgba(14,58,92,0.9)]",
  light: "",
  "outline-dark": "",
  "outline-light": "",
};

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
  size?: "md" | "lg";
  /** SpecularButton edge light (default). `false` renders the plain button. */
  specular?: boolean;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className" | "children">;

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
  external,
  size = "md",
  specular: useSpecular = true,
  ...rest
}: Props) {
  const isExternal = external ?? /^https?:|^mailto:/.test(href);
  const Icon = isExternal && !href.startsWith("mailto:") ? ArrowUpRight : ArrowRight;
  const sizing = size === "lg" ? "h-14 px-8 text-[0.95rem]" : "h-12 px-6 text-sm";
  const cls = `group/btn relative inline-flex items-center justify-center gap-3 rounded-full font-medium tracking-wide transition-[background-color,border-color,color,transform] duration-300 ease-out-expo active:scale-[0.98] ${sizing} ${variants[variant]} ${className}`;

  const inner = (
    <>
      <span>{children}</span>
      <span className="relative -mr-1 flex size-6 items-center justify-center overflow-hidden">
        <Icon className="size-[18px] transition-transform duration-500 ease-out-expo group-hover/btn:translate-x-6" />
        <Icon className="absolute size-[18px] -translate-x-6 transition-transform duration-500 ease-out-expo group-hover/btn:translate-x-0" />
      </span>
    </>
  );

  if (useSpecular) {
    const colors = specularColors[variant];
    const extra = specularShadow[variant];
    return (
      <SpecularButton
        href={href}
        external={isExternal}
        size={null}
        radius={999}
        {...colors}
        className={`group/btn gap-3 tracking-wide ${sizing} ${extra} ${className}`}
        {...(isExternal && !href.startsWith("mailto:") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        {inner}
      </SpecularButton>
    );
  }

  if (isExternal) {
    return (
      <a
        href={href}
        className={cls}
        {...(href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
        {...rest}
      >
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {inner}
    </Link>
  );
}

/** Understated text link with an animated underline. */
export function TextLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  const external = /^https?:/.test(href);
  const cls = `group/link inline-flex items-center gap-2 font-medium ${className}`;
  const inner = (
    <>
      <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 ease-out-expo group-hover/link:bg-[length:100%_1px]">
        {children}
      </span>
      <ArrowRight className="size-4 transition-transform duration-500 ease-out-expo group-hover/link:translate-x-1" />
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
