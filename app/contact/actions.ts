"use server";

import { headers } from "next/headers";
import { profile } from "@/lib/profile";
import { rateLimit } from "@/lib/rate-limit";
import { sendContactEmail } from "@/lib/email";
import { contactSchema, type ContactState, type FieldErrors } from "@/lib/validators";

const FIELDS = ["kind", "name", "email", "message", "projectType", "budget", "timeline", "website"] as const;

/**
 * Server action behind both contact forms (message and project brief).
 * Works with and without JavaScript: the form posts here either way.
 */
export async function submitContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const values: Record<string, string> = {};
  for (const field of FIELDS) {
    const value = formData.get(field);
    if (typeof value === "string") values[field] = value;
  }

  // Honeypot: real visitors never see this field. Bots that fill it get a
  // normal-looking success so they don't learn to avoid it.
  if (String(formData.get("company_url") ?? "").trim() !== "") {
    return { status: "success", message: "Thanks, your message is on its way.", fieldErrors: {}, values: {} };
  }

  const parsed = contactSchema.safeParse(values);
  if (!parsed.success) {
    const fieldErrors: FieldErrors = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof FieldErrors;
      if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return { status: "error", message: "Check the highlighted fields and try again.", fieldErrors, values };
  }

  const h = await headers();
  const ip = (h.get("x-forwarded-for")?.split(",")[0] || h.get("x-real-ip") || "unknown").trim();
  const limit = rateLimit(ip);
  if (!limit.ok) {
    return {
      status: "error",
      message: `You've sent several messages in a short time. Try again in ${limit.retryInMinutes} minutes, or email ${profile.email}.`,
      fieldErrors: {},
      values,
    };
  }

  const result = await sendContactEmail(parsed.data);
  if (!result.ok) {
    return {
      status: "error",
      message: `Your message couldn't be sent. Nothing is lost: try again, or email ${profile.email} directly.`,
      fieldErrors: {},
      values,
    };
  }

  const firstName = parsed.data.name.split(/\s+/)[0];
  return {
    status: "success",
    message:
      parsed.data.kind === "brief"
        ? `Thanks, ${firstName}. Your idea is with me and I'll reply to ${parsed.data.email}.`
        : `Thanks, ${firstName}. Your message is sent and I'll reply to ${parsed.data.email}.`,
    fieldErrors: {},
    values: {},
  };
}
