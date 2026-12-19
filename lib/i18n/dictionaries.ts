import "server-only";
import type { Locale } from "./config";

const loaders = {
  zh: () => import("@/dictionaries/zh").then((m) => m.zh),
  ja: () => import("@/dictionaries/ja").then((m) => m.ja),
};

export const getDictionary = (lang: Locale) => loaders[lang]();
export type { Dictionary } from "@/dictionaries/zh";
