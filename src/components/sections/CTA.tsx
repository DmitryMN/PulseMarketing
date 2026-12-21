"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, PhoneCall } from "lucide-react";

import { LemonPattern } from "@/components/shared/LemonPattern";
import { LemonSlice } from "@/components/shared/LemonSlice";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface CTAProps {
  onConsultationClick: () => void;
}

export function CTA({ onConsultationClick }: CTAProps) {
  return (
    <section className="relative overflow-hidden py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2.5rem] lemon-gradient-strong px-6 py-16 text-center shadow-lemon-lg sm:px-12">
          <LemonPattern
            patternId="cta-lemon-pattern"
            className="pointer-events-none absolute inset-0 text-leaf-700 opacity-25"
          />
          <LemonSlice className="pointer-events-none absolute -left-10 -top-10 h-40 w-40 rotate-12 opacity-80" />
          <LemonSlice
            variant="half"
            className="pointer-events-none absolute -bottom-10 -right-8 h-44 w-44 -rotate-12 opacity-70"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative z-10 mx-auto max-w-3xl"
          >
            <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Готовы выжать максимум из маркетинга?
            </h2>
            <p className="mt-4 text-balance text-lg text-foreground/80">
              Получите бесплатную консультацию и план продвижения для вашего
              бизнеса
            </p>
            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <Button
                size="lg"
                onClick={onConsultationClick}
                className="h-12 cursor-pointer rounded-full bg-foreground px-8 text-base font-semibold text-background hover:bg-foreground/90"
              >
                <PhoneCall className="mr-2 h-5 w-5" />
                Получить консультацию
              </Button>
              <Link
                href="/cases"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-12 rounded-full border-foreground/30 bg-transparent px-8 text-base font-semibold text-foreground hover:bg-foreground/10 hover:text-foreground"
                )}
              >
                Смотреть кейсы
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
