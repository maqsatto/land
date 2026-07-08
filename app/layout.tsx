import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Reveal from "@/components/Reveal";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://maqsat.builds.example"),
  title: {
    default: "Maqsat Builds — сайты, боты, MVP и автоматизации",
    template: "%s — Maqsat Builds",
  },
  description:
    "Разработка лендингов, Telegram-ботов, MVP, мини-CRM, админок и автоматизаций для бизнеса и стартап-идей.",
  keywords: [
    "разработка сайтов",
    "Telegram бот",
    "MVP",
    "автоматизация",
    "mini CRM",
    "админка",
    "AI инструменты",
  ],
  authors: [{ name: "Maqsat Builds" }],
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: "https://maqsat.builds.example",
    siteName: "Maqsat Builds",
    title: "Maqsat Builds — сайты, боты, MVP и автоматизации",
    description:
      "Разработка лендингов, Telegram-ботов, MVP, мини-CRM, админок и автоматизаций для бизнеса и стартап-идей.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Maqsat Builds — сайты, боты, MVP и автоматизации",
    description:
      "Разработка лендингов, Telegram-ботов, MVP, мини-CRM, админок и автоматизаций для бизнеса и стартап-идей.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0f0c",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className={inter.variable}>
      <head>
        <link
          rel="icon"
          href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='22' fill='%230a0f0c'/%3E%3Ctext x='50' y='68' font-size='58' text-anchor='middle' fill='%2322c55e' font-family='sans-serif' font-weight='700'%3EM%3C/text%3E%3C/svg%3E"
        />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Перейти к содержимому
        </a>
        <Reveal>{children}</Reveal>
      </body>
    </html>
  );
}
