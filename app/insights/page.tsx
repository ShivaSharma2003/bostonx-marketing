import type { Metadata } from "next";
import { Search } from "lucide-react";
import { CTASection } from "@/components/CTASection";
import { SectionHeader } from "@/components/SectionHeader";
import { insightCategories, insights } from "@/data/insights";

export const metadata: Metadata = {
  title: "Insights",
  description: "Resources from BostonX Marketing on paid ads, social media, websites, landing pages, SEO, AEO, and growth systems.",
};

export default function InsightsPage() {
  return (
    <>
      <section className="blue-grid py-20 sm:py-28">
        <div className="container-shell max-w-4xl text-center">
          <h1 className="text-4xl font-black tracking-tight text-slate-950 dark:text-white sm:text-6xl">Insights for cleaner digital growth.</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">Practical resources for ads, social media, websites, landing pages, SEO, AEO, and growth systems.</p>
        </div>
      </section>
      <section className="section-pad bg-white dark:bg-slate-950">
        <div className="container-shell">
          <div className="glass mb-10 grid gap-5 rounded-[2rem] p-7 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-blue dark:text-sky-300">Featured Article</p>
              <h2 className="mt-3 text-3xl font-bold text-slate-950 dark:text-white">Why SMEs Need a Growth System, Not Random Marketing</h2>
              <p className="mt-4 text-slate-600 dark:text-slate-300">A clearer way to connect campaigns, content, websites, and reporting.</p>
            </div>
            <label className="relative self-end">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input placeholder="Search resources" className="focus-ring w-full rounded-full border-slate-200 bg-white py-3 pl-11 pr-5 dark:border-slate-700 dark:bg-slate-950" />
            </label>
          </div>
          <div className="mb-8 flex flex-wrap gap-2">
            {insightCategories.map((category) => (
              <span key={category} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
                {category}
              </span>
            ))}
          </div>
          <SectionHeader title="Latest resources." />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {insights.map((insight) => (
              <article key={insight.title} className="glass rounded-2xl p-6">
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-brand-blue dark:text-sky-300">{insight.category}</span>
                <h2 className="mt-4 text-xl font-bold text-slate-950 dark:text-white">{insight.title}</h2>
                <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{insight.excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
