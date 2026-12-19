import Link from "next/link";
import { Stone } from "@/components/brand";
import { ja } from "@/dictionaries/ja";
import { zh } from "@/dictionaries/zh";

/* not-found 拿不到 params，中日两种语言都显示。 */
export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-[760px] flex-col items-start gap-6 px-5 py-24 sm:px-6">
      <Stone className="h-12 w-12" />
      <div className="flex flex-col gap-3">
        <h1 className="font-serif-cjk text-[32px] font-black">{zh.notFound.title}</h1>
        <p className="text-[16px] text-muted">{zh.notFound.body}</p>
        <Link href="/zh" className="font-bold">
          {zh.notFound.cta} →
        </Link>
      </div>
      <div lang="ja" className="flex flex-col gap-3 border-t border-line pt-6">
        <p className="font-serif-cjk text-[22px] font-black">{ja.notFound.title}</p>
        <p className="text-[15px] text-muted">{ja.notFound.body}</p>
        <Link href="/ja" className="font-bold">
          {ja.notFound.cta} →
        </Link>
      </div>
    </section>
  );
}
