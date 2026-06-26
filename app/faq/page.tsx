import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
import { FAQAccordion } from "@/components/FAQAccordion";
import { faqs } from "@/data/faqs";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers about BostonX Marketing services, pricing, process, reporting, website work, SEO, AEO, and enquiries.",
};

export default function FAQPage() {
  return (
    <>
      <section className="blue-grid py-20 sm:py-28">
        <div className="container-shell max-w-4xl text-center">
          <h1 className="text-4xl font-black tracking-tight text-slate-950 dark:text-white sm:text-6xl">Frequently asked questions.</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">Search common questions about services, pricing, process, reporting, SEO, AEO, websites, and enquiries.</p>
        </div>
      </section>
      <section className="section-pad bg-white dark:bg-slate-950">
        <div className="container-shell">
          <FAQAccordion items={faqs} searchable />
        </div>
      </section>
      <CTASection title="Still have questions? Contact us." label="Contact BostonX Marketing" />
    </>
  );
}
