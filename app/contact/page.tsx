import type { Metadata } from "next";
import { Suspense } from "react";
import { Facebook, Instagram, Mail } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { contact } from "@/data/contact";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell BostonX Marketing what you want to grow and request a free audit or service enquiry.",
};

export default function ContactPage() {
  return (
    <>
      <section className="blue-grid py-20 sm:py-28">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <h1 className="text-4xl font-black tracking-tight text-slate-950 dark:text-white sm:text-6xl">Tell us what you want to grow.</h1>
            <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-300">Choose a service, share your business details, and BostonX Marketing will review your enquiry.</p>
            <div className="mt-8 grid gap-3 text-sm">
              <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-3 font-semibold text-slate-700 hover:text-brand-blue dark:text-slate-200">
                <Mail className="h-4 w-4" /> {contact.email}
              </a>
              <a href={contact.facebook} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 font-semibold text-slate-700 hover:text-brand-blue dark:text-slate-200">
                <Facebook className="h-4 w-4" /> Facebook
              </a>
              <a href={contact.instagram} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 font-semibold text-slate-700 hover:text-brand-blue dark:text-slate-200">
                <Instagram className="h-4 w-4" /> Instagram
              </a>
            </div>
          </div>
          <Suspense fallback={<div className="glass rounded-[2rem] p-8 text-sm text-slate-600 dark:text-slate-300">Loading enquiry form...</div>}>
            <ContactForm />
          </Suspense>
        </div>
      </section>
    </>
  );
}
