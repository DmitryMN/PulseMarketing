import type { Metadata } from "next";
import { Award, CheckCircle2, Citrus, Target, TrendingUp, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "О нас",
  description:
    "Lemony Marketing — маркетинговое агентство полного цикла: 7 лет на рынке, 250+ проектов, команда сертифицированных специалистов.",
};

const advantages = [
  {
    icon: Award,
    title: "Опыт и экспертиза",
    description: "7 лет на рынке, 250+ успешных проектов",
    chip: "border-lemon-200 bg-lemon-100 text-lemon-700",
  },
  {
    icon: Users,
    title: "Команда профессионалов",
    description: "25+ сертифицированных специалистов",
    chip: "border-leaf-200 bg-leaf-100 text-leaf-700",
  },
  {
    icon: Target,
    title: "Ориентация на результат",
    description: "Гарантируем KPI и возврат инвестиций",
    chip: "border-zest-200 bg-zest-100 text-zest-600",
  },
  {
    icon: TrendingUp,
    title: "Прозрачная отчетность",
    description: "Еженедельные отчеты и доступ к аналитике",
    chip: "border-leaf-200 bg-leaf-100 text-leaf-700",
  },
];

const values = [
  "Честность и прозрачность во всем",
  "Индивидуальный подход к каждому клиенту",
  "Постоянное обучение и развитие",
  "Инновационные технологии",
  "Ответственность за результат",
  "Долгосрочные партнерские отношения",
];

export default function AboutPage() {
  return (
    <main id="main" className="relative overflow-hidden py-20">
      <div className="citrus-dots pointer-events-none absolute inset-0 opacity-30" />
      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-leaf-200 bg-leaf-50 px-4 py-1.5 text-sm font-medium text-leaf-700">
            <Citrus className="h-4 w-4 text-lemon-500" />
            Кто мы
          </span>
          <h1 className="mt-4 text-balance text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            О <span className="lemon-text">нас</span>
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Lemony Marketing — маркетинговое агентство полного цикла
          </p>
        </div>

        <div className="mx-auto mb-16 max-w-3xl rounded-[2rem] border border-border/70 bg-card p-8 shadow-card">
          <p className="text-lg leading-relaxed text-muted-foreground">
            Мы помогаем бизнесу расти с помощью комплексного интернет-маркетинга.
            С 2019 года мы реализовали более 250 проектов для клиентов из разных
            отраслей: e-commerce, SaaS, B2B, недвижимость, медицина и другие.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Наша команда — это эксперты в SEO, контекстной рекламе, таргетинге и
            аналитике. Мы не просто настраиваем рекламу — мы выстраиваем систему
            привлечения клиентов, которая работает на ваш бизнес.
          </p>
        </div>

        <div className="mb-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {advantages.map((advantage) => (
            <div
              key={advantage.title}
              className="rounded-3xl border border-border/70 bg-card p-6 text-center shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-leaf-300 hover:shadow-lemon"
            >
              <div
                className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border ${advantage.chip}`}
              >
                <advantage.icon className="h-7 w-7" />
              </div>
              <h2 className="text-lg font-semibold text-foreground">
                {advantage.title}
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                {advantage.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mx-auto max-w-2xl">
          <h2 className="text-center text-2xl font-bold tracking-tight text-foreground md:text-3xl">
            Наши <span className="lemon-text">ценности</span>
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {values.map((value) => (
              <div
                key={value}
                className="flex items-start gap-3 rounded-2xl border border-border/70 bg-card p-4"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-leaf-500" />
                <span className="text-muted-foreground">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
