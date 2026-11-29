import Image from "next/image";
import type { PartnerLogo } from "@/lib/content/types";

/** 学员内定企业 logo。需企业授权，没有数据时整条不渲染。 */
export function LogoStrip({ logos, label }: { logos: PartnerLogo[]; label: string }) {
  if (logos.length === 0) return null;
  return (
    <section className="border-b border-line">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-6 px-5 py-7 sm:px-6">
        <h2 className="text-[13px] font-bold text-muted">{label}</h2>
        <ul className="grid flex-1 grid-cols-[repeat(auto-fit,minmax(120px,1fr))] gap-3">
          {logos.map((l) => (
            <li key={l.name} className="flex h-11 items-center justify-center bg-paper px-3">
              <Image src={l.src} alt={l.name} width={120} height={32} className="h-8 w-auto object-contain" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
