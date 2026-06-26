import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "About",
  description: "BostonX Marketing exists to help businesses stop doing random marketing and start building structured growth systems.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero title="Built for businesses ready to grow with clarity." copy="BostonX Marketing helps ambitious businesses replace scattered activity with structured, measurable digital growth." />
      <section className="section-pad bg-white dark:bg-slate-950">
        <div className="container-shell grid gap-10 lg:grid-cols-2">
          <SectionHeader align="left" title="Why BostonX Marketing exists." copy="BostonX Marketing exists to help businesses stop doing random marketing and start building structured growth systems. We connect positioning, campaigns, website experience, content, search visibility, and reporting so every action has a clearer role." />
          <div className="glass rounded-[2rem] p-8">
            <h2 className="text-2xl font-bold text-slate-950 dark:text-white">Our Philosophy</h2>
            <p className="mt-4 text-lg leading-8 text-slate-600 dark:text-slate-300">Strategy first. Execution second. Reporting always.</p>
          </div>
        </div>
      </section>
      <section className="section-pad bg-brand-surface dark:bg-slate-900">
        <div className="container-shell">
          <SectionHeader title="Our process." />
          <div className="grid gap-4 md:grid-cols-3">
            {["Research", "Positioning", "Campaign planning", "Creative execution", "Website / landing page improvement", "Reporting and optimization"].map((item) => (
              <div key={item} className="glass rounded-2xl p-6 font-bold text-slate-950 dark:text-white">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section-pad bg-white dark:bg-slate-950">
        <div className="container-shell">
          <SectionHeader title="Values that guide the work." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {["Clarity", "Performance", "Creativity", "Speed", "Transparency", "Long-term brand thinking"].map((item) => (
              <div key={item} className="rounded-2xl border border-slate-200 bg-white p-6 font-bold text-slate-950 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-white">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTASection title="Work with BostonX Marketing." label="Work with BostonX Marketing" />
    </>
  );
}

function PageHero({ title, copy }: { title: string; copy: string }) {
  return (
    <section className="blue-grid py-20 sm:py-28">
      <div className="container-shell max-w-4xl text-center">
        <h1 className="text-4xl font-black tracking-tight text-slate-950 dark:text-white sm:text-6xl">{title}</h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">{copy}</p>
      </div>
    </section>
  );
}
