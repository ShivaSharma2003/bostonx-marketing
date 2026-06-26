import Link from "next/link";
import { Facebook, Instagram, Mail } from "lucide-react";
import { Logo } from "@/components/Logo";
import { services } from "@/data/services";
import { contact } from "@/data/contact";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="container-shell grid gap-10 py-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="space-y-5">
          <Logo />
          <p className="max-w-sm text-sm leading-6 text-slate-600 dark:text-slate-300">
            BostonX Marketing helps ambitious businesses build visibility, drive high-quality traffic, and convert attention into measurable growth.
          </p>
          <div className="flex gap-3">
            <a href={`mailto:${contact.email}`} aria-label="Email BostonX Marketing" className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 text-slate-600 transition hover:text-brand-blue dark:border-slate-700 dark:text-slate-300">
              <Mail className="h-4 w-4" />
            </a>
            <a href={contact.facebook} target="_blank" rel="noreferrer" aria-label="BostonX Marketing on Facebook" className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 text-slate-600 transition hover:text-brand-blue dark:border-slate-700 dark:text-slate-300">
              <Facebook className="h-4 w-4" />
            </a>
            <a href={contact.instagram} target="_blank" rel="noreferrer" aria-label="BostonX Marketing on Instagram" className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 text-slate-600 transition hover:text-brand-blue dark:border-slate-700 dark:text-slate-300">
              <Instagram className="h-4 w-4" />
            </a>
          </div>
        </div>
        <FooterColumn title="Services">
          {services.map((service) => (
            <Link key={service.slug} href={`/services/${service.slug}`}>
              {service.name}
            </Link>
          ))}
        </FooterColumn>
        <FooterColumn title="Company">
          <Link href="/about">About</Link>
          <Link href="/work">Work</Link>
          <Link href="/insights">Insights</Link>
          <Link href="/faq">FAQ</Link>
          <Link href="/contact">Request a Free Audit</Link>
        </FooterColumn>
        <FooterColumn title="Legal">
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms & Conditions</Link>
          <Link href="/unsubscribe">Unsubscribe / DND</Link>
        </FooterColumn>
      </div>
      <div className="border-t border-slate-200 py-5 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
        Copyright 2026 BostonX Marketing. All rights reserved.
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="mb-4 text-sm font-bold text-slate-950 dark:text-white">{title}</h3>
      <div className="grid gap-3 text-sm text-slate-600 dark:text-slate-300 [&_a]:transition [&_a:hover]:text-brand-blue">
        {children}
      </div>
    </div>
  );
}
