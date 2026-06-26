import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CTASection } from "@/components/CTASection";
import { FAQAccordion } from "@/components/FAQAccordion";
import { SectionHeader } from "@/components/SectionHeader";
import { getServiceBySlug, services } from "@/data/services";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: service.name,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();
  const Icon = service.icon;

  return (
    <>
      <section className="blue-grid py-20 sm:py-28">
        <div className="container-shell grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div className="glass grid h-28 w-28 place-items-center rounded-[2rem] text-brand-blue dark:text-sky-300">
            <Icon className="h-12 w-12" />
          </div>
          <div>
            <h1 className="text-4xl font-black tracking-tight text-slate-950 dark:text-white sm:text-6xl">{service.name}</h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600 dark:text-slate-300">{service.longDescription}</p>
          </div>
        </div>
      </section>
      <section className="section-pad bg-white dark:bg-slate-950">
        <div className="container-shell grid gap-8 lg:grid-cols-3">
          <InfoList title="Problems solved" items={service.problemsSolved} />
          <InfoList title="What we do / deliverables" items={service.deliverables} />
          <InfoList title="Recommended for" items={service.recommendedFor} />
        </div>
      </section>
      <section className="section-pad bg-brand-surface dark:bg-slate-900">
        <div className="container-shell">
          <SectionHeader title="Process" copy="A focused workflow that connects strategy, execution, tracking, and improvement." />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {service.processSteps.map((step, index) => (
              <div key={step} className="glass rounded-2xl p-6">
                <span className="text-sm font-bold text-brand-blue dark:text-sky-300">0{index + 1}</span>
                <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section-pad bg-white dark:bg-slate-950">
        <div className="container-shell">
          <SectionHeader title={`${service.name} FAQ`} />
          <FAQAccordion
            items={service.faq.map((item, index) => ({
              id: `${service.slug}-${index}`,
              category: service.name,
              ...item,
            }))}
          />
        </div>
      </section>
      <CTASection href={`/contact?service=${service.slug}`} label={service.ctaLabel} title={`Ready to discuss ${service.name}?`} />
    </>
  );
}

function InfoList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="glass rounded-[2rem] p-7">
      <h2 className="text-xl font-bold text-slate-950 dark:text-white">{title}</h2>
      <div className="mt-5 grid gap-3 text-sm text-slate-600 dark:text-slate-300">
        {items.map((item) => (
          <p key={item} className="rounded-xl bg-white px-4 py-3 dark:bg-slate-950">
            {item}
          </p>
        ))}
      </div>
    </div>
  );
}
