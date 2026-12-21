"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Citrus,
  Play,
  Sparkles,
  TrendingUp,
} from "lucide-react";

import { LemonSlice } from "@/components/shared/LemonSlice";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface HeroProps {
  onConsultationClick: () => void;
}

const HIGHLIGHTS = [
  { icon: TrendingUp, label: "ROI от 300%", className: "text-leaf-600" },
  { icon: Award, label: "Гарантия результата", className: "text-lemon-600" },
  { icon: Sparkles, label: "7 лет опыта", className: "text-zest-500" },
];

export function Hero({ onConsultationClick }: HeroProps) {
  return (
    <section className="relative flex min-h-[88vh] items-center justify-center overflow-hidden">
      {/* Фон */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 -top-24 h-96 w-96 animate-lemon-pulse rounded-full bg-lemon-200/70 blur-3xl" />
        <div className="absolute -right-20 top-1/3 h-[28rem] w-[28rem] animate-lemon-pulse rounded-full bg-leaf-200/60 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-zest-200/50 blur-3xl" />
        <div className="citrus-dots absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      </div>

      {/* Парящие дольки лимона */}
      <LemonSlice className="absolute right-[6%] top-24 hidden h-28 w-28 animate-float opacity-90 lg:block" />
      <LemonSlice
        variant="half"
        className="absolute bottom-24 left-[5%] hidden h-20 w-20 animate-float-slow opacity-80 lg:block"
      />
      <LemonSlice className="absolute left-[16%] top-40 hidden h-12 w-12 animate-float-slow opacity-70 xl:block" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-28 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-leaf-200 bg-leaf-50 px-4 py-1.5 text-sm font-medium text-leaf-700">
              <Citrus className="h-4 w-4 text-lemon-500" />
              Свежий подход к маркетингу
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 text-balance text-4xl font-bold tracking-tight text-foreground md:text-6xl lg:text-7xl"
          >
            Превращаем трафик в <span className="lemon-text">прибыль</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mx-auto mt-6 max-w-2xl text-balance text-lg text-muted-foreground md:text-xl"
          >
            Комплексный интернет-маркетинг для бизнеса. Выжимаем максимум из
            вашего бюджета и гарантируем рост продаж — или вернём деньги.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-10 flex flex-col justify-center gap-4 sm:flex-row"
          >
            <Button
              size="lg"
              onClick={onConsultationClick}
              className="h-12 cursor-pointer rounded-full bg-lemon-400 px-8 text-base font-semibold text-primary-foreground shadow-lemon hover:bg-lemon-300"
            >
              Получить консультацию
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Link
              href="/cases"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-12 rounded-full border-leaf-300 bg-transparent px-8 text-base font-semibold text-leaf-700 hover:bg-leaf-50 hover:text-leaf-800"
              )}
            >
              <Play className="mr-2 h-5 w-5" />
              Смотреть кейсы
            </Link>
          </motion.div>

          {/* Мини-преимущества */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mx-auto mt-12 grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3"
          >
            {HIGHLIGHTS.map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-center gap-2 rounded-2xl border border-border/70 bg-card/80 px-4 py-3 text-sm font-medium text-foreground shadow-card backdrop-blur"
              >
                <item.icon className={cn("h-5 w-5 shrink-0", item.className)} />
                {item.label}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
