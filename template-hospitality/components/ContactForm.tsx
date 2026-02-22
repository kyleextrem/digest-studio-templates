"use client";

import { useState, useCallback } from "react";
import { siteConfig } from "@/config";

type FormState = {
  name: string;
  phone: string;
  email: string;
  message: string;
};

type Touched = Partial<Record<keyof FormState, boolean>>;

function validateName(value: string): string | null {
  const trimmed = value.trim();
  if (trimmed.length === 0) return "Name is required.";
  if (trimmed.length < 2) return "Please enter at least 2 characters.";
  return null;
}

function validatePhone(value: string): string | null {
  const digits = value.replace(/\D/g, "");
  if (digits.length === 0) return "Phone number is required.";
  if (digits.length < 8) return "Please enter a valid phone number.";
  return null;
}

function validateEmail(value: string): string | null {
  const trimmed = value.trim();
  if (trimmed.length === 0) return "Email is required.";
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!re.test(trimmed)) return "Please enter a valid email address.";
  return null;
}

function validateMessage(value: string): string | null {
  const trimmed = value.trim();
  if (trimmed.length === 0) return "Message is required.";
  if (trimmed.length < 10) return "Please write at least a short message.";
  return null;
}

const validators: Record<keyof FormState, (v: string) => string | null> = {
  name: validateName,
  phone: validatePhone,
  email: validateEmail,
  message: validateMessage,
};

export function ContactForm() {
  const [form, setForm] = useState<FormState>({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [touched, setTouched] = useState<Touched>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);

  const getError = useCallback(
    (field: keyof FormState): string | null => {
      if (!touched[field] && !submitAttempted) return null;
      return validators[field](form[field]);
    },
    [form, touched, submitAttempted]
  );

  const handleChange = useCallback((field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  }, []);

  const handleBlur = useCallback((field: keyof FormState) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  }, []);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      setSubmitAttempted(true);
      setTouched({ name: true, phone: true, email: true, message: true });

      const errors = (Object.keys(validators) as (keyof FormState)[]).map(
        (key) => validators[key](form[key])
      );
      if (errors.some(Boolean)) return;

      // No backend: just log and show a simple success state
      console.log("Contact form submitted:", form);
      alert("Thanks for your message! We'll be in touch soon.");
      setForm({ name: "", phone: "", email: "", message: "" });
      setTouched({});
      setSubmitAttempted(false);
    },
    [form]
  );

  const inputBase =
    "w-full rounded-lg border bg-white px-4 py-3 text-stone-800 placeholder-stone-400 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:ring-offset-1";
  const inputError = "border-red-400 focus:border-red-400 focus:ring-red-400/50";

  return (
    <section className="w-full max-w-lg mx-auto">
      <h2
        className="font-display text-2xl sm:text-3xl font-semibold mb-3 tracking-tight"
        style={{ color: "var(--color-primary)" }}
      >
        Get in touch
      </h2>
      <p className="text-stone-600 mb-8">
        Reach us at{" "}
        <a
          href={`mailto:${siteConfig.business.email}`}
          className="font-medium underline transition-colors hover:opacity-80"
          style={{ color: "var(--color-primary)" }}
        >
          {siteConfig.business.email}
        </a>{" "}
        or{" "}
        <a
          href={`tel:${siteConfig.business.phone.replace(/\s/g, "")}`}
          className="font-medium underline transition-colors hover:opacity-80"
          style={{ color: "var(--color-primary)" }}
        >
          {siteConfig.business.phone}
        </a>
        , or use the form below.
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label htmlFor="contact-name" className="mb-1 block text-sm font-medium text-stone-700">
            Name <span className="text-red-500">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            value={form.name}
            onChange={(e) => handleChange("name", e.target.value)}
            onBlur={() => handleBlur("name")}
            className={`${inputBase} ${getError("name") ? inputError : "border-stone-300"}`}
            placeholder="Your name"
            aria-invalid={!!getError("name")}
            aria-describedby={getError("name") ? "contact-name-error" : undefined}
          />
          {getError("name") && (
            <p id="contact-name-error" className="mt-1 text-sm text-red-600" role="alert">
              {getError("name")}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-phone" className="mb-1 block text-sm font-medium text-stone-700">
            Phone <span className="text-red-500">*</span>
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            onBlur={() => handleBlur("phone")}
            className={`${inputBase} ${getError("phone") ? inputError : "border-stone-300"}`}
            placeholder="04XX XXX XXX"
            aria-invalid={!!getError("phone")}
            aria-describedby={getError("phone") ? "contact-phone-error" : undefined}
          />
          {getError("phone") && (
            <p id="contact-phone-error" className="mt-1 text-sm text-red-600" role="alert">
              {getError("phone")}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className="mb-1 block text-sm font-medium text-stone-700">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            value={form.email}
            onChange={(e) => handleChange("email", e.target.value)}
            onBlur={() => handleBlur("email")}
            className={`${inputBase} ${getError("email") ? inputError : "border-stone-300"}`}
            placeholder="your@email.com"
            aria-invalid={!!getError("email")}
            aria-describedby={getError("email") ? "contact-email-error" : undefined}
          />
          {getError("email") && (
            <p id="contact-email-error" className="mt-1 text-sm text-red-600" role="alert">
              {getError("email")}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-message" className="mb-1 block text-sm font-medium text-stone-700">
            Message <span className="text-red-500">*</span>
          </label>
          <textarea
            id="contact-message"
            value={form.message}
            onChange={(e) => handleChange("message", e.target.value)}
            onBlur={() => handleBlur("message")}
            rows={4}
            className={`${inputBase} resize-y min-h-[100px] ${getError("message") ? inputError : "border-stone-300"}`}
            placeholder="Your message"
            aria-invalid={!!getError("message")}
            aria-describedby={getError("message") ? "contact-message-error" : undefined}
          />
          {getError("message") && (
            <p id="contact-message-error" className="mt-1 text-sm text-red-600" role="alert">
              {getError("message")}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="w-full rounded-xl px-4 py-4 font-semibold text-white transition-all duration-200 hover:opacity-95 hover:scale-[1.01] active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:ring-offset-2"
          style={{ backgroundColor: "var(--color-primary)" }}
        >
          Send message
        </button>
      </form>
    </section>
  );
}
