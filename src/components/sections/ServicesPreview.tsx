"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BarChart, Search, Target, Users } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
    arrow: "group-hover:text-lemon-600",
  },
  {
    chip: "border-leaf-200 bg-leaf-100 text-leaf-700",
    arrow: "group-hover:text-leaf-600",
  },
  {
    chip: "border-zest-200 bg-zest-100 text-zest-600",
    arrow: "group-hover:text-zest-500",
  },
  {
    chip: "border-leaf-200 bg-leaf-100 text-leaf-700",
    arrow: "group-hover:text-leaf-600",
  },
];

export function ServicesPreview() {
  return (
    <section className="relative py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-lemon-200 bg-lemon-100 px-4 py-1.5 text-sm font-medium text-lemon-700">
            Что мы делаем
          </span>
          <h2 className="mt-4 text-balance text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            Наши <span className="lemon-text">услуги</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Комплексные решения для роста вашего бизнеса в интернете
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, index) => {
            const Icon = ICONS[service.icon];
            const accent = ACCENTS[index % ACCENTS.length];

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="h-full"
              >
                <Link href={`/services#${service.id}`} className="group block h-full">
                  <Card className="h-full gap-4 rounded-3xl border border-border/70 bg-card p-0 ring-0 shadow-card transition-all duration-300 [--card-spacing:--spacing(6)] hover:-translate-y-1 hover:border-leaf-300 hover:shadow-lemon">
                    <CardHeader>
                      <div
                        className={cn(
                          "mb-2 flex h-12 w-12 items-center justify-center rounded-2xl border",
                          accent.chip
                        )}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                      <CardTitle className="text-xl text-foreground">
                        {service.title}
                      </CardTitle>
                      <p className="text-sm text-muted-foreground">
                        {service.description}
                      </p>
                    </CardHeader>
                    <CardContent className="mt-auto">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-leaf-700">
                          {service.price}
                        </span>
                        <ArrowRight
                          className={cn(
                            "h-5 w-5 text-muted-foreground transition-colors",
                            accent.arrow
                          )}
                        />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full border border-leaf-300 px-6 py-3 text-sm font-semibold text-leaf-700 transition-colors hover:bg-leaf-50"
          >
            Все услуги и цены
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
