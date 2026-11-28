/*
  站点根地址，用于 canonical / hreflang / sitemap / OG。
  正式域名定下来后在 Vercel 设 NEXT_PUBLIC_SITE_URL；没设时用 Vercel 的生产地址。
  （之前写死的 sente-career.com 不确定归属，canonical 指向它会把权重送给别人。）
*/
const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (vercelProd ? `https://${vercelProd}` : "https://sente-career.vercel.app")
).replace(/\/$/, "");
