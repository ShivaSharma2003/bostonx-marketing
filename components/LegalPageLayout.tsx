export function LegalPageLayout({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <section className="blue-grid py-20 sm:py-28">
        <div className="container-shell max-w-4xl text-center">
          <h1 className="text-4xl font-black tracking-tight text-slate-950 dark:text-white sm:text-6xl">{title}</h1>
        </div>
      </section>
      <section className="section-pad bg-white dark:bg-slate-950">
        <article className="container-shell prose prose-slate max-w-3xl dark:prose-invert prose-p:leading-7">
          {children}
        </article>
      </section>
    </>
  );
}
