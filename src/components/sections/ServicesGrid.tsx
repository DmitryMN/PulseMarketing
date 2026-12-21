"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BarChart, Check, Search, Target, Users } from "lucide-react";

import { StaggerContainer, fadeUpVariants } from "@/components/shared/StaggerContainer";
import { buttonVariants } from "@/components/ui/button";
import { SERVICES, type ServiceIconName } from "@/lib/constants";
import { cn } from "@/lib/utils";

const ICONS: Record<ServiceIconName, typeof Search> = {
  Search,
  Target,
  Users,
  BarChart,
};

const ACCENTS = [
  {
    chip: "border-lemon-200 bg-lemon-100 text-lemon-700",
    check: "text-lemon-600",
  },
  {
    chip: "border-leaf-200 bg-leaf-100 text-leaf-700",
    check: "text-leaf-500",
  },
  {
    chip: "border-zest-200 bg-zest-100 text-zest-600",
    check: "text-zest-500",
  },
  {
    chip: "border-leaf-200 bg-leaf-100 text-leaf-700",
    check: "text-leaf-500",
  },
];

export function ServicesGrid() {
  return (
    <StaggerContainer className="grid gap-8 md:grid-cols-2">
      {SERVICES.map((service, index) => {
        const Icon = ICONS[service.icon];
        const accent = ACCENTS[index % ACCENTS.length];

        return (
          <motion.div key={service.id} variants={fadeUpVariants} className="h-full">
            <article
              id={service.id}
              className="flex h-full scroll-mt-24 flex-col rounded-3xl border border-border/70 bg-card p-8 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-leaf-300 hover:shadow-lemon"
            >
              <div
                className={cn(
                  "mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border",
                  accent.chip
                )}
              >
                <Icon className="h-7 w-7" />
              </div>

              <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                {service.title}
              </h2>
              <p className="mt-2 text-muted-foreground">{service.description}</p>

              <ul className="mt-6 space-y-3">
                {service.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center text-muted-foreground"
                  >
                    <Check className={cn("mr-2 h-5 w-5 shrink-0", accent.check)} />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-6">
                <div>
                  <p className="text-lg font-semibold text-leaf-700">
                    {service.price}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Срок: {service.duration}
                  </p>
                </div>
                <Link
                  href="/#contact"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "rounded-full border-leaf-300 text-sm font-semibold text-leaf-700 hover:bg-leaf-50 hover:text-leaf-800"
                  )}
                >
                  Обсудить задачу
                  <ArrowRight className="ml-1.5 h-4 w-4" />
                </Link>
              </div>
            </article>
          </motion.div>
        );
      })}
    </StaggerContainer>
  );
}
