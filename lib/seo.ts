import { htmlLang, locales } from "./i18n";
import { siteUrl } from "./site";

/** hreflang map (plus x-default) for a path that exists in every locale, e.g. "" or "/services/schools". */
export function languageAlternates(path = ""): Record<string, string> {
  return {
    ...Object.fromEntries(locales.map((locale) => [htmlLang[locale], `${siteUrl}/${locale}${path}`])),
    "x-default": `${siteUrl}/en${path}`,
  };
}
