"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { List, X } from "@phosphor-icons/react";

type Item = { href: string; label: string };

/** 小屏导航：按钮展开全屏菜单，Esc / 点链接关闭，关闭后焦点回到按钮。 */
export function MobileMenu({
  items,
  cta,
  labels,
}: {
  items: Item[];
  cta: Item;
  labels: { open: string; close: string; nav: string };
}) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      buttonRef.current?.focus();
    };
  }, [open]);

  return (
    <div className="xl:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? labels.close : labels.open}
        onClick={() => setOpen((v) => !v)}
        className="relative z-30 inline-flex h-12 w-12 items-center justify-center"
      >
        {open ? <X size={26} aria-hidden /> : <List size={26} aria-hidden />}
      </button>
      {open ? (
        <nav
          id="mobile-menu"
          aria-label={labels.nav}
          className="fixed inset-0 z-20 overflow-y-auto bg-white px-5 pb-10 pt-[132px]"
        >
          <ul className="flex flex-col border-t border-line">
            {items.map((it) => (
              <li key={it.href} className="border-b border-line">
                <Link
                  href={it.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-14 items-center text-[18px] font-bold"
                >
                  {it.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={cta.href}
            onClick={() => setOpen(false)}
            className="mt-8 flex min-h-12 items-center justify-center bg-green text-[17px] font-bold text-forest"
          >
            {cta.label}
          </Link>
        </nav>
      ) : null}
    </div>
  );
}
