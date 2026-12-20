/**
 * Canonical public URL. Priority: NEXT_PUBLIC_SITE_URL, then the Vercel production domain
 * (exposed by Vercel as a system env var), then localhost for local development.
 * Never falls back to a domain the studio does not own.
 */
function resolveSiteUrl(): string {
  const explicit = (process.env.NEXT_PUBLIC_SITE_URL ?? "").trim();
  const vercel = (process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "").trim();
  const raw = explicit || (vercel ? `https://${vercel}` : "http://localhost:3000");
  return (raw.includes("://") ? raw : `https://${raw}`).replace(/\/+$/, "");
}

export const siteUrl = resolveSiteUrl();

export const site = {
  name: "49 Digital",
  email: "49digitals@gmail.com",
  phone: "+251 905 677 019",
  phoneDisplay: "0905 677 019",
  whatsapp: "https://wa.me/251905677019",
  telegram: "https://t.me/Digitals49",
  telegramHandle: "@Digitals49",
  location: "Remote studio · Ethiopia",
  // Postal address for the German Impressum (legally required for German-facing business sites).
  // Leave empty until you add it; the Impressum page then shows a clear notice instead of an address.
  address: "",
  availability: "Taking on three projects for Q1 2027",
  // Add verified social profile URLs here when the accounts are live.
  socials: [] as { label: string; href: string }[],
};
