import { Button } from "./button";

/** 数据为空时的正当说明（不能是空白页，也不能是占位符）。 */
export function EmptyState({
  title,
  body,
  cta,
  href,
}: {
  title: string;
  body: string;
  cta: string;
  href: string;
}) {
  return (
    <div className="flex flex-col items-start gap-4 border border-line bg-paper px-8 py-12">
      <span aria-hidden className="h-4 w-4 rounded-full bg-green" />
      <h2 className="font-serif-cjk text-[24px] font-black">{title}</h2>
      <p className="max-w-[560px] text-[16px] leading-[1.9] text-muted">{body}</p>
      <Button href={href} variant="forest">
        {cta}
      </Button>
    </div>
  );
}
