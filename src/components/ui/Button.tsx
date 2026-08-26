import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "light" | "ghost";
  className?: string;
  external?: boolean;
  ariaLabel?: string;
};

const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary: "bg-forest-800 text-white hover:bg-forest-900",
  light: "bg-white text-forest-800 hover:bg-forest-50",
  ghost: "border border-line bg-transparent text-forest-800 hover:bg-forest-50",
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
  external,
  ariaLabel,
}: ButtonProps) {
  const isExternal = external ?? href.startsWith("http");

  return (
    <a
      href={href}
      aria-label={ariaLabel}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 font-bold transition duration-200 hover:-translate-y-px ${variants[variant]} ${className}`}
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}
