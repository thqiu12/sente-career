import { hasLocale, type Locale } from "./config";

export function localizedPath(lang: Locale, path: string): string {
  const p = path.startsWith("/") ? path : `/${path}`;
  return p === "/" ? `/${lang}` : `/${lang}${p}`;
}

export function stripLocale(pathname: string): string {
  const [, first, ...rest] = pathname.split("/");
  if (first && hasLocale(first)) return rest.length ? `/${rest.join("/")}` : "/";
  return pathname || "/";
}

export function swapLocale(pathname: string, to: Locale): string {
  return localizedPath(to, stripLocale(pathname));
}
