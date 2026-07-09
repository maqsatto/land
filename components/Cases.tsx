import { site } from "@/data/site";
import { ArrowIcon } from "./Icons";

export default function Cases() {
  const c = site.cases;
  return (
    <section id="cases" className="border-y border-line/60 bg-bg-soft/40 py-20">
      <div className="container-page">
        <div className="reveal max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {c.title}
          </h2>
          <p className="mt-3 text-ink-muted">{c.subtitle}</p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3" data-stagger>
          {c.items.map((item) => (
            <article
              key={item.name}
              className="reveal flex flex-col rounded-2xl border border-line bg-bg-card/60 p-6 transition-all hover:border-accent/40 hover:shadow-card"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-semibold text-ink">{item.name}</h3>
                <span className="shrink-0 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 text-[11px] font-medium text-accent-soft">
                  {item.duration}
                </span>
              </div>

              <p className="mt-3 text-sm text-ink-muted">
                <span className="font-medium text-ink">Проблема: </span>
                {item.problem}
              </p>
              <p className="mt-2 text-sm text-ink-muted">
                <span className="font-medium text-ink">Решение: </span>
                {item.solution}
              </p>
              <p className="mt-2 text-sm text-ink-muted">
                <span className="font-medium text-ink">Внутри: </span>
                {item.inside}
              </p>

              <a
                href="#contact"
                className="mt-5 inline-flex items-center gap-1.5 self-start text-sm font-medium text-accent transition-colors hover:text-accent-soft"
              >
                {item.cta}
                <ArrowIcon className="h-4 w-4" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
