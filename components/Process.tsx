import { site } from "@/data/site";

export default function Process() {
  const p = site.process;
  return (
    <section id="process" className="py-20">
      <div className="container-page">
        <div className="reveal max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {p.title}
          </h2>
          <p className="mt-3 text-ink-muted">{p.subtitle}</p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {p.steps.map((step, i) => (
            <div key={step.title} className="reveal relative">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent/15 text-lg font-semibold text-accent">
                  {i + 1}
                </span>
                {i < p.steps.length - 1 && (
                  <span className="hidden h-px flex-1 bg-gradient-to-r from-accent/40 to-transparent lg:block" />
                )}
              </div>
              <h3 className="mt-4 text-base font-semibold text-ink">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {step.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
