"use client";

import React from "react";
import { SERVICES } from "@/lib/constants";
import { StaggerContainer, fadeUpVariants } from "@/components/shared/StaggerContainer";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function ServicesPage() {
  return (
    <main className="py-24">
      <div className="container mx-auto px-4">
        <StaggerContainer className="text-center mb-16">
          <motion.h1
            variants={fadeUpVariants}
            className="text-4xl md:text-5xl font-bold text-white mb-4"
          >
            Наши <span className="gradient-text">услуги</span>
          </motion.h1>
          <motion.p
            variants={fadeUpVariants}
            className="text-xl text-muted-foreground"
          >
            Комплексные решения для роста вашего бизнеса
          </motion.p>
        </StaggerContainer>

        <StaggerContainer className="grid md:grid-cols-2 gap-8">
          {SERVICES.map((service) => (
            <motion.div key={service.id} variants={fadeUpVariants}>
              <div className="h-full bg-card/50 border border-border/50 hover:border-neon-blue/50 rounded-lg p-8 transition-all duration-300 hover:shadow-lg hover:shadow-neon-blue/10">
                <h2 className="text-2xl font-semibold text-white mb-3">
                  {service.title}
                </h2>
                <p className="text-muted-foreground mb-6">
                  {service.description}
                </p>
                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, index) => (
                    <li key={index} className="flex items-center text-muted-foreground">
                      <Check className="h-5 w-5 text-neon-blue mr-2 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-semibold text-neon-blue">
                    {service.price}
                  </span>
                  <Button variant="outline" size="sm" className="border-neon-blue/30 text-neon-blue hover:bg-neon-blue/10">
                    Подробнее
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </StaggerContainer>
      </div>
    </main>
  );
}