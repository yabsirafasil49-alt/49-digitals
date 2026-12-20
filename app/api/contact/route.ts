import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const DEFAULT_TO = "49digitals@gmail.com";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_BODY_BYTES = 16_000;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const requestLog = new Map<string, { count: number; resetAt: number }>();

// Senders that are never acceptable: free-mail domains cannot be DKIM-signed by
// Resend, and resend.dev is the test sender.
const BLOCKED_FROM_DOMAINS = new Set(["gmail.com", "googlemail.com", "resend.dev"]);

type Fields = { name: string; email: string; company: string; budget: string; project: string; message: string };

function clean(value: unknown, max = 2000): string {
  return typeof value === "string" ? value.replace(/\u0000/g, "").trim().slice(0, max) : "";
}

/** Env vars pasted into dashboards often carry stray whitespace or quotes. */
function env(name: string): string {
  return (process.env[name] ?? "").trim().replace(/^["']|["']$/g, "").trim();
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function plainText(fields: Fields) {
  return [
    "New enquiry from 49 Digital website",
    "",
    `Name: ${fields.name}`,
    `Email: ${fields.email}`,
    `Business: ${fields.company || "Not provided"}`,
    `Project: ${fields.project || "Not specified"}`,
    `Budget: ${fields.budget || "Not specified"}`,
    "",
    "Project details:",
    fields.message,
  ].join("\n");
}

/** Extracts the bare address from `Name <addr@domain>` or `addr@domain`. */
function bareAddress(from: string): string {
  const match = from.match(/<([^<>]+)>\s*$/);
  return (match ? match[1] : from).trim().toLowerCase();
}

type Mail = { to: string; replyTo: string; subject: string; text: string; html: string };
type Provider = { name: string; send: (mail: Mail) => Promise<void> };

async function sendWithResend(apiKey: string, from: string, mail: Mail) {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [mail.to],
      reply_to: mail.replyTo,
      subject: mail.subject,
      text: mail.text,
      html: mail.html,
    }),
    signal: AbortSignal.timeout(20_000),
  });
  if (!response.ok) {
    // 401 = bad key, 403 = domain not verified / sender not allowed, 422 = bad payload, 429 = quota.
    throw new Error(`Resend ${response.status}: ${(await response.text()).slice(0, 500)}`);
  }
  const result = (await response.json().catch(() => null)) as { id?: string } | null;
  if (!result?.id) throw new Error("Resend returned 2xx without an email id");
}

async function sendWithGmail(user: string, pass: string, mail: Mail) {
  const nodemailer = await import("nodemailer");
  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user, pass },
    connectionTimeout: 12_000,
    greetingTimeout: 12_000,
    socketTimeout: 20_000,
  });
  const info = await transporter.sendMail({
    from: `"49 Digital Website" <${user}>`,
    to: mail.to,
    replyTo: mail.replyTo,
    subject: mail.subject,
    text: mail.text,
    html: mail.html,
  });
  if (!info.accepted?.length) throw new Error("Gmail SMTP accepted no recipients");
}

/**
 * Providers in priority order:
 *  1. Resend, only when RESEND_API_KEY and a verified custom-domain CONTACT_FROM_EMAIL are set.
 *  2. Gmail SMTP, when GMAIL_USER and GMAIL_APP_PASSWORD (a Google App Password) are set.
 * Misconfiguration is reported in `problems` (server logs only).
 */
function buildProviders(): { providers: Provider[]; problems: string[]; to: string } {
  const providers: Provider[] = [];
  const problems: string[] = [];
  const to = env("CONTACT_TO_EMAIL") || DEFAULT_TO;
  if (!EMAIL_RE.test(to)) problems.push(`CONTACT_TO_EMAIL is not a valid address: ${to}`);

  const resendKey = env("RESEND_API_KEY");
  const from = env("CONTACT_FROM_EMAIL");
  if (resendKey) {
    const address = bareAddress(from);
    const domain = address.split("@")[1] ?? "";
    if (!from) problems.push("RESEND_API_KEY is set but CONTACT_FROM_EMAIL is not");
    else if (!EMAIL_RE.test(address)) problems.push(`CONTACT_FROM_EMAIL is not a valid address: ${from}`);
    else if (BLOCKED_FROM_DOMAINS.has(domain)) problems.push(`CONTACT_FROM_EMAIL uses a domain Resend cannot send from (${domain}); use your verified custom domain`);
    else providers.push({ name: "resend", send: (mail) => sendWithResend(resendKey, from, mail) });
  }

  const gmailUser = env("GMAIL_USER");
  const gmailPass = env("GMAIL_APP_PASSWORD").replace(/\s/g, "");
  if (gmailUser && gmailPass) {
    providers.push({ name: "gmail", send: (mail) => sendWithGmail(gmailUser, gmailPass, mail) });
  } else if (gmailUser || gmailPass) {
    problems.push("Gmail SMTP needs both GMAIL_USER and GMAIL_APP_PASSWORD");
  }

  if (!providers.length && !problems.length) problems.push("No mail provider configured (set RESEND_API_KEY or GMAIL_USER + GMAIL_APP_PASSWORD) in this deployment environment");
  return { providers, problems, to };
}

