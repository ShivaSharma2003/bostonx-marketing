import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
import { SectionHeader } from "@/components/SectionHeader";
import { ServiceCard } from "@/components/ServiceCard";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description: "Explore BostonX Marketing services for ads, social media, commercial video, websites, landing pages, SEO, and AEO.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="blue-grid py-20 sm:py-28">
        <div className="container-shell max-w-4xl text-center">
          <h1 className="text-4xl font-black tracking-tight text-slate-950 dark:text-white sm:text-6xl">Digital growth services built for measurable enquiries.</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">Start with one service or combine multiple services into a connected growth system.</p>
        </div>
      </section>
      <section className="section-pad bg-white dark:bg-slate-950">
        <div className="container-shell">
          <SectionHeader title="Choose the clearest next step." />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} detailed />
            ))}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
