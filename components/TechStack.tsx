import { site } from "@/data/site";

export default function TechStack() {
  const t = site.tech;
  return (
    <section className="py-20">
      <div className="container-page">
        <div className="reveal max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {t.title}
          </h2>
          <p className="mt-3 text-ink-muted">{t.subtitle}</p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.groups.map((group) => (
            <div
              key={group.label}
              className="reveal rounded-2xl border border-line bg-bg-card/60 p-6 transition-colors hover:border-accent/40"
            >
              <h3 className="text-sm font-semibold uppercase tracking-wider text-accent-soft">
                {group.label}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-line bg-bg-soft/60 px-3 py-1.5 text-sm text-ink"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
