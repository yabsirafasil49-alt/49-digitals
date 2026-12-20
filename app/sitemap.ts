import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n";
import { industrySlugs } from "@/lib/industries";
import { languageAlternates } from "@/lib/seo";
import { site, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", ...industrySlugs.map((slug) => `/services/${slug}`)];
  const lastModified = new Date();
  const entries: MetadataRoute.Sitemap = pages.flatMap((path) =>
    locales.map((locale) => ({
      url: `${siteUrl}/${locale}${path}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: path === "" ? (locale === "en" ? 1 : 0.9) : 0.8,
      alternates: { languages: languageAlternates(path) },
    })),
  );
  if (site.address) entries.push({ url: `${siteUrl}/de/impressum`, lastModified, changeFrequency: "yearly", priority: 0.2 });
  return entries;
}
