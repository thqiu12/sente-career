import { notFound } from "next/navigation";

/* 没有匹配到的网址统一走 app/[lang]/not-found.tsx（否则 Next 会显示默认英文 404）。 */
export default function CatchAll() {
  notFound();
}
