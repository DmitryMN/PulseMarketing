"use client";

import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Search, Target, Users, BarChart, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Search,
    title: "SEO-оптимизация",
    description: "Вывод сайта в ТОП поисковых систем",
    price: "от 80 000 ₽/мес",
    color: "text-neon-blue",
  },
  {
    icon: Target,
    title: "Контекстная реклама",
    description: "Настройка Яндекс.Директ и Google Ads",
    price: "от 50 000 ₽/мес",
    color: "text-neon-purple",
  },
  {
    icon: Users,
    title: "Таргетированная реклама",
    description: "Реклама в социальных сетях",
    price: "от 40 000 ₽/мес",
    color: "text-neon-pink",
  },
  {
    icon: BarChart,
    title: "Сквозная аналитика",
    description: "Отслеживание эффективности маркетинга",
    price: "от 30 000 ₽/мес",
    color: "text-neon-green",
  },
];

export function ServicesPreview() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Наши{" "}
            <span className="gradient-text">
              услуги
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Комплексные решения для роста вашего бизнеса в интернете
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="h-full bg-card/50 border-border/50 hover:border-neon-blue/50 transition-all duration-300 hover:shadow-lg hover:shadow-neon-blue/10 group cursor-pointer">
                <CardHeader>
                  <div className={`w-12 h-12 rounded-lg bg-background border border-border flex items-center justify-center mb-4 ${service.color}`}>
                    <service.icon className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-xl text-white">
                    {service.title}
                  </CardTitle>
                  <p className="text-muted-foreground text-sm">
                    {service.description}
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <span className="text-neon-blue font-semibold">
                      {service.price}
                    </span>
                    <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-neon-blue transition-colors" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}