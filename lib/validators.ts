import { z } from "zod";

/*
  Shared form schemas. The server action validates with these (the only
  validation that counts); the client uses the same field limits for hints.
*/

export const PROJECT_TYPES = ["Website", "Web app or dashboard", "Admin or staff system", "Maintenance and support", "Not sure yet"] as const;
export const BUDGETS = ["Under ₹50,000", "₹50,000 to ₹1,50,000", "₹1,50,000 to ₹3,00,000", "Above ₹3,00,000", "Prefer to discuss"] as const;
export const TIMELINES = ["As soon as possible", "Within 1 to 2 months", "In 3 months or more", "Flexible"] as const;

const text = (label: string, min: number, max: number) =>
  z
    .string({ error: `Enter your ${label}.` })
    .trim()
    // Empty gets "Enter your …"; too short gets the length hint (first issue wins).
    .min(1, `Enter your ${label}.`)
    .min(min, `Your ${label} needs at least ${min} characters.`)
    .max(max, `Keep your ${label} under ${max} characters.`);

const base = {
  name: text("name", 2, 80),
  email: z.string().trim().max(160).pipe(z.email("Enter an email address like name@example.com.")),
};

export const messageSchema = z.object({
  kind: z.literal("message"),
  ...base,
  message: text("message", 10, 4000),
});

export const briefSchema = z.object({
  kind: z.literal("brief"),
  ...base,
  projectType: z.enum(PROJECT_TYPES, { error: "Choose a project type." }),
  // Optional selects arrive as "" when left on the placeholder.
  budget: z.union([z.enum(BUDGETS), z.literal("")]).optional(),
  timeline: z.union([z.enum(TIMELINES), z.literal("")]).optional(),
  website: z
    .union([z.literal(""), z.string().trim().max(200).pipe(z.url({ protocol: /^https?$/, error: "Enter a full link starting with https://" }))])
    .optional(),
  message: text("idea", 10, 4000),
});

export const contactSchema = z.discriminatedUnion("kind", [messageSchema, briefSchema]);
export type ContactInput = z.infer<typeof contactSchema>;

export type FieldErrors = Partial<Record<"name" | "email" | "message" | "projectType" | "budget" | "timeline" | "website", string>>;

export type ContactState = {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors: FieldErrors;
  /** Echo of what was typed, so a failed submit doesn't wipe the form (works without JS too). */
  values: Record<string, string>;
};

export const initialContactState: ContactState = { status: "idle", message: "", fieldErrors: {}, values: {} };
