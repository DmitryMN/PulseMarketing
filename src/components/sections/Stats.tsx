"use client";

import React from "react";
import { motion } from "framer-motion";

const stats = [
  { value: 250, suffix: "+", label: "Успешных проектов" },
  { value: 500, suffix: " млн ₽", label: "Бюджетов клиентов" },
  { value: 320, suffix: "%", label: "Средний ROI" },
  { value: 7, suffix: " лет", label: "На рынке" },
];

export function Stats() {
  return (
    <section className="py-16 bg-card/30 border-y border-border">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl md:text-4xl font-bold text-neon-blue">
                {stat.value}
                {stat.suffix}
              </div>
              <p className="mt-2 text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}