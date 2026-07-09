import { site } from "@/data/site";
import { serviceIcons } from "./Icons";

export default function Services() {
  const s = site.services;
  return (
    <section id="services" className="py-20">
      <div className="container-page">
        <div className="reveal max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {s.title}
          </h2>
          <p className="mt-3 text-ink-muted">{s.subtitle}</p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-stagger>
          {s.items.map((item) => {
            const Icon = serviceIcons[item.icon];
            return (
              <div
                key={item.title}
                className="reveal group relative overflow-hidden rounded-2xl border border-line bg-bg-card/60 p-6 transition-all hover:-translate-y-1 hover:border-accent/40 hover:shadow-glow"
              >
                <span className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent/10 opacity-0 blur-2xl transition-opacity group-hover:opacity-100" />
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-accent/15 text-accent">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
