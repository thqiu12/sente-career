"use client";

import { useEffect, useState } from "react";
import { SenteLockup } from "./brand";
import { Button } from "./button";

const links = [
  { href: "#about", label: "关于先手", id: "about" },
  { href: "#paths", label: "适合谁", id: "paths" },
  { href: "#programs", label: "课程体系", id: "programs" },
  { href: "#toolkit", label: "工具链", id: "toolkit" },
  { href: "#process", label: "流程", id: "process" },
  { href: "#faq", label: "FAQ", id: "faq" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  // border appears once the hero top leaves the area under the nav
  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero) return;
    const obs = new IntersectionObserver(
      ([e]) => setScrolled(e.intersectionRatio < 0.98),
      { threshold: [0.98, 1] },
    );
    obs.observe(hero);
    return () => obs.disconnect();
  }, []);

  // active section highlight
  useEffect(() => {
    const els = links
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => !!el);
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-canvas/90 backdrop-blur-md transition-[border-color,box-shadow] duration-300 ${
        scrolled
          ? "border-b border-ink/8 shadow-[0_6px_24px_-18px_rgba(17,18,20,0.35)]"
          : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-5 sm:px-8">
        <a href="#top" aria-label="先手就职 首页" className="rounded-sm py-1">
          <SenteLockup tone="ink" />
        </a>

        <nav aria-label="主导航" className="hidden items-center gap-0.5 lg:flex">
          {links.map((l) => {
            const isActive = active === l.id;
            return (
              <a
                key={l.href}
                href={l.href}
                aria-current={isActive ? "true" : undefined}
                className={`relative rounded-full px-3.5 py-2.5 text-[14px] font-bold transition-colors ${
                  isActive ? "text-ink" : "text-ink/55 hover:text-ink"
                }`}
              >
                {l.label}
                {isActive && (
                  <span className="absolute inset-x-3.5 -bottom-0.5 h-[3px] rounded-full bg-green" />
                )}
              </a>
            );
          })}
        </nav>

        <Button href="#contact" variant="accent" className="px-5 py-2.5 text-[14px]">
          加微信咨询
        </Button>
      </div>
    </header>
  );
}
