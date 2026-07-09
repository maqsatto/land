import { site } from "@/data/site";
import { CheckIcon } from "./Icons";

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

        <div className="mt-10 grid gap-x-10 gap-y-0 sm:grid-cols-2">
          {p.items.map((item) => (
            <div
              key={item.title}
              className="reveal flex gap-3 border-b border-line/60 py-5"
            >
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent/15 text-accent">
                <CheckIcon className="h-3.5 w-3.5" />
              </span>
              <div>
                <h3 className="text-base font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  {item.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
