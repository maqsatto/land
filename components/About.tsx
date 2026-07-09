import { site } from "@/data/site";
import { CheckIcon } from "./Icons";

export default function About() {
  const a = site.about;
  return (
    <section id="about" className="border-y border-line/60 bg-bg-soft/40 py-20">
      <div className="container-page">
        <div className="reveal max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {a.title}
          </h2>
        </div>

        <div className="mt-10 flex flex-col gap-10 lg:flex-row lg:items-start">
          <div className="shrink-0 lg:w-[300px]">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-line bg-bg-card/60">
              <img
                src="/founder.jpg"
                alt="Фото основателя MakuBuild"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="mt-4 space-y-3">
              {a.text.map((p, i) => (
                <p key={i} className="text-sm leading-relaxed text-ink-muted">
                  {p}
                </p>
              ))}
            </div>
          </div>

          <div className="grid flex-1 gap-4 sm:grid-cols-3">
            {a.compare.columns.map((col) => (
              <div
                key={col.name}
                className={`reveal flex flex-col rounded-2xl border p-5 ${
                  col.highlight
                    ? "border-accent/50 bg-accent/[0.06] shadow-glow"
                    : "border-line bg-bg-card/60"
                }`}
              >
                <h3 className="text-base font-semibold text-ink">
                  {col.name}
                </h3>
                <p className="mt-1 text-xs text-ink-muted">{col.tagline}</p>
                <ul className="mt-4 space-y-2.5">
                  {col.points.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-sm leading-snug text-ink-muted">
                      {col.highlight ? (
                        <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      ) : (
                        <span className="mt-1.5 h-px w-3 shrink-0 bg-ink-muted/60" />
                      )}
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
