import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-line/60 bg-bg-soft/40">
      <div className="container-page flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2 font-semibold text-ink">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-accent/15 text-accent text-sm">
              M
            </span>
            {site.name}
          </div>
          <p className="mt-2 text-sm text-ink-muted">{site.tagline}</p>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-muted">
          {site.nav.map((item) => (
            <a key={item.href} href={item.href} className="transition-colors hover:text-ink">
              {item.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="border-t border-line/60">
        <div className="container-page py-5 text-xs text-ink-muted">
          © {new Date().getFullYear()} {site.name}. Все права защищены.
        </div>
      </div>
    </footer>
  );
}
