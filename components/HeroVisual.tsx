"use client";

import { useEffect, useState } from "react";
import { BotIcon, TelegramIcon } from "./Icons";

const steps = [
  { from: "user", text: "Есть каталог товаров в таблице" },
  { from: "bot", text: "Принял. Соберу бота с категориями и заявками." },
  { from: "user", text: "Сколько примерно?" },
  { from: "bot", text: "MVP за 1–3 дня. Заявки в Telegram + таблица." },
];

export default function HeroVisual() {
  const [shown, setShown] = useState(1);

  useEffect(() => {
    const id = setInterval(() => {
      setShown((s) => (s >= steps.length ? 1 : s + 1));
    }, 2200);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative">
      <div className="pointer-events-none absolute -inset-6 -z-10 rounded-3xl bg-accent/10 blur-2xl" />

      <div className="glass rounded-2xl p-4 shadow-card">
        <div className="flex items-center justify-between border-b border-line pb-3">
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-accent/15 text-accent">
              <BotIcon className="h-4 w-4" />
            </span>
            <div className="leading-tight">
              <p className="text-sm font-medium text-ink">MakuBuild Bot</p>
              <p className="text-[11px] text-accent-soft">онлайн · демо</p>
            </div>
          </div>
          <span className="rounded-full bg-accent/15 px-2 py-0.5 text-[10px] font-medium text-accent-soft">
            MVP
          </span>
        </div>

        <div className="flex min-h-[180px] flex-col gap-2 py-3">
          {steps.slice(0, shown).map((m, i) => (
            <div
              key={i}
              className={`flex animate-fade-in ${
                m.from === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-3 py-2 text-[13px] leading-snug ${
                  m.from === "user"
                    ? "rounded-br-sm bg-accent text-bg"
                    : "rounded-bl-sm bg-bg-soft text-ink"
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2 border-t border-line pt-3">
          <div className="flex-1 rounded-lg border border-line bg-bg-soft/60 px-3 py-2 text-[12px] text-ink-muted">
            Напишите задачу…
          </div>
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-accent text-bg">
            <TelegramIcon className="h-4 w-4" />
          </span>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-2 text-[11px] text-ink-muted">
        <span className="h-1.5 w-1.5 animate-float rounded-full bg-accent" />
        Так выглядит типовой поток заявки — собираю за 1–3 дня.
      </div>
    </div>
  );
}
