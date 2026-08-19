export const COMPANY_INFO = {
  name: "PulseMarketing",
  tagline: "Маркетинговое агентство полного цикла",
  phone: "+7 (495) 123-45-67",
  email: "hello@pulsemarketing.ru",
  address: "Москва, ул. Тверская, 1",
  social: {
    telegram: "https://t.me/pulsemarketing",
    vk: "https://vk.com/pulsemarketing",
    youtube: "https://youtube.com/@pulsemarketing",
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

export const CASE_STUDIES = [
  {
    id: "ecommerce-major",
    title: "Увеличение продаж интернет-магазина",
    client: "TechStore",
    category: "SEO",
    results: {
      traffic: "+250%",
      leads: "+180%",
      roi: "320%",
    },
    metrics: [
      { label: "Органический трафик", value: 250, unit: "%" },
      { label: "Конверсия", value: 3.5, unit: "%" },
      { label: "Выручка", value: 15, unit: "млн ₽" },
    ],
  },
  {
    id: "saas-growth",
    title: "Масштабирование SaaS продукта",
    client: "CloudCRM",
    category: "Контекст",
    results: {
      traffic: "+150%",
      leads: "+220%",
      roi: "280%",
    },
    metrics: [
      { label: "CPL", value: 350, unit: "₽" },
      { label: "Лиды", value: 1200, unit: "/мес" },
      { label: "LTV", value: 45000, unit: "₽" },
    ],
  },
] as const;