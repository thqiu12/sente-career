import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "green" | "forest" | "outline" | "outline-light" | "white";

const styles: Record<Variant, string> = {
  green: "bg-green text-forest hover:bg-[#3ff09a]",
  forest: "bg-forest text-white hover:bg-forest-2",
  outline: "border border-ink text-ink hover:bg-ink hover:text-white",
  "outline-light": "border border-white text-white hover:bg-white hover:text-forest",
  white: "bg-white text-forest hover:bg-paper",
};

/** 直角按钮。总是渲染成链接（站内导航），最小高度 48px。 */
export function Button({
  href,
  children,
  variant = "green",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-12 items-center justify-center gap-2 px-6 py-3 text-[16px] font-bold transition-colors ${styles[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
