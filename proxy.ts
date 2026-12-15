import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { locales, type Locale } from "./lib/i18n";

const arabicCountries = new Set([
  "SA","AE","EG","DZ","MA","TN","IQ","JO","KW","QA","BH","OM","LB","LY","SD","SY","YE","PS","MR","KM","DJ","SO"
]);

function localeFromCountry(country: string | null): Locale | null {
  if (!country) return null;
  if (arabicCountries.has(country)) return "ar";
  if (["CN","TW","HK","MO"].includes(country)) return "zh";
  if (country === "JP") return "ja";
  return null;
}

function localeFromHeader(header: string | null): Locale | null {
  if (!header) return null;
  const languages = header
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { tag: tag.toLowerCase(), q: q ? parseFloat(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);

  for (const { tag } of languages) {
    if (tag.startsWith("ar")) return "ar";
    if (tag.startsWith("zh")) return "zh";
    if (tag.startsWith("ja")) return "ja";
    if (tag.startsWith("en")) return "en";
  }
  return null;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/") {
    const country =
      request.headers.get("x-vercel-ip-country") ||
      request.headers.get("cf-ipcountry") ||
      request.headers.get("x-country-code");
    const locale =
      localeFromCountry(country) ||
      localeFromHeader(request.headers.get("accept-language")) ||
      "en";
    return NextResponse.redirect(new URL(`/${locale}`, request.url));
  }

  const hasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`)
  );

  if (!hasLocale) {
    return NextResponse.redirect(new URL(`/en${pathname}`, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next|favicon.ico|favicon.svg|icon.svg|opengraph-image|twitter-image|robots.txt|sitemap.xml|manifest.webmanifest).*)"],
};
