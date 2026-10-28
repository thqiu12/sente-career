import type { ReactNode } from "react";

type Variant = "primary" | "accent" | "ghost-light" | "ghost-dark";

const styles: Record<Variant, string> = {
  // black fill, white text
  primary: "bg-ink text-canvas hover:bg-ink-soft border border-transparent",
  // 先手绿 fill, black text (black-on-green passes AA)
  accent: "bg-green text-ink hover:brightness-[1.05] border border-transparent",
  // outline on white / green surfaces
  "ghost-light":
    "bg-transparent text-ink border border-ink/25 hover:border-ink hover:bg-ink hover:text-canvas",
  // kept for API compatibility; same as ghost-light in the light theme
  "ghost-dark":
    "bg-transparent text-ink border border-ink/25 hover:border-ink hover:bg-ink hover:text-canvas",
};

export function Button({
  children,
  href = "#contact",
  variant = "primary",
  className,
}: {
  children: ReactNode;
  href?: string;
  variant?: Variant;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 py-3 text-[15px] font-bold tracking-[0.01em] transition-[transform,background-color,filter,border-color,color] duration-200 active:translate-y-px ${styles[variant]} ${className ?? ""}`}
    >
      {children}
    </a>
  );
}
