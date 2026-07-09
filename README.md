# MakuBuild — Landing

Продающий лендинг-портфолио для привлечения заказов на разработку: сайты,
Telegram-боты, MVP, мини-CRM, админки и автоматизации.

Стек: **Next.js 14 (App Router) + TypeScript + Tailwind CSS**.
Без тяжёлых зависимостей — анимации на чистом CSS + лёгкий IntersectionObserver.
Тёмная premium-tech тема с изумрудно-зелёными акцентами, glassmorphism-карточки,
асимметричный hero с живым превью бот-потока, marquee-стрип,
полностью адаптивная вёрстка, встроенный SEO/Open Graph.

## Быстрый старт

```bash
npm install
npm run dev
```

Открой http://localhost:3000

## Структура

```
app/
  layout.tsx      SEO/OG-метаданные, favicon, шрифт
  page.tsx        сборка секций
  globals.css     токены темы, glass, reveal-анимации
components/
  Header.tsx Hero.tsx HeroVisual.tsx Marquee.tsx Problems.tsx Services.tsx Cases.tsx
  Process.tsx Pricing.tsx TechStack.tsx FAQ.tsx CTA.tsx Footer.tsx
  Icons.tsx       inline SVG (без зависимостей)
  Reveal.tsx      scroll-reveal обёртка
data/
  site.ts         ВЕСЬ контент сайта (тексты, цены, кейсы, контакты)
```

## Где менять контент

Весь текст, цены, кейсы и контакты — в `data/site.ts`.
Структуру страницы и порядок секций — в `app/page.tsx`.

## Замена контактов

В `data/site.ts` в блоке `contacts` укажи свои ссылки:

```ts
contacts: {
  telegram: "https://t.me/your_username",   // <- твой @username
  whatsapp: "https://wa.me/your_number",     // <- номер в формате 7700...
  email: "your@email.com",                   // <- твоя почта
  github: "https://github.com/your_username",// <- твой GitHub
}
```

## Деплой на Vercel

1. Залей проект в GitHub.
2. Зайди на https://vercel.com → **Add New → Project** → выбери репозиторий.
3. Framework оставь **Next.js** (определяется автоматически), ничего менять не нужно.
4. Нажми **Deploy**. Через ~1 минуту будет готовая ссылка `*.vercel.app`.
5. (Опционально) в Settings → Domains подключи свой домен.

Переменные окружения не требуются — всё работает из `data/site.ts`.

## Проверка сборки

```bash
npm run build
npm run start
```
