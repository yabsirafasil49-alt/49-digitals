import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { notFound } from "next/navigation";
import { dictionaries, isLocale, locales } from "@/lib/i18n";
import "../globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-display",
  display: "swap",
});

const sans = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://49digital.studio";

export const viewport: Viewport = {
  themeColor: "#070707",
  width: "device-width",
  initialScale: 1,
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = dictionaries[locale];

  return {
    metadataBase: new URL(baseUrl),
    title: t.meta.title,
    description: t.meta.description,
    keywords: [
      "web design studio",
      "luxury website design",
      "school website design",
      "clinic website design",
      "hotel website design",
      "remote web agency",
      "49 Digital",
    ],
    authors: [{ name: "49 Digital" }],
    creator: "49 Digital",
    alternates: {
      canonical: `${baseUrl}/${locale}`,
      languages: {
        en: `${baseUrl}/en`,
        ar: `${baseUrl}/ar`,
        "zh-Hans": `${baseUrl}/zh`,
        ja: `${baseUrl}/ja`,
        "x-default": `${baseUrl}/en`,
      },
    },
    openGraph: {
      type: "website",
      locale: locale === "zh" ? "zh_CN" : locale === "ja" ? "ja_JP" : locale === "ar" ? "ar_AR" : "en_US",
      url: `${baseUrl}/${locale}`,
      siteName: "49 Digital",
      title: t.meta.title,
      description: t.meta.description,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "49 Digital — Digital experiences that move business forward" }],
    },
    twitter: {
      card: "summary_large_image",
      title: t.meta.title,
      description: t.meta.description,
      images: ["/opengraph-image"],
    },
       robots: { index: true, follow: true },
    verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
    icons: { icon: "/favicon.svg" },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dir = locale === "ar" ? "rtl" : "ltr";

  return (
    <html lang={locale === "zh" ? "zh-Hans" : locale} dir={dir} className={`${display.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
