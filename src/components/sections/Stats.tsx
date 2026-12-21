"use client";

import React from "react";
import { motion } from "framer-motion";
import { Citrus } from "lucide-react";

const stats = [
  { value: 250, suffix: "+", label: "Успешных проектов" },
  { value: 500, suffix: " млн ₽", label: "Бюджетов клиентов" },
  { value: 320, suffix: "%", label: "Средний ROI" },
  { value: 7, suffix: " лет", label: "На рынке" },
];

export function Stats() {
  return (
    <section className="border-y border-border/70 bg-card/70 py-16">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-5 px-4 sm:px-6 lg:grid-cols-4 lg:gap-6 lg:px-8">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="relative overflow-hidden rounded-3xl border border-border/70 bg-background px-5 py-6 text-center shadow-card"
          >
            <Citrus
              className="absolute -right-3 -top-3 h-14 w-14 text-lemon-100"
              aria-hidden="true"
            />
            <div className="relative font-display text-3xl font-bold text-foreground md:text-4xl">
              {stat.value}
              <span className="text-leaf-600">{stat.suffix}</span>
            </div>
            <p className="relative mt-2 text-sm text-muted-foreground">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
