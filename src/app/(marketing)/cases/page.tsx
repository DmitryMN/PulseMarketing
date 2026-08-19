"use client";

import React from "react";
import { Check, TrendingUp, Users, Target } from "lucide-react";

const caseStudies = [
  {
    id: "ecommerce-major",
    title: "Увеличение продаж интернет-магазина",
    client: "TechStore",
    category: "SEO",
    description: "Комплексное продвижение интернет-магазина электроники",
    results: {
      traffic: "+250%",
      leads: "+180%",
      roi: "320%",
    },
    metrics: [
      { label: "Органический трафик", value: "+250%" },
      { label: "Конверсия", value: "3.5%" },
      { label: "Выручка", value: "15 млн ₽" },
    ],
    color: "border-neon-blue/30 hover:border-neon-blue/60",
  },
  {
    id: "saas-growth",
    title: "Масштабирование SaaS продукта",
    client: "CloudCRM",
    category: "Контекст",
    description: "Настройка контекстной рекламы для B2B SaaS",
    results: {
      traffic: "+150%",
      leads: "+220%",
      roi: "280%",
    },
    metrics: [
      { label: "CPL", value: "350 ₽" },
      { label: "Лиды", value: "1200/мес" },
      { label: "LTV", value: "45 000 ₽" },
    ],
    color: "border-neon-purple/30 hover:border-neon-purple/60",
  },
  {
    id: "retail-network",
    title: "Продвижение розничной сети",
    client: "FashionStyle",
    category: "Таргет",
    description: "Таргетированная реклама для сети магазинов одежды",
    results: {
      traffic: "+300%",
      leads: "+150%",
      roi: "250%",
    },
    metrics: [
      { label: "Охват", value: "2 млн" },
      { label: "CTR", value: "4.2%" },
      { label: "Продажи", value: "+65%" },
    ],
    color: "border-neon-pink/30 hover:border-neon-pink/60",
  },
  {
    id: "b2b-analytics",
    title: "Внедрение сквозной аналитики",
    client: "LogisticPro",
    category: "Аналитика",
    description: "Настройка сквозной аналитики для логистической компании",
    results: {
      traffic: "+80%",
      leads: "+120%",
      roi: "400%",
    },
    metrics: [
      { label: "Точность данных", value: "98%" },
      { label: "Экономия", value: "2 млн ₽" },
      { label: "ROI", value: "400%" },
    ],
    color: "border-neon-green/30 hover:border-neon-green/60",
  },
];

export default function CasesPage() {
  return (
    <main className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Наши <span className="gradient-text">кейсы</span>
          </h1>
          <p className="text-xl text-muted-foreground">
            Результаты, которыми мы гордимся
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {caseStudies.map((caseStudy) => (
            <div
              key={caseStudy.id}
              className={`bg-card/50 border rounded-lg p-8 transition-all duration-300 hover:shadow-lg ${caseStudy.color}`}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-neon-blue">
                  {caseStudy.category}
                </span>
                <span className="text-sm text-muted-foreground">
                  {caseStudy.client}
                </span>
              </div>

              <h2 className="text-2xl font-semibold text-white mb-3">
                {caseStudy.title}
              </h2>
              <p className="text-muted-foreground mb-6">
                {caseStudy.description}
              </p>

              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="text-center">
                  <TrendingUp className="w-5 h-5 text-neon-green mx-auto mb-2" />
                  <p className="text-lg font-bold text-white">{caseStudy.results.traffic}</p>
                  <p className="text-xs text-muted-foreground">Трафик</p>
                </div>
                <div className="text-center">
                  <Users className="w-5 h-5 text-neon-blue mx-auto mb-2" />
                  <p className="text-lg font-bold text-white">{caseStudy.results.leads}</p>
                  <p className="text-xs text-muted-foreground">Лиды</p>
                </div>
                <div className="text-center">
                  <Target className="w-5 h-5 text-neon-purple mx-auto mb-2" />
                  <p className="text-lg font-bold text-white">{caseStudy.results.roi}</p>
                  <p className="text-xs text-muted-foreground">ROI</p>
                </div>
              </div>

              <div className="border-t border-border pt-6 space-y-3">
                {caseStudy.metrics.map((metric, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground flex items-center">
                      <Check className="w-4 h-4 text-neon-blue mr-2" />
                      {metric.label}
                    </span>
                    <span className="text-sm font-semibold text-white">
                      {metric.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}