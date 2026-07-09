import { site } from "@/data/site";

export default function Testimonials() {
  const t = site.testimonials;
  return (
    <section className="py-20">
      <div className="container-page">
        <div className="reveal max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {t.title}
          </h2>
          <p className="mt-3 text-ink-muted">{t.subtitle}</p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3" data-stagger>
          {t.items.map((item) => (
            <figure
              key={item.name}
              className="reveal flex flex-col rounded-2xl border border-line bg-bg-card/60 p-6"
            >
              <span
                aria-hidden
                className="text-3xl leading-none text-accent/60"
              >
                &ldquo;
              </span>
              <blockquote className="mt-2 flex-1 text-sm leading-relaxed text-ink">
                {item.quote}
              </blockquote>

              <span className="mt-4 w-fit rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 text-[11px] font-medium text-accent-soft">
                {item.result}
              </span>

              <figcaption className="mt-5 flex items-center gap-3 border-t border-line/60 pt-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent/15 text-sm font-semibold text-accent">
                  {item.name.charAt(0)}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-ink">
                    {item.name}
                  </p>
                  <p className="truncate text-xs text-ink-muted">
                    {item.role} · {item.company}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="reveal mt-6 text-center text-xs text-ink-muted">
          Примеры результатов на базе реальных сценариев заказов
        </p>
      </div>
    </section>
  );
}
