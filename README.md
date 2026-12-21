# Lemony Marketing

Маркетинговое агентство полного цикла — продающий сайт в «лимонной» теме: свежий цитрусовый дизайн, светлая тема, акценты лимонно-жёлтого, зелёного и оранжевого.

## Технологии

- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS 4** + дизайн-токены `lemon-*` / `leaf-*` / `zest-*`
- **shadcn/ui** (Base UI)
- **Prisma 7** + PostgreSQL (`@prisma/adapter-pg`)
- **Framer Motion**
- **React Hook Form** + **Zod 4**
- **Auth.js (NextAuth 5)**
- **Nodemailer** — уведомления о заявках

## Установка

```bash
# Установка зависимостей
pnpm install

# Настройка окружения
cp .env.example .env
# Заполните .env файл

# Применение миграций
npx prisma migrate deploy
npx prisma generate

# Запуск в разработке
pnpm dev
```

## Продакшен

```bash
# Сборка
pnpm build

# Запуск
pnpm start
```

## Docker

```bash
# Сборка и запуск образа
docker build -t lemony-marketing .
docker run -p 3000:3000 --env-file .env lemony-marketing
```

## Переменные окружения

| Переменная | Назначение |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Адрес сайта для метаданных, `sitemap.xml`, `robots.txt` |
| `DATABASE_URL` | Строка подключения PostgreSQL |
| `AUTH_URL`, `AUTH_SECRET` | Настройки Auth.js |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | OAuth-вход через Google |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_FROM` | Отправка уведомлений о заявках |
| `LEAD_NOTIFY_EMAIL` | Получатель уведомлений о заявках |

Заявки со всех форм (главная, страница контактов, модальное окно) проходят через единый server action `createLead`: валидация Zod, rate limiting, запись в таблицу `Lead` и (если настроен SMTP) письмо-уведомление.

## Дизайн-система

Все токены описаны в `src/app/globals.css`:

- `@theme` — палитры `lemon-50…900`, `leaf-50…900`, `zest-100…700`, тени `shadow-lemon*`, анимации `animate-float`, `animate-lemon-pulse`;
- `@theme inline` — семантические токены (`--background`, `--primary`, `--secondary`, …) и шрифты: **Unbounded** (заголовки) + **Manrope** (текст);
- утилиты `.lemon-text`, `.lemon-gradient`, `.lemon-gradient-strong`, `.citrus-dots`;
- SVG-элементы бренда: `LemonLogo`, `LemonSlice`, `LemonPattern` в `src/components/shared/`.

## Структура

```
src/
├── app/
│   ├── (marketing)/
│   │   ├── layout.tsx      # хедер, футер, skip-link
│   │   ├── page.tsx
│   │   ├── services/
│   │   ├── cases/
│   │   ├── about/
│   │   └── contacts/
│   ├── actions/            # server actions (createLead)
│   ├── api/auth/           # Auth.js route handler
│   ├── icon.svg            # лимонный фавикон
│   ├── sitemap.ts / robots.ts
│   └── not-found.tsx
├── components/
│   ├── layout/             # SiteHeader, SiteFooter
│   ├── sections/           # Hero, Stats, ServicesPreview, RoiCalculator, CTA, ContactForm, ConsultationModal
│   ├── shared/             # LemonLogo, LemonSlice, LemonPattern, StaggerContainer
│   └── ui/                 # shadcn/ui компоненты
├── auth.ts                 # конфигурация Auth.js
└── lib/
    ├── constants.ts        # компания и услуги
    ├── mailer.ts           # nodemailer-уведомления
    ├── prisma.ts
    └── validators/lead.ts
```
