import { NextResponse, type NextRequest } from "next/server";
import { hasLocale, negotiateLocale } from "@/lib/i18n/config";

/** 没带语言前缀的路径，按 Accept-Language 重定向到 /zh 或 /ja。 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1] ?? "";
  if (hasLocale(first)) return;
  const lang = negotiateLocale(request.headers.get("accept-language"));
  const url = request.nextUrl.clone();
  url.pathname = pathname === "/" ? `/${lang}` : `/${lang}${pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // 跳过 Next 内部、元数据文件和带扩展名的静态资源
  matcher: [
    "/((?!_next|api|sitemap.xml|robots.txt|opengraph-image|icon|favicon.ico|.*\\..*).*)",
  ],
};
