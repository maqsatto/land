import { site } from "@/data/site";

export default function Problems() {
  const p = site.problems;
  return (
    <section className="border-y border-line/60 bg-bg-soft/40 py-20">
      <div className="container-page">
        <div className="reveal max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {p.title}
          </h2>
          <p className="mt-3 text-ink-muted">{p.subtitle}</p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-stagger>
          {p.items.map((item) => (
            <div
              key={item.title}
              className="reveal group rounded-2xl border border-line bg-bg-card/60 p-5 transition-all hover:border-accent/40 hover:shadow-card"
            >
              <h3 className="text-base font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
