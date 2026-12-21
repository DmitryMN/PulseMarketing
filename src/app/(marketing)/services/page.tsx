import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Citrus } from "lucide-react";

import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Услуги",
  description:
    "SEO-оптимизация, контекстная и таргетированная реклама, сквозная аналитика от Lemony Marketing: состав работ, цены и сроки.",
};

export default function ServicesPage() {
  return (
    <main id="main" className="relative overflow-hidden py-20">
      <div className="citrus-dots pointer-events-none absolute inset-0 opacity-30" />
      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-leaf-200 bg-leaf-50 px-4 py-1.5 text-sm font-medium text-leaf-700">
            <Citrus className="h-4 w-4 text-lemon-500" />
            Полный цикл
          </span>
          <h1 className="mt-4 text-balance text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            Наши <span className="lemon-text">услуги</span>
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Комплексные решения для роста вашего бизнеса — от первого клика до
            сквозной аналитики
          </p>
        </div>

        <ServicesGrid />

        <div className="mt-14 rounded-[2rem] border border-leaf-200 bg-leaf-50 p-8 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-foreground">
            Не знаете, с чего начать?
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-muted-foreground">
            Проведём бесплатный аудит и подберём каналы под вашу задачу и
            бюджет.
          </p>
          <Link
            href="/#contact"
            className={cn(
              buttonVariants({ size: "lg" }),
              "mt-6 h-12 rounded-full bg-lemon-400 px-8 text-base font-semibold text-primary-foreground shadow-lemon hover:bg-lemon-300"
            )}
          >
            Получить консультацию
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </div>
    </main>
  );
}
