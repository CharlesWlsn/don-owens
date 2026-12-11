import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "./Icons";

type Variant = "primary" | "light" | "outline-dark" | "outline-light" | "ocean";

const variants: Record<Variant, string> = {
  primary:
    "bg-cta text-white shadow-[0_10px_40px_-12px_rgba(62,155,214,0.8)] hover:bg-cta-hover",
  ocean: "bg-ocean-900 text-white hover:bg-ocean-700 shadow-[0_10px_40px_-14px_rgba(14,58,92,0.9)]",
  light: "bg-white text-ocean-900 hover:bg-sky-100",
  "outline-dark": "border border-white/25 text-white hover:border-white/60 hover:bg-white/5 backdrop-blur-sm",
  "outline-light": "border border-ocean-900/25 text-ocean-900 hover:border-ocean-900/60 hover:bg-white/40 backdrop-blur-sm",
};

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
  size?: "md" | "lg";
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className" | "children">;

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
  external,
  size = "md",
  ...rest
}: Props) {
  const isExternal = external ?? /^https?:|^mailto:/.test(href);
  const Icon = isExternal && !href.startsWith("mailto:") ? ArrowUpRight : ArrowRight;
  const cls = `group/btn relative inline-flex items-center justify-center gap-3 rounded-full font-medium tracking-wide transition-[background-color,border-color,color,transform] duration-300 ease-out-expo active:scale-[0.98] ${
    size === "lg" ? "h-14 px-8 text-[0.95rem]" : "h-12 px-6 text-sm"
  } ${variants[variant]} ${className}`;

  const inner = (
    <>
      <span>{children}</span>
      <span className="relative -mr-1 flex size-6 items-center justify-center overflow-hidden">
        <Icon className="size-[18px] transition-transform duration-500 ease-out-expo group-hover/btn:translate-x-6" />
        <Icon className="absolute size-[18px] -translate-x-6 transition-transform duration-500 ease-out-expo group-hover/btn:translate-x-0" />
      </span>
    </>
  );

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
