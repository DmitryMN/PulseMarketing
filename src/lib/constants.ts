export const COMPANY_INFO = {
  name: "Lemony Marketing",
  tagline: "Маркетинговое агентство полного цикла",
  phone: "+7 (495) 123-45-67",
  phoneHref: "tel:+74951234567",
  email: "hello@lemonymarketing.ru",
  address: "Москва, ул. Тверская, 1",
  workingHours: "Пн–Пт: 9:00 – 19:00",
  social: {
    telegram: "https://t.me/lemonymarketing",
    vk: "https://vk.com/lemonymarketing",
    youtube: "https://youtube.com/@lemonymarketing",
  },
} as const;

export const SERVICES = [
  {
    id: "seo",
    title: "SEO-оптимизация",
    description: "Вывод сайта в ТОП поисковых систем",
    icon: "Search",
    features: [
      "Технический аудит",
      "Семантическое ядро",
      "Написание контента",
      "Наращивание ссылочной массы",
    ],
    price: "от 80 000 ₽/мес",
    duration: "от 3 месяцев",
  },
  {
    id: "context",
    title: "Контекстная реклама",
    description: "Настройка Яндекс.Директ и Google Ads",
    icon: "Target",
    features: [
      "Аудит рекламных кампаний",
      "Настройка аналитики",
      "Создание объявлений",
      "Оптимизация ставок",
    ],
    price: "от 50 000 ₽/мес",
    duration: "от 1 недели",
  },
  {
    id: "target",
    title: "Таргетированная реклама",
    description: "Реклама в социальных сетях",
    icon: "Users",
    features: [
      "Анализ ЦА",
      "Создание креативов",
      "Настройка пикселей",
      "A/B тестирование",
    ],
    price: "от 40 000 ₽/мес",
    duration: "от 1 недели",
  },
  {
    id: "analytics",
    title: "Сквозная аналитика",
    description: "Отслеживание эффективности маркетинга",
    icon: "BarChart",
    features: [
      "Настройка целей",
      "Интеграция с CRM",
      "Дашборды и отчеты",
      "Анализ воронок",
    ],
    price: "от 30 000 ₽/мес",
    duration: "от 2 недель",
  },
] as const;

export type ServiceIconName = (typeof SERVICES)[number]["icon"];
