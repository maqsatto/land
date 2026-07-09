import { site } from "@/data/site";
import { ArrowIcon, TelegramIcon, WhatsappIcon, MailIcon, GithubIcon } from "./Icons";

const contacts = [
  { key: "telegram", label: "Telegram", Icon: TelegramIcon, href: site.contacts.telegram },
  { key: "whatsapp", label: "WhatsApp", Icon: WhatsappIcon, href: site.contacts.whatsapp },
  { key: "email", label: "Email", Icon: MailIcon, href: `mailto:${site.contacts.email}` },
  { key: "github", label: "GitHub", Icon: GithubIcon, href: site.contacts.github },
] as const;

export default function CTA() {
  const c = site.cta;
  return (
    <section id="contact" className="py-20">
      <div className="container-page">
        <div className="reveal relative overflow-hidden rounded-3xl border border-accent/30 bg-gradient-to-b from-accent/[0.08] to-bg-card/60 p-8 sm:p-12">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/20 blur-[100px]" />

          <div className="relative max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {c.title}
            </h2>
            <p className="mt-4 text-pretty leading-relaxed text-ink-muted">
              {c.text}
            </p>

            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {contacts.map(({ key, label, Icon, href }) => (
                <a
                  key={key}
                  href={href}
                  target={key === "email" ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="group flex items-center justify-center gap-2 rounded-xl border border-line bg-bg-soft/60 px-3 py-3 text-sm font-medium text-ink transition-all hover:border-accent/40 hover:bg-accent/10 hover:text-accent-soft active:scale-[0.98]"
                >
                  <Icon className="h-4 w-4" />
                  {label}
              </a>
            ))}
          </div>

          <p className="mt-6 text-sm text-ink-muted">{site.payment.text}</p>

          <a
            href="#top"
            className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-accent-soft"
          >
            Подняться наверх <ArrowIcon className="h-4 w-4" />
          </a>
          </div>
        </div>

        <p className="reveal mt-6 text-center text-xs text-ink-muted">
          {c.note}
        </p>
      </div>
    </section>
  );
}
