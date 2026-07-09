import { site } from "@/data/site";
import { ArrowIcon } from "./Icons";

export default function Hero() {
  const h = site.hero;
  return (
    <section
      id="top"
      className="relative flex min-h-dvh flex-col justify-center overflow-hidden pt-28 pb-20 sm:pt-32 sm:pb-28"
    >
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-40 left-1/2 h-[520px] w-[760px] -translate-x-1/2 rounded-full bg-accent/20 blur-[130px]" />
          <div className="absolute bottom-0 right-0 h-[360px] w-[360px] rounded-full bg-accent-deep/10 blur-[120px]" />
          <div className="absolute inset-0 bg-grid-faint [background-size:42px_42px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
        </div>

      <div className="container-page flex flex-col items-center text-center">
        <a
          href="#cases"
          className="reveal mb-6 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-xs text-ink-muted"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          {site.tagline}
        </a>

        <h1 className="reveal max-w-3xl text-balance text-4xl font-bold leading-tight tracking-tight text-ink sm:text-6xl">
          {h.title}
        </h1>

        <p className="reveal mt-6 max-w-2xl text-pretty text-base leading-relaxed text-ink-muted sm:text-lg">
          {h.subtitle}
        </p>

        <div className="reveal mt-9 flex flex-col items-center gap-3 sm:flex-row">
          <a
            href={h.primaryCta.href}
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 font-medium text-bg transition-all hover:bg-accent-soft hover:shadow-glow"
          >
            {h.primaryCta.label}
            <ArrowIcon className="h-4 w-4" />
          </a>
          <a
            href={h.secondaryCta.href}
            className="inline-flex items-center gap-2 rounded-xl border border-line px-6 py-3 font-medium text-ink transition-colors hover:bg-accent/10"
          >
            {h.secondaryCta.label}
          </a>
        </div>

        <ul className="reveal mt-10 flex flex-wrap items-center justify-center gap-2.5">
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
    </section>
  );
}
