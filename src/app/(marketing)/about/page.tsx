"use client";

import React from "react";
import { Award, Users, Target, TrendingUp, CheckCircle } from "lucide-react";

const advantages = [
  {
    icon: Award,
    title: "Опыт и экспертиза",
    description: "7 лет на рынке, 250+ успешных проектов",
  },
  {
    icon: Users,
    title: "Команда профессионалов",
    description: "25+ сертифицированных специалистов",
  },
  {
    icon: Target,
    title: "Ориентация на результат",
    description: "Гарантируем KPI и возврат инвестиций",
  },
  {
    icon: TrendingUp,
    title: "Прозрачная отчетность",
    description: "Еженедельные отчеты и доступ к аналитике",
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
    <main className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            О <span className="gradient-text">нас</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            PulseMarketing — маркетинговое агентство полного цикла
          </p>
        </div>

        <div className="max-w-3xl mx-auto mb-16">
          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            Мы помогаем бизнесу расти с помощью комплексного интернет-маркетинга.
            С 2019 года мы реализовали более 250 проектов для клиентов из разных
            отраслей: e-commerce, SaaS, B2B, недвижимость, медицина и другие.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Наша команда — это эксперты в SEO, контекстной рекламе, таргетинге
            и аналитике. Мы не просто настраиваем рекламу, мы выстраиваем
            систему привлечения клиентов, которая работает на ваш бизнес.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {advantages.map((advantage, index) => (
            <div
              key={index}
              className="bg-card/50 border border-border/50 rounded-lg p-6 text-center hover:border-neon-blue/50 transition-all"
            >
              <div className="w-14 h-14 rounded-full bg-gradient-to-r from-neon-blue/10 to-neon-purple/10 border border-neon-blue/20 flex items-center justify-center mx-auto mb-4">
                <advantage.icon className="w-7 h-7 text-neon-blue" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">
                {advantage.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {advantage.description}
              </p>
            </div>
          ))}
        </div>

        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-semibold text-white mb-6 text-center">
            Наши <span className="gradient-text">ценности</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {values.map((value, index) => (
              <div
                key={index}
                className="flex items-start gap-3 bg-card/30 border border-border/50 rounded-lg p-4"
              >
                <CheckCircle className="w-5 h-5 text-neon-green shrink-0 mt-0.5" />
                <span className="text-muted-foreground">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}