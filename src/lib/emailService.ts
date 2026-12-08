import emailjs from "@emailjs/browser";

export const RECIPIENT_GMAIL =
  process.env.NEXT_PUBLIC_CONTACT_RECIPIENT?.trim() || "silvaakaykay@gmail.com";

export interface InquiryPayload {
  fullName: string;
  email: string;
  inquiryType: string;
  subject: string;
  message: string;
}

export interface InquiryValidationErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateInquiry(payload: InquiryPayload): InquiryValidationErrors {
  const errors: InquiryValidationErrors = {};

  const trimmedName = payload.fullName.trim();
  const trimmedEmail = payload.email.trim();
  const trimmedSubject = payload.subject.trim();
  const trimmedMessage = payload.message.trim();

  if (!trimmedName) {
    errors.fullName = "Please enter your full name.";
  } else if (trimmedName.length < 2) {
    errors.fullName = "Full name must be at least 2 characters.";
  }

  if (!trimmedEmail) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = "Please enter a valid email address (e.g., name@domain.com).";
  }

  if (!trimmedSubject && !payload.inquiryType.trim()) {
    errors.subject = "Please provide a subject or select an inquiry type.";
  }

  if (!trimmedMessage) {
    errors.message = "Please enter your message.";
  } else if (trimmedMessage.length < 10) {
    errors.message = "Please include at least 10 characters so I have enough context.";
  }

  return errors;
}

function getEmailJsConfig() {
  const serviceId = (process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "").trim();
  const templateId = (process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "").trim();
  const publicKey = (process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "").trim();

  const isPlaceholder = (val: string) =>
    !val || val.startsWith("your_") || val.includes("YOUR_");

  const isConfigured =
    !isPlaceholder(serviceId) &&
    !isPlaceholder(templateId) &&
    !isPlaceholder(publicKey);

  return { serviceId, templateId, publicKey, isConfigured };
}

export function isEmailJsConfigured(): boolean {
  return getEmailJsConfig().isConfigured;
}

export interface SendInquiryResult {
  ok: boolean;
  message: string;
  provider?: "emailjs" | "gmail-smtp" | "web3forms";
  code?: "NOT_CONFIGURED" | "SEND_FAILED";
}

export async function sendPortfolioInquiry(
  payload: InquiryPayload
): Promise<SendInquiryResult> {
  const trimmedName = payload.fullName.trim();
  const trimmedEmail = payload.email.trim();
  const resolvedSubject = payload.subject.trim()
    ? `${payload.inquiryType} — ${payload.subject.trim()}`
    : payload.inquiryType;
  const trimmedMessage = payload.message.trim();
  const submittedAt = new Date().toLocaleString("en-PH", {
    timeZone: "Asia/Manila",
    dateStyle: "medium",
    timeStyle: "short",
  });

  const { serviceId, templateId, publicKey, isConfigured } = getEmailJsConfig();

  // 1. Primary path: EmailJS when credentials are configured in .env.local
  if (isConfigured) {
    const templateParams = {
      to_email: RECIPIENT_GMAIL,
      to_name: "Kyla Lagumbay",
      from_name: trimmedName,
      name: trimmedName,
      from_email: trimmedEmail,
      email: trimmedEmail,
      reply_to: trimmedEmail,
      inquiry_type: payload.inquiryType,
      subject: resolvedSubject,
      title: resolvedSubject,
      message: trimmedMessage,
      submitted_at: submittedAt,
    };

    try {
      const response = await emailjs.send(serviceId, templateId, templateParams, {
        publicKey,
      });

      if (response.status >= 200 && response.status < 300) {
        return {
          ok: true,
          provider: "emailjs",
          message:
            "Your inquiry has been sent successfully! I'll get back to you soon.",
        };
      }

      return {
        ok: false,
        provider: "emailjs",
        code: "SEND_FAILED",
        message: `EmailJS responded with status ${response.status}. Please try again or send via Gmail Web below.`,
      };
    } catch (err) {
      const detail =
        err && typeof err === "object" && "text" in err && typeof err.text === "string"
          ? err.text
          : err instanceof Error
            ? err.message
            : "EmailJS request error.";

      return {
        ok: false,
        provider: "emailjs",
        code: "SEND_FAILED",
        message: `Unable to send via EmailJS (${detail}). Please try again or send via Gmail Web below.`,
      };
    }
  }

  // 2. Direct Web3Forms delivery when access key is configured in .env.local
  const web3FormsKey = (process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "").trim();
  const hasWeb3FormsKey =
    Boolean(web3FormsKey) &&
    !web3FormsKey.startsWith("your_") &&
    !web3FormsKey.includes("YOUR_");

  if (hasWeb3FormsKey) {
    try {
      const w3Res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: web3FormsKey,
          name: trimmedName,
          from_name: `${trimmedName} (Portfolio Inquiry)`,
          email: trimmedEmail,
          replyto: trimmedEmail,
          subject: `[Portfolio Inquiry] ${resolvedSubject} — ${trimmedName}`,
          inquiry_type: payload.inquiryType,
          submitted_at: submittedAt,
          message: trimmedMessage,
        }),
      });

      const w3Data = (await w3Res.json().catch(() => null)) as
        | { success?: boolean; message?: string }
        | null;

      if (w3Res.ok && w3Data?.success) {
        return {
          ok: true,
          provider: "web3forms",
          message:
            "Your inquiry has been sent successfully! I'll get back to you soon.",
        };
      }

      return {
        ok: false,
        provider: "web3forms",
        code: "SEND_FAILED",
        message:
          w3Data?.message ||
          `Unable to send inquiry right now (status ${w3Res.status}). Please try again.`,
      };
    } catch (err) {
      const detail = err instanceof Error ? err.message : "Network error.";
      return {
        ok: false,
        provider: "web3forms",
        code: "SEND_FAILED",
        message: `Unable to reach the mail service (${detail}). Please try again.`,
      };
    }
  }

  // 3. Server-side Next.js API Route fallback (Gmail SMTP or server Web3Forms)
  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        fullName: trimmedName,
        email: trimmedEmail,
        inquiryType: payload.inquiryType,
        subject: payload.subject.trim(),
        message: trimmedMessage,
      }),
    });

    const data = (await response.json().catch(() => null)) as SendInquiryResult | null;

    if (response.ok && data?.ok) {
      return {
        ok: true,
        provider: data.provider,
        message:
          data.message ||
          "Your inquiry has been sent successfully! I'll get back to you soon.",
      };
    }

    return {
      ok: false,
      code: data?.code || "SEND_FAILED",
      message:
        data?.message ||
        `Unable to send inquiry right now (status ${response.status}). Please send via Gmail Web below.`,
    };
  } catch (err) {
    const detail = err instanceof Error ? err.message : "Network error.";
    return {
      ok: false,
      code: "SEND_FAILED",
      message: `Unable to connect to the mail service (${detail}). You can send immediately via Gmail Web below.`,
    };
  }
}
