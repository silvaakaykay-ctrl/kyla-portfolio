import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const RECIPIENT_GMAIL =
  process.env.NEXT_PUBLIC_CONTACT_RECIPIENT?.trim() || "silvaakaykay@gmail.com";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isRealValue(val: string | undefined): val is string {
  if (!val) return false;
  const trimmed = val.trim();
  return Boolean(trimmed) && !trimmed.startsWith("your_") && !trimmed.includes("YOUR_");
}

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => null)) as {
      fullName?: string;
      email?: string;
      inquiryType?: string;
      subject?: string;
      message?: string;
    } | null;

    if (!body) {
      return NextResponse.json(
        { ok: false, message: "Invalid inquiry request payload." },
        { status: 400 }
      );
    }

    const fullName = (body.fullName || "").trim();
    const email = (body.email || "").trim();
    const inquiryType = (body.inquiryType || "General Inquiry").trim();
    const subjectDetail = (body.subject || "").trim();
    const message = (body.message || "").trim();

    if (fullName.length < 2) {
      return NextResponse.json(
        { ok: false, message: "Please enter your full name." },
        { status: 400 }
      );
    }
    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { ok: false, message: "Please enter a valid email address." },
        { status: 400 }
      );
    }
    if (message.length < 10) {
      return NextResponse.json(
        { ok: false, message: "Please include at least 10 characters in your message." },
        { status: 400 }
      );
    }

    const resolvedSubject = subjectDetail
      ? `${inquiryType} — ${subjectDetail}`
      : inquiryType;

    const submittedAt = new Date().toLocaleString("en-PH", {
      timeZone: "Asia/Manila",
      dateStyle: "medium",
      timeStyle: "short",
    });

    // Option A: Direct Gmail SMTP via Nodemailer (requires GMAIL_APP_PASSWORD in .env.local)
    const gmailAppPassword = process.env.GMAIL_APP_PASSWORD;
    const gmailUser = process.env.GMAIL_USER?.trim() || RECIPIENT_GMAIL;

    if (isRealValue(gmailAppPassword)) {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: gmailUser,
          pass: gmailAppPassword.replace(/\s+/g, ""),
        },
      });

      await transporter.sendMail({
        from: `"Portfolio Inquiry" <${gmailUser}>`,
        to: RECIPIENT_GMAIL,
        replyTo: `"${fullName}" <${email}>`,
        subject: `[Portfolio Inquiry] ${resolvedSubject} — ${fullName}`,
        text: [
          `New Portfolio Inquiry`,
          `---------------------`,
          `From: ${fullName} <${email}>`,
          `Inquiry Type: ${inquiryType}`,
          `Subject: ${resolvedSubject}`,
          `Submitted: ${submittedAt} (UTC+8)`,
          ``,
          `Message:`,
          message,
        ].join("\n"),
        html: `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; background: #09090b; color: #fafafa; border: 1px solid #27272a; border-radius: 14px; overflow: hidden;">
            <div style="padding: 20px 24px; border-bottom: 1px solid #27272a; background: #111114;">
              <div style="font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #34d399; font-family: monospace;">Portfolio Direct Inquiry</div>
              <h2 style="margin: 6px 0 0; font-size: 20px; font-weight: 500; color: #fafafa;">${escapeHtml(resolvedSubject)}</h2>
            </div>
            <div style="padding: 24px; line-height: 1.6; color: #d4d4d8;">
              <p style="margin: 0 0 12px;"><strong style="color: #fafafa;">From:</strong> ${escapeHtml(fullName)} (<a href="mailto:${escapeHtml(email)}" style="color: #67e8f9;">${escapeHtml(email)}</a>)</p>
              <p style="margin: 0 0 12px;"><strong style="color: #fafafa;">Inquiry Type:</strong> ${escapeHtml(inquiryType)}</p>
              <p style="margin: 0 0 18px;"><strong style="color: #fafafa;">Submitted:</strong> ${escapeHtml(submittedAt)} (UTC+8)</p>
              <div style="padding: 16px; background: #111114; border: 1px solid #27272a; border-radius: 10px; white-space: pre-wrap; color: #fafafa;">${escapeHtml(message)}</div>
              <p style="margin: 18px 0 0; font-size: 12px; color: #71717a;">Hit Reply in Gmail to respond directly to ${escapeHtml(email)}.</p>
            </div>
          </div>
        `,
      });

      return NextResponse.json({
        ok: true,
        provider: "gmail-smtp",
        message: "Your inquiry has been sent successfully! I'll get back to you soon.",
      });
    }

    // Option B: Web3Forms API (requires WEB3FORMS_ACCESS_KEY in .env.local)
    const web3FormsKey =
      process.env.WEB3FORMS_ACCESS_KEY || process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

    if (isRealValue(web3FormsKey)) {
      const w3Res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: web3FormsKey.trim(),
          name: fullName,
          email,
          replyto: email,
          subject: `[Portfolio Inquiry] ${resolvedSubject} — ${fullName}`,
          inquiry_type: inquiryType,
          message,
        }),
      });

      const w3Data = (await w3Res.json().catch(() => null)) as
        | { success?: boolean; message?: string }
        | null;

      if (w3Res.ok && w3Data?.success) {
        return NextResponse.json({
          ok: true,
          provider: "web3forms",
          message: "Your inquiry has been sent successfully! I'll get back to you soon.",
        });
      }

      return NextResponse.json(
        {
          ok: false,
          message:
            w3Data?.message ||
            "Web3Forms could not deliver the message. Please try again.",
        },
        { status: 502 }
      );
    }

    // No server mail provider configured yet
    return NextResponse.json(
      {
        ok: false,
        code: "NOT_CONFIGURED",
        message:
          "Email delivery needs one provider key in .env.local (either your EmailJS IDs, a Gmail App Password for silvaakaykay@gmail.com, or a free Web3Forms access key). You can also send immediately using Gmail Web below.",
      },
      { status: 503 }
    );
  } catch (err) {
    const detail = err instanceof Error ? err.message : "Unexpected server error.";
    return NextResponse.json(
      {
        ok: false,
        message: `Unable to send inquiry right now (${detail}). Please try again or send via Gmail Web below.`,
      },
      { status: 500 }
    );
  }
}
