import type { Metadata } from "next";
import Link from "next/link";
import { Check, Citrus, Target, TrendingUp, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "Кейсы",
  description:
    "Результаты проектов Lemony Marketing: рост трафика, лидов и ROI в e-commerce, SaaS, ритейле и логистике.",
};

const caseStudies = [
  {
    id: "ecommerce-major",
    title: "Увеличение продаж интернет-магазина",
    client: "TechStore",
    category: "SEO",
    description: "Комплексное продвижение интернет-магазина электроники",
    results: { traffic: "+250%", leads: "+180%", roi: "320%" },
    metrics: [
      { label: "Органический трафик", value: "+250%" },
      { label: "Конверсия", value: "3.5%" },
      { label: "Выручка", value: "15 млн ₽" },
    ],
    chip: "border-lemon-200 bg-lemon-100 text-lemon-700",
    border: "hover:border-lemon-300",
  },
  {
    id: "saas-growth",
    title: "Масштабирование SaaS продукта",
    client: "CloudCRM",
    category: "Контекст",
    description: "Настройка контекстной рекламы для B2B SaaS",
    results: { traffic: "+150%", leads: "+220%", roi: "280%" },
    metrics: [
      { label: "CPL", value: "350 ₽" },
      { label: "Лиды", value: "1200/мес" },
      { label: "LTV", value: "45 000 ₽" },
    ],
    chip: "border-leaf-200 bg-leaf-100 text-leaf-700",
    border: "hover:border-leaf-300",
  },
  {
    id: "retail-network",
    title: "Продвижение розничной сети",
    client: "FashionStyle",
    category: "Таргет",
    description: "Таргетированная реклама для сети магазинов одежды",
    results: { traffic: "+300%", leads: "+150%", roi: "250%" },
    metrics: [
      { label: "Охват", value: "2 млн" },
      { label: "CTR", value: "4.2%" },
      { label: "Продажи", value: "+65%" },
    ],
    chip: "border-zest-200 bg-zest-100 text-zest-600",
    border: "hover:border-zest-300",
  },
  {
    id: "b2b-analytics",
    title: "Внедрение сквозной аналитики",
    client: "LogisticPro",
    category: "Аналитика",
    description: "Настройка сквозной аналитики для логистической компании",
    results: { traffic: "+80%", leads: "+120%", roi: "400%" },
    metrics: [
      { label: "Точность данных", value: "98%" },
      { label: "Экономия", value: "2 млн ₽" },
      { label: "ROI", value: "400%" },
    ],
    chip: "border-leaf-200 bg-leaf-100 text-leaf-700",
    border: "hover:border-leaf-300",
  },
];

export default function CasesPage() {
  return (
    <main id="main" className="relative overflow-hidden py-20">
      <div className="citrus-dots pointer-events-none absolute inset-0 opacity-30" />
      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-leaf-200 bg-leaf-50 px-4 py-1.5 text-sm font-medium text-leaf-700">
            <Citrus className="h-4 w-4 text-lemon-500" />
            Наши результаты
          </span>
          <h1 className="mt-4 text-balance text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            Наши <span className="lemon-text">кейсы</span>
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Результаты, которыми мы гордимся
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {caseStudies.map((caseStudy) => (
            <article
              key={caseStudy.id}
              className={`flex h-full flex-col rounded-3xl border border-border/70 bg-card p-8 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lemon ${caseStudy.border}`}
            >
              <div className="mb-4 flex items-center justify-between gap-4">
                <span
                  className={`rounded-full border px-3 py-1 text-xs font-semibold ${caseStudy.chip}`}
                >
                  {caseStudy.category}
                </span>
                <span className="text-sm text-muted-foreground">
                  {caseStudy.client}
                </span>
              </div>

              <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                {caseStudy.title}
              </h2>
              <p className="mt-2 text-muted-foreground">
                {caseStudy.description}
              </p>

              <div className="mt-6 grid grid-cols-3 gap-3">
                <div className="rounded-2xl bg-leaf-50 px-2 py-4 text-center">
                  <TrendingUp className="mx-auto mb-2 h-5 w-5 text-leaf-500" />
                  <p className="font-display text-base font-bold text-foreground">
                    {caseStudy.results.traffic}
                  </p>
                  <p className="text-xs text-muted-foreground">Трафик</p>
                </div>
                <div className="rounded-2xl bg-lemon-50 px-2 py-4 text-center">
                  <Users className="mx-auto mb-2 h-5 w-5 text-lemon-600" />
                  <p className="font-display text-base font-bold text-foreground">
                    {caseStudy.results.leads}
                  </p>
                  <p className="text-xs text-muted-foreground">Лиды</p>
                </div>
                <div className="rounded-2xl bg-zest-100 px-2 py-4 text-center">
                  <Target className="mx-auto mb-2 h-5 w-5 text-zest-500" />
                  <p className="font-display text-base font-bold text-foreground">
                    {caseStudy.results.roi}
                  </p>
                  <p className="text-xs text-muted-foreground">ROI</p>
                </div>
              </div>

              <div className="mt-6 space-y-3 border-t border-border/70 pt-6">
                {caseStudy.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="flex items-center justify-between gap-4"
                  >
                    <span className="flex items-center text-sm text-muted-foreground">
                      <Check className="mr-2 h-4 w-4 text-leaf-500" />
                      {metric.label}
                    </span>
                    <span className="text-sm font-semibold text-foreground">
                      {metric.value}
                    </span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 text-center">
          <p className="text-muted-foreground">
            Хотите такой же результат для своего бизнеса?
          </p>
          <Link
            href="/#contact"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-lemon-400 px-7 py-3 text-sm font-semibold text-primary-foreground shadow-lemon transition-colors hover:bg-lemon-300"
          >
            Обсудить проект
          </Link>
        </div>
      </div>
    </main>
  );
}

