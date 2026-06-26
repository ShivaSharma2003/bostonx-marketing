import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/data/services";

export function ServiceCard({ service, detailed = false }: { service: Service; detailed?: boolean }) {
  const Icon = service.icon;
  return (
    <article className="glass group flex h-full flex-col rounded-2xl p-6 transition-colors duration-300 hover:border-brand-blue hover:bg-slate-950 hover:shadow-glow dark:hover:border-white dark:hover:bg-white">
      <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-blue-50 text-brand-blue transition-colors duration-300 group-hover:bg-white/10 group-hover:text-white dark:bg-sky-400/10 dark:text-sky-300 dark:group-hover:bg-slate-950/10 dark:group-hover:text-slate-950">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="text-xl font-bold text-slate-950 transition-colors duration-300 group-hover:text-white dark:text-white dark:group-hover:text-slate-950">{service.name}</h3>
      <p className="mt-3 flex-1 text-sm leading-6 text-slate-600 transition-colors duration-300 group-hover:text-slate-200 dark:text-slate-300 dark:group-hover:text-slate-700">
        {detailed ? service.longDescription : service.shortDescription}
      </p>
      {detailed ? (
        <div className="mt-5 grid gap-2 text-sm text-slate-600 transition-colors duration-300 group-hover:text-slate-200 dark:text-slate-300 dark:group-hover:text-slate-700">
          <p className="font-semibold text-slate-900 transition-colors duration-300 group-hover:text-white dark:text-white dark:group-hover:text-slate-950">Deliverables</p>
          {service.deliverables.slice(0, 4).map((item) => (
            <span key={item}>- {item}</span>
          ))}
        </div>
      ) : null}
      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href={`/contact?service=${service.slug}`}
          className="focus-ring inline-flex min-h-11 items-center justify-center rounded-full bg-brand-blue px-4 text-sm font-semibold text-white transition-colors duration-300 hover:bg-blue-700 group-hover:bg-white group-hover:text-slate-950 dark:group-hover:bg-slate-950 dark:group-hover:text-white"
        >
          Enquire Now
        </Link>
        <Link
          href={`/services/${service.slug}`}
          className="focus-ring inline-flex min-h-11 items-center gap-2 rounded-full px-2 text-sm font-semibold text-brand-blue transition-colors duration-300 hover:text-blue-700 group-hover:text-white dark:text-sky-300 dark:group-hover:text-slate-950"
        >
          Details <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
