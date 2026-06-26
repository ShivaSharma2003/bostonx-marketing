import Link from "next/link";
import { ArrowRight, CheckCircle2, LineChart, PenTool, Search, Settings2, Sparkles, Target, UploadCloud } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { CTASection } from "@/components/CTASection";
import { FAQAccordion } from "@/components/FAQAccordion";
import { FloatingDashboardVisual } from "@/components/FloatingDashboardVisual";
import { FadeUp } from "@/components/Motion";
import { SectionHeader } from "@/components/SectionHeader";
import { ServiceCard } from "@/components/ServiceCard";
import { caseStudies } from "@/data/caseStudies";
import { faqs } from "@/data/faqs";
import { industries } from "@/data/industries";
import { services } from "@/data/services";

const growthSteps = [
  { icon: Search, title: "Research", copy: "Understand your market, audience, offer, and current conversion gaps." },
  { icon: Settings2, title: "Strategy", copy: "Define the clearest path from attention to qualified enquiry." },
  { icon: PenTool, title: "Creative & Content", copy: "Build assets, copy, and content that make the offer easier to trust." },
  { icon: Target, title: "Ads & Traffic", copy: "Launch campaigns around intent, audience quality, and clean tracking." },
  { icon: UploadCloud, title: "Website / Landing Page", copy: "Make the destination fast, clear, credible, and conversion-focused." },
  { icon: Sparkles, title: "SEO & AEO", copy: "Structure visibility for search engines and AI answer experiences." },
  { icon: LineChart, title: "Reporting & Optimization", copy: "Use performance data to improve campaigns and next actions." },
];

export default function Home() {
  return (
    <>
      <section className="blue-grid overflow-hidden">
        <div className="container-shell grid min-h-[calc(100vh-80px)] items-center gap-10 py-12 lg:grid-cols-[0.96fr_1.04fr]">
          <FadeUp>
            <p className="mb-5 inline-flex rounded-full border border-blue-100 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-brand-blue shadow-sm dark:border-sky-400/20 dark:bg-slate-900/70 dark:text-sky-300">
              Digital Growth Partner for Ambitious Businesses
            </p>
            <h1 className="max-w-3xl text-5xl font-black tracking-tight text-slate-950 dark:text-white sm:text-6xl lg:text-7xl">
              We Build Brands. Drive Traffic. Deliver Results.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
              BostonX Marketing helps businesses grow with performance ads, social media management, SEO, AEO, landing pages, modern websites, and commercial video.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <ButtonLink href="/contact">Get a Free Audit</ButtonLink>
              <ButtonLink href="/services" variant="secondary">
                Explore Services
              </ButtonLink>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {["ROI-Focused", "Data-Driven", "Transparent Reporting"].map((point) => (
                <span key={point} className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm dark:bg-slate-900 dark:text-slate-200">
                  <CheckCircle2 className="h-4 w-4 text-brand-blue" />
                  {point}
                </span>
              ))}
            </div>
          </FadeUp>
          <FadeUp delay={0.12}>
            <FloatingDashboardVisual />
          </FadeUp>
        </div>
      </section>

      <section className="section-pad bg-white dark:bg-slate-950">
        <div className="container-shell">
          <SectionHeader
            title="Most businesses do marketing. Few build a growth system."
            copy="Random posts, boosted ads, weak websites, and poor landing pages waste budget. BostonX Marketing connects strategy, ads, content, website experience, SEO, AEO, and reporting into one clear growth system."
          />
        </div>
      </section>

      <section className="section-pad bg-brand-surface dark:bg-slate-900">
        <div className="container-shell">
          <SectionHeader eyebrow="Our Growth System" title="A clear workflow from research to optimization." />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            {growthSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <FadeUp key={step.title} delay={index * 0.03} className="glass rounded-2xl p-5">
                  <Icon className="mb-4 h-5 w-5 text-brand-blue dark:text-sky-300" />
                  <h3 className="font-bold text-slate-950 dark:text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{step.copy}</p>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white dark:bg-slate-950">
        <div className="container-shell">
          <SectionHeader eyebrow="Services" title="Growth services built to work together." copy="Every service has a clear enquiry path and can be selected directly in the contact form." />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => (
              <FadeUp key={service.slug}>
                <ServiceCard service={service} />
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-brand-surface dark:bg-slate-900">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <SectionHeader
            align="left"
            eyebrow="Connected System"
            title="From visibility to conversion - everything connected."
            copy="BostonX Marketing does not treat services separately. We connect traffic, content, search visibility, landing pages, and analytics so every part of your digital presence works toward growth."
          />
          <div className="glass grid gap-3 rounded-[2rem] p-6 sm:grid-cols-5">
            {["Ads", "Content", "Website", "SEO/AEO", "Reporting"].map((item, index) => (
              <div key={item} className="relative rounded-2xl bg-white p-5 text-center font-bold text-slate-900 dark:bg-slate-950 dark:text-white">
                {item}
                {index < 4 ? <ArrowRight className="mx-auto mt-3 h-4 w-4 text-brand-blue sm:absolute sm:-right-4 sm:top-1/2 sm:mt-0 sm:-translate-y-1/2" /> : null}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white dark:bg-slate-950">
        <div className="container-shell">
          <SectionHeader eyebrow="Work Preview" title="Honest sample audits and growth frameworks." />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {caseStudies.map((study) => (
              <article key={study.title} className="glass rounded-2xl p-6">
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-brand-blue dark:bg-sky-400/10 dark:text-sky-300">{study.type}</span>
                <h3 className="mt-5 text-xl font-bold text-slate-950 dark:text-white">{study.title}</h3>
                <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{study.challenge}</p>
                <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{study.strategy}</p>
                <Link href="/contact" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-blue dark:text-sky-300">
                  Request a Similar Audit <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-brand-surface dark:bg-slate-900">
        <div className="container-shell">
          <SectionHeader eyebrow="Industries" title="Industries we help." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((industry) => (
              <div key={industry} className="glass rounded-2xl p-5 font-bold text-slate-950 dark:text-white">
                {industry}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white dark:bg-slate-950">
        <div className="container-shell">
          <SectionHeader eyebrow="Why BostonX" title="Strategy before execution. Reporting always." />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {["Strategy before execution", "Clear reporting", "Conversion-focused design", "Brand-first growth", "Fast execution", "Built for measurable outcomes"].map((item) => (
              <div key={item} className="glass rounded-2xl p-6 text-lg font-bold text-slate-950 dark:text-white">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-brand-surface dark:bg-slate-900">
        <div className="container-shell">
          <SectionHeader eyebrow="FAQ" title="Quick answers before you enquire." />
          <FAQAccordion items={faqs.slice(0, 5)} />
          <div className="mt-8 text-center">
            <ButtonLink href="/faq" variant="secondary">
              View Full FAQ
            </ButtonLink>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
