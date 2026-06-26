import { ButtonLink } from "@/components/ButtonLink";

export function CTASection({
  title = "Ready to turn attention into measurable growth?",
  copy = "Tell us what you want to grow. We'll help you identify the clearest next step.",
  href = "/contact",
  label = "Request a Free Growth Audit",
}: {
  title?: string;
  copy?: string;
  href?: string;
  label?: string;
}) {
  return (
    <section className="section-pad">
      <div className="container-shell">
        <div className="overflow-hidden rounded-[2rem] bg-brand-blue p-8 text-white shadow-glow sm:p-12">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
            <p className="mt-4 text-blue-50">{copy}</p>
            <div className="mt-8">
              <ButtonLink href={href} variant="secondary">
                {label}
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
