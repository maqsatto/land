"use client";

const items = [
  "Landing Page",
  "Telegram Bot",
  "MVP",
  "Mini CRM",
  "Admin Panel",
  "Automation",
  "AI Tools",
  "Next.js",
  "Node.js",
  "Supabase",
];

export default function Marquee() {
  const row = [...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-line/60 bg-bg-soft/30 py-4">
      <div className="flex w-max animate-marquee gap-3 whitespace-nowrap will-change-transform">
        {row.map((item, i) => (
            <span
              key={i}
              className="flex items-center gap-3 rounded-full border border-line bg-bg-card/60 px-4 py-1.5 text-sm text-ink-muted"
            >
              {item}
            </span>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-bg to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-bg to-transparent" />
    </div>
  );
}
