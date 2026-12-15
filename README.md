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
- Server-side contact delivery through Gmail SMTP or Resend, honeypot, validation, same-origin check and best-effort per-instance rate limiting.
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

Once you connect an email provider, the form delivers website enquiries to **49digitals@gmail.com**. It deliberately does not show a success message unless the provider confirms that it accepted the message.

### Option A — Gmail SMTP (recommended)

1. Sign in to `49digitals@gmail.com`.
2. Enable Google 2-Step Verification.
3. Open <https://myaccount.google.com/apppasswords> and create an App Password for the website.
4. In `.env.local`, set:

```env
GMAIL_USER=49digitals@gmail.com
GMAIL_APP_PASSWORD=your_google_app_password
CONTACT_TO_EMAIL=49digitals@gmail.com
```

5. Restart the local development server and submit a test enquiry using an email address you can access. Confirm that the message arrives in the studio inbox and that Reply goes to the sender.

When deploying, add these same values in the hosting provider's Environment Variables settings (Production, and Preview only if needed). **Do not send the App Password in chat, put it in a public file, or commit `.env.local` to GitHub.**

### Option B — Resend

1. Create a Resend account and verify a domain you own.
2. Create an API key.
3. Set:

```env
RESEND_API_KEY=re_your_key
CONTACT_FROM_EMAIL=49 Digital <website@your-verified-domain.com>
CONTACT_TO_EMAIL=49digitals@gmail.com
```

Gmail SMTP takes priority when both providers are configured. Resend is used if Gmail SMTP is not configured.

### Important

The email form cannot send until one provider is configured. Without credentials it returns a clear setup message and a direct email link; it does not pretend that delivery succeeded. Provider acceptance is not the same as guaranteed inbox placement, so verify a real test message before launch.

## Before deployment

1. Set `NEXT_PUBLIC_SITE_URL` to the exact domain you will deploy on. If you use a Vercel subdomain initially, use that URL until a custom domain is connected.
2. Add the Gmail SMTP or Resend secrets in the host dashboard.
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
