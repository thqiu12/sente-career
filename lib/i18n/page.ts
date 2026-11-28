import "server-only";
import { notFound } from "next/navigation";
import { hasLocale, type Locale } from "./config";
import { getDictionary, type Dictionary } from "./dictionaries";

/** 页面通用开头：解析 lang（不支持就 404）并取字典。 */
export async function resolvePage(params: Promise<{ lang: string }>): Promise<{ lang: Locale; dict: Dictionary }> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return { lang, dict: await getDictionary(lang) };
}
