import { site } from "@/data/site";
import { CheckIcon } from "./Icons";

export default function Pricing() {
  const p = site.pricing;
  return (
    <section id="pricing" className="border-y border-line/60 bg-bg-soft/40 py-20">
      <div className="container-page">
        <div className="reveal max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {p.title}
          </h2>
          <p className="mt-3 text-ink-muted">{p.subtitle}</p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" data-stagger>
          {p.plans.map((plan) => (
            <div
              key={plan.name}
              className={`reveal flex flex-col rounded-2xl border p-6 transition-all hover:-translate-y-1 ${
                plan.highlight
                  ? "border-accent/50 bg-accent/[0.06] shadow-glow"
                  : "border-line bg-bg-card/60 hover:border-accent/40"
              }`}
            >
              {plan.highlight && (
                <span className="mb-3 w-fit rounded-full bg-accent px-2.5 py-1 text-[11px] font-medium text-bg">
                  Популярный
                </span>
              )}
              <h3 className="text-base font-semibold text-ink">{plan.name}</h3>
              <p className="tabular mt-2 text-2xl font-bold text-gradient">
                {plan.price}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {plan.text}
              </p>

              <ul className="mt-5 flex flex-1 flex-col gap-2">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-ink">
                    <CheckIcon className="h-4 w-4 shrink-0 text-accent" />
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`mt-6 inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-medium transition-all active:scale-[0.98] ${
                  plan.highlight
                    ? "bg-accent text-bg hover:bg-accent-soft hover:shadow-glow"
                    : "border border-line text-ink hover:bg-accent/10"
                }`}
              >
                Обсудить проект
              </a>
            </div>
          ))}
        </div>

        <p className="reveal mt-8 rounded-2xl border border-accent/30 bg-accent/[0.06] p-5 text-sm leading-relaxed text-ink">
          {p.note}
        </p>

        <div className="reveal mt-4 rounded-2xl border border-accent/30 bg-accent/[0.06] p-5">
          <p className="text-sm font-semibold text-ink">
            {p.guarantee.badge}
          </p>
          <ul className="mt-3 grid gap-2 sm:grid-cols-3">
            {p.guarantee.items.map((g) => (
              <li
                key={g}
                className="flex items-start gap-2 text-sm leading-snug text-ink-muted"
              >
                <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{g}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
