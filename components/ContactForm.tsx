"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { serviceOptions } from "@/data/services";

const budgetOptions = ["Not sure yet", "Under $500/month", "$500-$1,500/month", "$1,500-$5,000/month", "$5,000+/month"];
const contactMethods = ["Email", "Phone", "WhatsApp"];

type FormStatus =
  | { type: "idle"; message: string }
  | { type: "success"; message: string }
  | { type: "error"; message: string };

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialService = useMemo(() => {
    const selected = searchParams.get("service");
    return selected && serviceOptions.some((option) => option.slug === selected) ? selected : "not-sure-yet";
  }, [searchParams]);
  const [submitted, setSubmitted] = useState(false);
  const [service, setService] = useState(initialService);
  const [status, setStatus] = useState<FormStatus>({ type: "idle", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setService(initialService);
  }, [initialService]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setIsSubmitting(true);
    setStatus({ type: "idle", message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
        headers: {
          "Content-Type": "application/json",
        },
      });
      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(result.message || "Unable to send your enquiry right now.");
      }

      setSubmitted(true);
      setStatus({
        type: "success",
        message: result.message || "Thank you. Your enquiry has been received. Please check your email for confirmation.",
      });
      form.reset();
      setService(initialService);
    } catch (error) {
      setStatus({
        type: "error",
        message: error instanceof Error ? error.message : "Unable to send your enquiry right now.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="glass grid gap-5 rounded-[2rem] p-6 sm:p-8"
    >
      <div>
        <p className="text-sm font-bold uppercase tracking-[0.14em] text-brand-blue dark:text-sky-300">Free Growth Audit</p>
        <h2 className="mt-2 text-2xl font-bold text-slate-950 dark:text-white">Share the essentials.</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
          Keep it simple. We only need the details required to review your business and send your confirmation email.
        </p>
      </div>

      {status.type !== "idle" ? (
        <div
          className={`rounded-2xl border p-5 text-sm font-semibold ${
            status.type === "success"
              ? "border-sky-200 bg-sky-50 text-sky-900 dark:border-sky-800 dark:bg-sky-950 dark:text-sky-100"
              : "border-red-200 bg-red-50 text-red-900 dark:border-red-900 dark:bg-red-950 dark:text-red-100"
          }`}
          role="status"
        >
          {status.message}
        </div>
      ) : null}

      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Full Name" name="fullName" placeholder="Your name" autoComplete="name" required />
        <Field label="Business Name" name="businessName" placeholder="Company or brand name" required />
        <Field label="Email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required />
        <Field label="WhatsApp / Phone" name="phone" type="tel" placeholder="+1 555 000 0000" autoComplete="tel" required />
        <Field label="Website or Social Link" name="website" placeholder="https://yourwebsite.com" />
        <label className="grid gap-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
          Service Interested In
          <select
            name="service"
            value={service}
            onChange={(event) => setService(event.target.value)}
            className="focus-ring rounded-xl border-slate-200 bg-white px-4 py-3 dark:border-slate-700 dark:bg-slate-950"
          >
            {serviceOptions.map((option) => (
              <option key={option.slug} value={option.slug}>
                {option.name}
              </option>
            ))}
          </select>
        </label>
        <Select label="Monthly Marketing Budget Range" name="budget" options={budgetOptions} />
        <Field label="Business Location" name="location" placeholder="City, country" />
        <Select label="Preferred Contact Method" name="contactMethod" options={contactMethods} />
      </div>
      <label className="grid gap-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
        Message / Main Challenge
        <textarea
          name="message"
          rows={5}
          placeholder="Tell us what you want to improve, what is not working, or what you want to grow."
          className="focus-ring rounded-xl border-slate-200 bg-white px-4 py-3 dark:border-slate-700 dark:bg-slate-950"
          required
        />
      </label>
      <button
        type="submit"
        disabled={isSubmitting}
        className="focus-ring min-h-12 rounded-full bg-brand-blue px-6 text-sm font-bold text-white shadow-glow transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-65"
      >
        {isSubmitting ? "Sending..." : submitted ? "Send Another Enquiry" : "Submit Enquiry"}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
  placeholder,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  autoComplete?: string;
}) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
      {label}
      <input
        required={required}
        type={type}
        name={name}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className="focus-ring rounded-xl border-slate-200 bg-white px-4 py-3 dark:border-slate-700 dark:bg-slate-950"
      />
    </label>
  );
}

function Select({ label, name, options }: { label: string; name: string; options: string[] }) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
      {label}
      <select name={name} className="focus-ring rounded-xl border-slate-200 bg-white px-4 py-3 dark:border-slate-700 dark:bg-slate-950">
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}
