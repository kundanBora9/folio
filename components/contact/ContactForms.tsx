"use client";

import { useActionState, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { submitContact } from "@/app/contact/actions";
import {
  BUDGETS,
  PROJECT_TYPES,
  TIMELINES,
  initialContactState,
  type ContactState,
  type FieldErrors,
} from "@/lib/validators";

type Mode = "brief" | "message";

const fieldClass =
  "mt-2 block w-full scroll-mt-32 rounded-[var(--radius-sm)] border border-line bg-surface px-4 py-3 text-heading placeholder:text-muted/80 transition-[border-color,box-shadow,background-color] duration-300 hover:border-muted focus:border-accent focus:shadow-[0_0_0_4px_var(--accent-soft)] focus:outline-none aria-[invalid=true]:border-[var(--danger)]";

function Field({
  id,
  label,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="group">
      <label htmlFor={id} className="text-sm text-heading transition-colors duration-300 group-focus-within:text-accent">
        {label}
        {hint && <span className="ml-2 text-muted">{hint}</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="notice-in mt-2 text-sm text-[var(--danger)]">
          {error}
        </p>
      )}
    </div>
  );
}

/** Props that wire a control to its error message. */
function a11y(id: string, error?: string) {
  return {
    id,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${id}-error` : undefined,
  } as const;
}

function ContactForm({ mode, onReset }: { mode: Mode; onReset: () => void }) {
  const [state, formAction, pending] = useActionState<ContactState, FormData>(submitContact, initialContactState);
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const errors: FieldErrors = state.fieldErrors;
  const v = state.values;
  const fid = (name: string) => `${uid}-${name}`;

  // After a failed submit, move focus to the first invalid field (or the banner).
  useEffect(() => {
    if (state.status !== "error") return;
    const form = formRef.current;
    const target = form?.querySelector<HTMLElement>("[aria-invalid=true]") ?? form?.querySelector<HTMLElement>("[role=alert]");
    target?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <div role="status" className="notice-in rounded-[var(--radius-lg)] border border-line bg-surface p-8 md:p-12">
        <svg viewBox="0 0 52 52" aria-hidden="true" className="size-14 text-accent">
          <circle cx="26" cy="26" r="24" fill="none" stroke="currentColor" strokeWidth="2" className="success-ring" />
          <path d="M15 27l7.5 7.5L37 19" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="success-tick" />
        </svg>
        <h3 className="mt-6 text-2xl">{mode === "brief" ? "Idea received" : "Message sent"}</h3>
        <p className="measure mt-3 text-text">{state.message}</p>
        <button type="button" onClick={onReset} className="link-underline mt-8 text-heading">
          {mode === "brief" ? "Send another idea" : "Send another message"}
        </button>
      </div>
    );
  }

  return (
    // The key re-applies defaultValue after each server response, so typed
    // values survive a failed submit (React resets forms after an action).
    <form ref={formRef} key={JSON.stringify(v)} action={formAction} noValidate className="grid gap-6 sm:grid-cols-2">
      <input type="hidden" name="kind" value={mode} />

      {state.status === "error" && (
        <div
          role="alert"
          tabIndex={-1}
          className="notice-in shake rounded-[var(--radius-sm)] border border-[var(--danger)] bg-[color-mix(in_oklab,var(--danger)_10%,transparent)] px-4 py-3 text-sm text-heading outline-none sm:col-span-2"
        >
          {state.message}
        </div>
      )}

      <Field id={fid("name")} label="Your name" error={errors.name}>
        <input name="name" autoComplete="name" required maxLength={80} defaultValue={v.name} className={fieldClass} {...a11y(fid("name"), errors.name)} />
      </Field>
      <Field id={fid("email")} label="Email" error={errors.email}>
        <input name="email" type="email" autoComplete="email" required maxLength={160} defaultValue={v.email} className={fieldClass} {...a11y(fid("email"), errors.email)} />
      </Field>

      {mode === "brief" && (
        <>
          <Field id={fid("projectType")} label="Project type" error={errors.projectType}>
            <select name="projectType" required defaultValue={v.projectType ?? ""} className={fieldClass} {...a11y(fid("projectType"), errors.projectType)}>
              <option value="" disabled>
                Choose one
              </option>
              {PROJECT_TYPES.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </Field>
          <Field id={fid("budget")} label="Budget range" hint="optional" error={errors.budget}>
            <select name="budget" defaultValue={v.budget ?? ""} className={fieldClass} {...a11y(fid("budget"), errors.budget)}>
              <option value="">Choose one</option>
              {BUDGETS.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </Field>
          <Field id={fid("timeline")} label="Timeline" hint="optional" error={errors.timeline}>
            <select name="timeline" defaultValue={v.timeline ?? ""} className={fieldClass} {...a11y(fid("timeline"), errors.timeline)}>
              <option value="">Choose one</option>
              {TIMELINES.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </Field>
          <Field id={fid("website")} label="Current website" hint="optional" error={errors.website}>
            <input name="website" type="url" inputMode="url" placeholder="https://" maxLength={200} defaultValue={v.website} className={fieldClass} {...a11y(fid("website"), errors.website)} />
          </Field>
        </>
      )}

      <div className="sm:col-span-2">
        <Field id={fid("message")} label={mode === "brief" ? "Describe your idea" : "Message"} error={errors.message}>
          <textarea
            name="message"
            required
            rows={6}
            maxLength={4000}
            defaultValue={v.message}
            placeholder={mode === "brief" ? "Who are your customers, what should they be able to do, and who on your team manages it?" : ""}
            className={`${fieldClass} resize-y`}
            {...a11y(fid("message"), errors.message)}
          />
        </Field>
      </div>

      {/* Honeypot: hidden from people, tempting to bots. Checked in the server action. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 overflow-hidden">
        <label>
          Leave this empty
          <input name="company_url" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-5 sm:col-span-2">
        <button
          type="submit"
          disabled={pending}
          className="ui-type inline-flex h-12 items-center gap-3 rounded-full bg-accent-fill px-7 text-on-accent shadow-[0_0_26px_-10px_var(--glow)] transition-[background-color,transform,box-shadow,opacity] duration-300 hover:bg-accent-fill-hover hover:shadow-[0_0_28px_-6px_var(--glow)] active:scale-[0.97] disabled:cursor-progress disabled:opacity-70"
        >
          {pending && <span aria-hidden="true" className="size-4 animate-spin rounded-full border-2 border-current border-r-transparent" />}
          {pending ? "Sending…" : mode === "brief" ? "Send my idea" : "Send message"}
        </button>
        <p className="text-sm text-muted">Your details are only used to reply to you.</p>
      </div>
    </form>
  );
}

export function ContactForms() {
  const [mode, setMode] = useState<Mode>("brief");
  const [resets, setResets] = useState(0);
  const id = useId();

  return (
    <div>
      <div role="tablist" aria-label="Choose a form" className="inline-flex rounded-full border border-line p-1">
        {(
          [
            ["brief", "Tell me your idea"],
            ["message", "Send a message"],
          ] as const
        ).map(([value, label]) => (
          <button
            key={value}
            type="button"
            role="tab"
            id={`${id}-${value}`}
            aria-selected={mode === value}
            aria-controls={`${id}-panel`}
            onClick={() => setMode(value)}
            className="ui-type rounded-full px-5 py-2 text-text transition-colors duration-300 hover:text-heading aria-selected:bg-accent-fill aria-selected:text-on-accent"
          >
            {label}
          </button>
        ))}
      </div>

      <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-${mode}`} className="mt-10">
        {/* Separate state per form; "send another" remounts a fresh form. */}
        <ContactForm key={`${mode}-${resets}`} mode={mode} onReset={() => setResets((n) => n + 1)} />
      </div>
    </div>
  );
}
