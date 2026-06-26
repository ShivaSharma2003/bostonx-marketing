"use client";

import { useState } from "react";

const reasons = ["Not interested", "Not relevant", "Already working with another agency", "Do not contact again", "Other"];

export default function UnsubscribePage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="blue-grid py-20 sm:py-28">
      <div className="container-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-slate-950 dark:text-white sm:text-6xl">Unsubscribe or Request Do Not Contact</h1>
          <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-300">Submit your email address to be added to the future do-not-contact list.</p>
        </div>
        <form
          className="glass grid gap-5 rounded-[2rem] p-6 sm:p-8"
          onSubmit={(event) => {
            event.preventDefault();
            setSubmitted(true);
          }}
        >
          {submitted ? <div className="rounded-2xl bg-sky-50 p-5 text-sm font-semibold text-sky-900 dark:bg-sky-950 dark:text-sky-100">You have been added to our do-not-contact list.</div> : null}
          <label className="grid gap-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
            Email address
            <input required type="email" className="focus-ring rounded-xl border-slate-200 bg-white px-4 py-3 dark:border-slate-700 dark:bg-slate-950" />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
            Reason
            <select className="focus-ring rounded-xl border-slate-200 bg-white px-4 py-3 dark:border-slate-700 dark:bg-slate-950">
              {reasons.map((reason) => (
                <option key={reason}>{reason}</option>
              ))}
            </select>
          </label>
          <label className="grid gap-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
            Message optional
            <textarea rows={4} className="focus-ring rounded-xl border-slate-200 bg-white px-4 py-3 dark:border-slate-700 dark:bg-slate-950" />
          </label>
          <button className="focus-ring min-h-12 rounded-full bg-brand-blue px-6 text-sm font-bold text-white shadow-glow transition hover:bg-blue-700" type="submit">
            Submit Request
          </button>
          <div className="hidden">
            {/* Future integration: save email to suppression list. */}
            {/* Future integration: store timestamp. */}
            {/* Future integration: store source/campaign if query parameter exists. */}
            {/* Future integration: prevent future outreach to this email. */}
          </div>
        </form>
      </div>
    </section>
  );
}