function allowedHosts(request: Request): Set<string> {
  const hosts = new Set<string>();
  const add = (value: string | null | undefined) => {
    if (!value) return;
    try {
      hosts.add(new URL(value.includes("://") ? value : `https://${value}`).host.toLowerCase());
    } catch {
      /* ignore malformed values */
    }
  };
  add(request.headers.get("x-forwarded-host"));
  add(request.headers.get("host"));
  add(process.env.NEXT_PUBLIC_SITE_URL);
  add(process.env.VERCEL_URL);
  add(process.env.VERCEL_PROJECT_PRODUCTION_URL);
  // Accept the www / apex twin of every allowed host.
  for (const host of [...hosts]) hosts.add(host.startsWith("www.") ? host.slice(4) : `www.${host}`);
  return hosts;
}

function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true; // non-browser or same-origin GET-style navigations
  try {
    return allowedHosts(request).has(new URL(origin).host.toLowerCase());
  } catch {
    return false;
  }
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const current = requestLog.get(ip);
  if (!current || current.resetAt <= now) {
    // Keep the process-local map bounded on long-lived instances.
    if (requestLog.size > 1_000) {
      for (const [key, value] of requestLog) {
        if (value.resetAt <= now) requestLog.delete(key);
      }
    }
    requestLog.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  current.count += 1;
  return current.count > MAX_REQUESTS;
}

export async function POST(request: Request) {
  try {
    const contentLength = Number(request.headers.get("content-length") || 0);
    if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
      return NextResponse.json({ error: "Your message is too large. Please shorten it and try again." }, { status: 413 });
    }
    if (!isSameOrigin(request)) {
      console.error("Contact rejected: origin mismatch", request.headers.get("origin"), request.headers.get("host"));
      return NextResponse.json({ error: "This request could not be verified. Please refresh the page and try again." }, { status: 403 });
    }

    const rawBody = await request.text();
    if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_BYTES) {
      return NextResponse.json({ error: "Your message is too large. Please shorten it and try again." }, { status: 413 });
    }

    let parsed: unknown;
    try {
      parsed = JSON.parse(rawBody);
    } catch {
      return NextResponse.json({ error: "Please submit a valid enquiry form." }, { status: 400 });
    }
    const body = parsed && typeof parsed === "object" && !Array.isArray(parsed)
      ? parsed as Record<string, unknown>
      : {};

    // A filled honeypot is treated as a bot submission without exposing the filter.
    if (clean(body.website, 200)) return NextResponse.json({ ok: true });

    const name = clean(body.name, 120);
    const email = clean(body.email, 200);
    const company = clean(body.company, 160);
    const budget = clean(body.budget, 80);
    const project = clean(body.project, 120);
    const message = clean(body.message, 4000);

    if (name.length < 2 || !EMAIL_RE.test(email) || message.length < 10) {
      return NextResponse.json({ error: "Please check your name, email address and project message." }, { status: 400 });
    }
    if (/[\r\n]/.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    // Rate limit only well-formed submissions so typos don't burn the visitor's quota.
    const forwardedFor = request.headers.get("x-forwarded-for") || request.headers.get("x-real-ip") || "unknown";
    const ip = forwardedFor.split(",")[0].trim().slice(0, 64);
    if (isRateLimited(ip)) {
      return NextResponse.json({ error: "Too many enquiries from this connection. Please try again in a few minutes." }, { status: 429 });
    }

    const { providers, problems, to } = buildProviders();
    for (const problem of problems) console.error("Contact misconfigured:", problem);
    if (!providers.length || !EMAIL_RE.test(to)) {
      return NextResponse.json({ error: "The enquiry form is temporarily unavailable. Please email 49digitals@gmail.com directly." }, { status: 503 });
    }

    const safeName = name.replace(/[\r\n]+/g, " ").slice(0, 120);
    const fields: Fields = { name, email, company, budget, project, message };
    const text = plainText(fields);
    const html = `
      <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;color:#111;line-height:1.65">
        <div style="background:#080808;color:#fff;padding:24px 28px">
          <p style="margin:0 0 8px;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#aaa">49 Digital · Website enquiry</p>
          <h1 style="margin:0;font-size:24px;font-weight:500">New project enquiry</h1>
        </div>
        <div style="padding:26px 28px;border:1px solid #e5e5e5">
          <p><strong>Name</strong><br>${escapeHtml(name)}</p>
          <p><strong>Email</strong><br><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
          <p><strong>Business</strong><br>${escapeHtml(company || "Not provided")}</p>
          <p><strong>Project</strong><br>${escapeHtml(project || "Not specified")}</p>
          <p><strong>Budget</strong><br>${escapeHtml(budget || "Not specified")}</p>
          <hr style="border:0;border-top:1px solid #e5e5e5;margin:24px 0">
          <p style="white-space:pre-wrap;margin:0"><strong>Project details</strong><br>${escapeHtml(message)}</p>
        </div>
        <p style="font-size:11px;color:#777;padding:0 28px">Reply directly to this email to contact the enquirer.</p>
      </div>`;

    const mail: Mail = { to, replyTo: email, subject: `New 49 Digital enquiry — ${safeName}`, text, html };
    for (const provider of providers) {
      try {
        await provider.send(mail);
        return NextResponse.json({ ok: true });
      } catch (error) {
        console.error(`Contact provider "${provider.name}" failed:`, error instanceof Error ? error.message : "Unknown error");
      }
    }
    return NextResponse.json({ error: "We could not deliver your enquiry right now. Please email us directly." }, { status: 502 });
  } catch (error) {
    console.error("Contact delivery error:", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json({ error: "We could not send your message. Please email 49digitals@gmail.com directly." }, { status: 502 });
  }
}
