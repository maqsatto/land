import { site } from "@/data/site";
import { ArrowIcon } from "./Icons";
import HeroVisual from "./HeroVisual";

export default function Hero() {
  const h = site.hero;
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-24 pb-16 sm:pb-24"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 left-1/2 h-[520px] w-[760px] -translate-x-1/2 rounded-full bg-accent/20 blur-[130px]" />
        <div className="absolute bottom-0 right-0 h-[360px] w-[360px] rounded-full bg-accent-deep/10 blur-[120px]" />
        <div className="absolute inset-0 bg-grid-faint [background-size:42px_42px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      </div>

      <div className="container-page grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="flex flex-col items-start text-left">
          <span className="reveal mb-5 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-xs text-ink-muted">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {h.status}
          </span>

          <h1 className="reveal max-w-xl text-balance text-4xl font-bold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            {h.title}
          </h1>

          <p className="reveal mt-5 max-w-xl text-pretty text-base leading-relaxed text-ink-muted sm:text-lg">
            {h.subtitle}
          </p>

          <div className="reveal mt-8 flex flex-col items-start gap-3 sm:flex-row">
            <a
              href={h.primaryCta.href}
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 font-medium text-bg transition-all hover:bg-accent-soft hover:shadow-glow active:scale-[0.98]"
            >
              {h.primaryCta.label}
              <ArrowIcon className="h-4 w-4" />
            </a>
            <a
              href={h.secondaryCta.href}
              className="inline-flex items-center gap-2 rounded-xl border border-line px-6 py-3 font-medium text-ink transition-colors hover:bg-accent/10 active:scale-[0.98]"
            >
              {h.secondaryCta.label}
            </a>
          </div>

          <ul className="reveal mt-9 flex flex-wrap items-center gap-2.5">
            {h.badges.map((b) => (
              <li
                key={b}
                className="rounded-full border border-line bg-bg-soft/60 px-3.5 py-1.5 text-xs font-medium text-ink-muted"
              >
                {b}
              </li>
            ))}
          </ul>
        </div>

        <div className="reveal lg:pl-4">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
