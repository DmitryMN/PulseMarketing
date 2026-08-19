# PulseMarketing

Маркетинговое агентство полного цикла — продающий сайт.

## Технологии

- **Next.js 14+** (App Router)
- **TypeScript**
- **Tailwind CSS 4**
- **shadcn/ui** (Base UI)
- **Prisma 7** + PostgreSQL
- **Framer Motion**
- **React Hook Form** + Zod
- **Auth.js**

## Установка

\`\`\`bash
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
\`\`\`

## Продакшен

\`\`\`bash
# Сборка
pnpm build

# Запуск
pnpm start
\`\`\`

## Docker

\`\`\`bash
# Запуск через Docker Compose
docker compose up -d --build
\`\`\`

## Структура

\`\`\`
src/
├── app/
│   ├── (marketing)/
│   │   ├── page.tsx
│   │   ├── services/
│   │   ├── cases/
│   │   ├── about/
│   │   └── contacts/
│   ├── actions/
│   └── api/
├── components/
│   ├── sections/
│   ├── shared/
│   └── ui/
└── lib/
\`\`\`
