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

        <div
          className="mt-10 grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-3"
          data-stagger
        >
          {s.items.map((item, i) => {
            const Icon = serviceIcons[item.icon];
            const isFeature = i === 0;
            const isAccent = i === s.items.length - 1;
            return (
              <div
                key={item.title}
                className={`reveal group relative overflow-hidden rounded-2xl border p-6 transition-all hover:-translate-y-1 hover:border-accent/40 hover:shadow-glow ${
                  isFeature
                    ? "flex flex-col justify-between border-accent/30 bg-gradient-to-br from-accent/[0.10] to-bg-card/60 lg:col-span-2 lg:row-span-2"
                    : isAccent
                      ? "border-accent/25 bg-accent/[0.04]"
                      : "border-line bg-bg-card/60"
                }`}
              >
                {isFeature && (
                  <div className="pointer-events-none absolute inset-0 -z-10 bg-grid-faint [background-size:38px_38px] [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]" />
                )}
                <span className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent/10 opacity-0 blur-2xl transition-opacity group-hover:opacity-100" />

                <div className="grid h-11 w-11 place-items-center rounded-xl bg-accent/15 text-accent">
                  <Icon className="h-6 w-6" />
                </div>

                <h3
                  className={`mt-4 font-semibold text-ink ${
                    isFeature ? "text-2xl" : "text-lg"
                  }`}
                >
                  {item.title}
                </h3>
                <p
                  className={`mt-2 leading-relaxed text-ink-muted ${
                    isFeature ? "max-w-md text-base" : "text-sm"
                  }`}
                >
                  {item.text}
                </p>

                {isFeature && (
                  <div className="mt-6 flex flex-wrap gap-2">
                    {["Landing", "Bot", "MVP", "CRM", "AI"].map((t) => (
                      <span
                        key={t}
                        className="rounded-lg border border-line bg-bg-soft/60 px-3 py-1.5 text-xs text-ink"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
