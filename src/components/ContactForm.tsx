"use client";

import { FormEvent, useState } from "react";
import { CONTACT } from "@/data/site";

const INTERESTS = [
  "Palm DOC Shell Fines",
  "Palm Kernel Shell (PKS)",
  "Palm Kernel De-Oiled Cake (Palm DOC)",
  "General sourcing / logistics enquiry",
];

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [contactError, setContactError] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const email = (data.get("email") as string)?.trim();
    const phone = (data.get("phone") as string)?.trim();
    if (!email && !phone) {
      setContactError(true);
      return;
    }
    setContactError(false);
    setStatus("sending");

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${CONTACT.email}`, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      if (!response.ok) throw new Error("Request failed");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[22px] bg-surface p-6 shadow-[0_12px_40px_rgba(35,62,46,0.08)] sm:p-9"
    >
      <h3 className="font-display text-2xl font-semibold text-brand-700">Send us an enquiry</h3>

      <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />
      <input type="hidden" name="_subject" value="New enquiry from La Vitae website" />
      <input type="hidden" name="_captcha" value="false" />

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Field label="Your name *" htmlFor="name">
          <input id="name" name="name" placeholder="Full name" required />
        </Field>
        <Field label="Company" htmlFor="company">
          <input id="company" name="company" placeholder="Company name" />
        </Field>
        <Field label="Business email" htmlFor="email">
          <input id="email" name="email" type="email" placeholder="name@company.com" />
        </Field>
        <Field label="Phone number" htmlFor="phone">
          <input id="phone" name="phone" type="tel" placeholder="+91" />
        </Field>
        <Field label="Product / area of interest" htmlFor="interest" full>
          <select id="interest" name="interest" defaultValue="">
            <option value="" disabled>
              Select a product or service
            </option>
            {INTERESTS.map((interest) => (
              <option key={interest}>{interest}</option>
            ))}
          </select>
        </Field>
        <Field label="Tell us about your requirement" htmlFor="message" full>
          <textarea
            id="message"
            name="message"
            placeholder="Share your required quantity, specifications, delivery location and any other details..."
          />
        </Field>
      </div>

      {contactError && (
        <p className="mt-3 text-[12px] font-semibold text-red-600">
          Please provide at least your email or phone number.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-700 px-6 py-3.5 text-sm font-bold text-cream transition-colors hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status === "sending" ? "Sending..." : "Send Enquiry"} <span aria-hidden>↗</span>
      </button>

      {status === "sent" && (
        <p className="mt-4 text-[12px] font-semibold text-brand-600">
          Thank you — your enquiry has been sent to {CONTACT.email}.
        </p>
      )}
      {status === "error" && (
        <p className="mt-4 text-[12px] font-semibold text-red-600">
          Something went wrong. Please email us directly at {CONTACT.email}.
        </p>
      )}
      {status !== "sent" && status !== "error" && (
        <p className="mt-4 text-[11px] leading-relaxed text-muted">
          Submitting this form sends your enquiry directly to {CONTACT.email}.
        </p>
      )}
    </form>
  );
}

function Field({
  label,
  htmlFor,
  full = false,
  children,
}: {
  label: string;
  htmlFor: string;
  full?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={`grid gap-1.5 ${full ? "sm:col-span-2" : ""}`}>
      <label htmlFor={htmlFor} className="text-[11px] font-bold text-brand-600/80">
        {label}
      </label>
      <div
        className="[&_input]:w-full [&_input]:rounded-[10px] [&_input]:border [&_input]:border-line [&_input]:bg-background [&_input]:px-3.5 [&_input]:py-3 [&_input]:text-sm [&_input]:text-ink [&_input]:outline-none [&_input]:focus:border-brand-400
        [&_select]:w-full [&_select]:rounded-[10px] [&_select]:border [&_select]:border-line [&_select]:bg-background [&_select]:px-3.5 [&_select]:py-3 [&_select]:text-sm [&_select]:text-ink [&_select]:outline-none [&_select]:focus:border-brand-400
        [&_textarea]:w-full [&_textarea]:min-h-[110px] [&_textarea]:resize-y [&_textarea]:rounded-[10px] [&_textarea]:border [&_textarea]:border-line [&_textarea]:bg-background [&_textarea]:px-3.5 [&_textarea]:py-3 [&_textarea]:text-sm [&_textarea]:text-ink [&_textarea]:outline-none [&_textarea]:focus:border-brand-400"
      >
        {children}
      </div>
    </div>
  );
}
