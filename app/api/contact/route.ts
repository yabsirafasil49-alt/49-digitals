import { NextResponse } from "next/server";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_BODY_BYTES = 16_000;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const requestLog = new Map<string, { count: number; resetAt: number }>();

function clean(value: unknown, max = 2000): string {
  return typeof value === "string" ? value.replace(/\u0000/g, "").trim().slice(0, max) : "";
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function plainText(fields: { name: string; email: string; company: string; budget: string; project: string; message: string }) {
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

function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  const forwardedHost = request.headers.get("x-forwarded-host");
  const requestHost = forwardedHost || request.headers.get("host");
  if (!requestHost) return false;
  try {
    return new URL(origin).host.toLowerCase() === requestHost.toLowerCase();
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
      return NextResponse.json({ error: "This request could not be verified. Please refresh the page and try again." }, { status: 403 });
    }

    const forwardedFor = request.headers.get("x-forwarded-for") || request.headers.get("x-real-ip") || "unknown";
    const ip = forwardedFor.split(",")[0].trim().slice(0, 64);
    if (isRateLimited(ip)) {
      return NextResponse.json({ error: "Too many enquiries from this connection. Please try again in a few minutes." }, { status: 429 });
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
    if (/[\r\n]/.test(email) || email.length > 200) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    const to = process.env.CONTACT_TO_EMAIL || "49digitals@gmail.com";
    const safeName = name.replace(/[\r\n]+/g, " ").slice(0, 120);
    const fields = { name, email, company, budget, project, message };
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

    // 1. Prefer Resend (most reliable on Vercel serverless).
    if (process.env.RESEND_API_KEY) {
      const from = process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev";
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: [to],
          reply_to: email,
          subject: `New 49 Digital enquiry — ${safeName}`,
          text,
          html,
        }),
        signal: AbortSignal.timeout(20_000),
      });
      if (!response.ok) {
        const detail = await response.text();
        console.error("Resend delivery failed:", response.status, detail.slice(0, 500));
        return NextResponse.json({ error: "We could not deliver your enquiry right now. Please email us directly." }, { status: 502 });
      }
      return NextResponse.json({ ok: true, provider: "resend" });
    }

    // 2. Fallback to Gmail SMTP if Resend is not configured.
    if (process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD) {
      const nodemailer = await import("nodemailer");
      const transporter = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 465,
        secure: true,
        auth: {
          user: process.env.GMAIL_USER,
          pass: process.env.GMAIL_APP_PASSWORD.replace(/\s/g, ""),
        },
        connectionTimeout: 12_000,
        greetingTimeout: 12_000,
        socketTimeout: 20_000,
      });
      await transporter.sendMail({
        from: `"49 Digital Website" <${process.env.GMAIL_USER}>`,
        to,
        replyTo: email,
        subject: `New 49 Digital enquiry — ${safeName}`,
        text,
        html,
      });
      return NextResponse.json({ ok: true, provider: "gmail" });
    }

    return NextResponse.json(
      { error: "The enquiry form is not connected yet. Please email 49digitals@gmail.com directly." },
      { status: 503 },
    );
  } catch (error) {
    console.error("Contact delivery error:", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json({ error: "We could not send your message. Please email 49digitals@gmail.com directly." }, { status: 502 });
  }
}
