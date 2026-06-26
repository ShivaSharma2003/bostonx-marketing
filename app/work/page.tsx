import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CTASection } from "@/components/CTASection";
import { SectionHeader } from "@/components/SectionHeader";
import { caseStudies } from "@/data/caseStudies";

export const metadata: Metadata = {
  title: "Work",
  description: "Sample audits and growth frameworks from BostonX Marketing without fake client names, awards, or results.",
};

export default function WorkPage() {
  return (
    <>
      <section className="blue-grid py-20 sm:py-28">
        <div className="container-shell max-w-4xl text-center">
          <h1 className="text-4xl font-black tracking-tight text-slate-950 dark:text-white sm:text-6xl">Work shaped around honest growth frameworks.</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">No fake awards or invented client results. Just clear examples of how BostonX Marketing thinks through growth systems.</p>
        </div>
      </section>
      <section className="section-pad bg-white dark:bg-slate-950">
        <div className="container-shell">
          <SectionHeader title="Audit and strategy examples." />
          <div className="grid gap-6 md:grid-cols-2">
            {caseStudies.map((study, index) => (
              <article key={study.title} className="glass overflow-hidden rounded-[2rem]">
                <div className={`h-52 bg-gradient-to-br ${index % 2 ? "from-sky-100 via-white to-blue-200 dark:from-slate-800 dark:via-slate-950 dark:to-sky-950" : "from-blue-100 via-white to-slate-100 dark:from-sky-950 dark:via-slate-950 dark:to-slate-800"}`}>
                  <div className="grid h-full place-items-center">
                    <span className="rounded-full bg-white/80 px-4 py-2 text-sm font-bold text-brand-blue shadow-sm dark:bg-slate-900/80 dark:text-sky-300">{study.type}</span>
                  </div>
                </div>
                <div className="p-7">
                  <h2 className="text-2xl font-bold text-slate-950 dark:text-white">{study.title}</h2>
                  <p className="mt-4 text-sm font-bold text-slate-900 dark:text-white">Challenge</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{study.challenge}</p>
                  <p className="mt-4 text-sm font-bold text-slate-900 dark:text-white">Strategy</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{study.strategy}</p>
                  <Link href="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-brand-blue dark:text-sky-300">
                    Request a Similar Audit <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
