# 49 Digital — Premium multilingual studio website

A responsive, four-language agency website built with Next.js 16.5.1, React 19.3.1 and TypeScript. The design uses a restrained black-and-white system with an interactive particle identity, editorial project mockups, animated section reveals and mobile navigation.

## Included

- English (`/en`), Arabic (`/ar`), Simplified Chinese (`/zh`) and Japanese (`/ja`) pages.
- Arabic right-to-left layout.
- Automatic language selection from supported country and browser-language headers; visitors can always choose a language manually.
- Locale-aware page metadata, canonical URLs, `hreflang`, Open Graph metadata, JSON-LD, sitemap and robots rules.
- Responsive layouts for phones, tablets, laptops and large desktop screens.
- Monochrome 196-particle wordmark with pointer interaction, orbit animation, scroll progress, section reveals and hover details.
- Reduced-motion support and accessible keyboard focus states.
- Server-side contact delivery through Resend or Gmail SMTP (with a free Web3Forms fallback), honeypot, validation, same-origin check and best-effort per-instance rate limiting.
- WhatsApp and Telegram contact links.
- Concept portfolio cards clearly labeled as concepts.

## Requirements

- Node.js 20.9 or newer (Node.js 22 LTS recommended).
- npm.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

On Windows PowerShell, use `Copy-Item .env.example .env.local` instead of `cp`.

Open <http://localhost:3000>.

## Contact form — make delivery live

Enquiries go to **49digitals@gmail.com**. The form only shows success when a provider confirms acceptance. Providers are tried in this order, using whichever are configured:

1. **Resend** (needs a domain you own): `RESEND_API_KEY` + `CONTACT_FROM_EMAIL` on a verified domain. Gmail, googlemail and resend.dev senders are rejected.
2. **Gmail SMTP** (free): `GMAIL_USER=49digitals@gmail.com` + `GMAIL_APP_PASSWORD` (Google App Password; enable 2-Step Verification at myaccount.google.com/security, then create it at myaccount.google.com/apppasswords).
3. **Web3Forms** (free, browser-side fallback): `NEXT_PUBLIC_WEB3FORMS_KEY`, used only when the server reports no provider configured.

In all cases the visitor's address is the reply-to. Set the variables in Vercel (Production), then redeploy. If delivery fails, the Vercel log for `/api/contact` states the cause.

## Before deployment

1. Set `NEXT_PUBLIC_SITE_URL` to the exact domain you will deploy on. If you use a Vercel subdomain initially, use that URL until a custom domain is connected.
2. Add the mail-provider secrets in the host dashboard.
3. Replace placeholder portfolio concepts with completed work as soon as real client work is available. Keep each concept disclosure in place until then.
4. Add verified social-profile URLs in `lib/site.ts` only after the accounts exist.
5. Have native speakers review Arabic, Chinese and Japanese copy and test text direction, line breaks and links on real devices.
6. Submit a contact-form test for each of the four locales and confirm delivery to `49digitals@gmail.com`.
7. After the site is public, verify the domain in Google Search Console and submit `/sitemap.xml`.

## Quality checks

```bash
npm run typecheck
npm run lint
npm run build
```

**Preparation check:** TypeScript/TSX syntax, local import paths, locale dictionaries, CSS structure and the contact-route logic were checked. A full Next.js production build could not be run in the preparation environment because the npm registry DNS request failed (`EAI_AGAIN registry.npmjs.org`). Run all three commands above on your computer before deployment.

The contact route uses a small in-memory rate limiter as a basic anti-abuse measure. Serverless instances may not share that memory; for a high-volume production site, add a persistent rate-limit service and CAPTCHA/Turnstile.
