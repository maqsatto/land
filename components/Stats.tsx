import { site } from "@/data/site";

export default function Stats() {
  const s = site.stats;
  return (
    <section className="border-y border-line/60 bg-bg-soft/30">
      <div className="container-page grid grid-cols-2 gap-y-8 py-10 sm:grid-cols-4">
        {s.items.map((item) => (
          <div key={item.label} className="reveal px-4 text-center sm:text-left">
            <p className="tabular text-2xl font-bold text-gradient sm:text-3xl">
              {item.value}
            </p>
            <p className="mt-1.5 text-sm leading-snug text-ink-muted">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
