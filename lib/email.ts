import "server-only";
import nodemailer, { type Transporter } from "nodemailer";
import { profile } from "@/lib/profile";
import type { ContactInput } from "@/lib/validators";

/*
  Sends the notification email through SMTP with Nodemailer (Gmail by default).
  - SMTP_USER: the Gmail address that sends the email.
  - SMTP_PASS: a Gmail App Password for that account (16 characters, not your
    normal password). Needs 2-Step Verification: Google Account → Security →
    App passwords.
  - SMTP_HOST / SMTP_PORT (optional): default smtp.gmail.com:465 (SSL).
    Port 587 uses STARTTLS instead.
  - CONTACT_TO (optional): where submissions go. Defaults to profile.email.
  Gmail only sends "From" the signed-in account, so the visitor's address goes
  in Reply-To. Plain-text only, so nothing a visitor types can inject HTML.
*/

export type SendResult = { ok: true; skipped?: boolean } | { ok: false };

const oneLine = (value: string) => value.replace(/[\r\n]+/g, " ").slice(0, 120);

function compose(input: ContactInput) {
  const lines = [`Name: ${input.name}`, `Email: ${input.email}`];
  if (input.kind === "brief") {
    lines.push(
      `Project type: ${input.projectType}`,
      `Budget: ${input.budget || "Not given"}`,
      `Timeline: ${input.timeline || "Not given"}`,
      `Current website: ${input.website || "Not given"}`,
    );
  }
  lines.push("", input.kind === "brief" ? "Their idea:" : "Message:", input.message);
  const subject =
    input.kind === "brief"
      ? `New project brief from ${oneLine(input.name)}: ${input.projectType}`
      : `New message from ${oneLine(input.name)}`;
  return { subject, text: `${lines.join("\n")}\n\nSent from the contact form on your portfolio.` };
}

let transport: Transporter | null = null;

function getTransport(user: string, pass: string) {
  if (!transport) {
    const port = Number(process.env.SMTP_PORT) || 465;
    transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port,
      secure: port === 465,
      // Google shows app passwords in groups of four ("abcd efgh ..."): spaces are not part of it.
      auth: { user, pass: pass.replace(/\s+/g, "") },
    });
  }
  return transport;
}

export async function sendContactEmail(input: ContactInput): Promise<SendResult> {
  const { subject, text } = compose(input);
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();

  if (!user || !pass) {
    if (process.env.NODE_ENV !== "production") {
      // Development without SMTP settings: log instead of failing, so the form can be tested.
      console.info(`
[contact form] SMTP_USER / SMTP_PASS are not set, so no email was sent.
${subject}
${text}
`);
      return { ok: true, skipped: true };
    }
    console.error("[contact form] SMTP_USER / SMTP_PASS are missing in production.");
    return { ok: false };
  }

  try {
    await getTransport(user, pass).sendMail({
      from: { name: "Portfolio contact form", address: user },
      to: process.env.CONTACT_TO?.trim() || profile.email,
      replyTo: { name: oneLine(input.name), address: input.email },
      subject,
      text,
    });
    return { ok: true };
  } catch (err) {
    // Wrong app password → "Invalid login: 535-5.7.8 Username and Password not accepted".
    console.error("[contact form] SMTP send failed:", err instanceof Error ? err.message : err);
    return { ok: false };
  }
}
