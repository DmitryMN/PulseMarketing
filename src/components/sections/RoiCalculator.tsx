"use client";

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calculator, Citrus, TrendingUp } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatCurrency } from "@/lib/utils";

interface RoiCalculatorProps {
  onConsultationClick: () => void;
}

const BUDGET_MIN = 10_000;
const BUDGET_MAX = 1_000_000;
const BUDGET_STEP = 5_000;
const CHECK_MIN = 500;
const CHECK_MAX = 100_000;
const CHECK_STEP = 500;

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function sanitizeDigits(value: string) {
  return value.replace(/\D/g, "").slice(0, 9);
}

export function RoiCalculator({ onConsultationClick }: RoiCalculatorProps) {
  const [budgetInput, setBudgetInput] = useState(String(100_000));
  const [checkInput, setCheckInput] = useState(String(5_000));

  const monthlyBudget = clamp(
    Number(budgetInput) || BUDGET_MIN,
    BUDGET_MIN,
    BUDGET_MAX
  );
  const averageCheck = clamp(
    Number(checkInput) || CHECK_MIN,
    CHECK_MIN,
    CHECK_MAX
  );

  const results = useMemo(() => {
    const leadsGenerated = (monthlyBudget / 1000) * 2.5;
    const conversionRate = 0.15;
    const grossRevenue = leadsGenerated * conversionRate * averageCheck;
    const agencyFee = monthlyBudget * 0.2;
    const profit = grossRevenue - monthlyBudget - agencyFee;
    const roi =
      profit > 0 ? Math.round((profit / (monthlyBudget * 1.2)) * 100) : 0;
    const paybackDays =
      profit > 0 ? Math.ceil((monthlyBudget * 1.2) / (profit / 30)) : null;

    return {
      revenue: Math.round(grossRevenue),
      profit: Math.round(profit),
      roi,
      paybackDays,
    };
  }, [monthlyBudget, averageCheck]);

  return (
    <section className="relative overflow-hidden bg-muted/50 py-24">
      <div className="citrus-dots pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-leaf-200 bg-leaf-50 px-4 py-1.5 text-sm font-medium text-leaf-700">
            <Calculator className="h-4 w-4 text-lemon-500" />
            Калькулятор окупаемости
          </span>
          <h2 className="mt-4 text-balance text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            Рассчитайте ваш{" "}
            <span className="lemon-text">возврат инвестиций</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Передвиньте ползунки, чтобы увидеть, как маркетинг может увеличить
            вашу прибыль
          </p>
        </motion.div>

        <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-2">
          <div className="space-y-8 rounded-[2rem] border border-border/70 bg-card p-6 shadow-card sm:p-8">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <label
                  htmlFor="monthly-budget"
                  className="text-sm font-medium text-muted-foreground"
                >
                  Рекламный бюджет в месяц
                </label>
                <span className="font-display text-lg font-semibold text-leaf-700">
                  {formatCurrency(monthlyBudget)}
                </span>
              </div>
              <input
                type="range"
                min={BUDGET_MIN}
                max={BUDGET_MAX}
                step={BUDGET_STEP}
                value={monthlyBudget}
                onChange={(event) => setBudgetInput(event.target.value)}
                aria-label="Рекламный бюджет в месяц"
                className="h-2 w-full cursor-pointer appearance-none rounded-full bg-lemon-100 accent-lemon-500"
              />
              <Input
                id="monthly-budget"
                type="text"
                inputMode="numeric"
                value={budgetInput}
                onChange={(event) =>
                  setBudgetInput(sanitizeDigits(event.target.value))
                }
                onBlur={() => setBudgetInput(String(monthlyBudget))}
                className="h-11 rounded-xl bg-background focus-visible:ring-lemon-400"
              />
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <label
                  htmlFor="average-check"
                  className="text-sm font-medium text-muted-foreground"
                >
                  Средний чек
                </label>
                <span className="font-display text-lg font-semibold text-leaf-700">
                  {formatCurrency(averageCheck)}
                </span>
              </div>
              <input
                type="range"
                min={CHECK_MIN}
                max={CHECK_MAX}
                step={CHECK_STEP}
                value={averageCheck}
                onChange={(event) => setCheckInput(event.target.value)}
                aria-label="Средний чек"
                className="h-2 w-full cursor-pointer appearance-none rounded-full bg-leaf-100 accent-leaf-500"
              />
              <Input
                id="average-check"
                type="text"
                inputMode="numeric"
                value={checkInput}
                onChange={(event) =>
                  setCheckInput(sanitizeDigits(event.target.value))
                }
                onBlur={() => setCheckInput(String(averageCheck))}
                className="h-11 rounded-xl bg-background focus-visible:ring-leaf-400"
              />
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] lemon-gradient-strong p-6 shadow-lemon-lg sm:p-8">
            <Citrus className="absolute -right-6 -top-6 h-28 w-28 text-lemon-50/60" />
            <div className="relative space-y-6">
              <div>
                <p className="flex items-center gap-2 text-sm font-medium text-foreground/70">
                  <TrendingUp className="h-4 w-4" />
                  Прогнозируемая выручка
                </p>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={results.revenue}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="mt-2 font-display text-4xl font-bold text-foreground md:text-5xl"
                  >
                    {formatCurrency(results.revenue)}
                  </motion.p>
                </AnimatePresence>
              </div>

              <div className="h-px bg-foreground/15" />

              <div>
                <p className="text-sm font-medium text-foreground/70">
                  Чистая прибыль
                </p>
                <p className="mt-2 font-display text-3xl font-bold text-leaf-800 md:text-4xl">
                  {formatCurrency(results.profit)}
                </p>
              </div>

              <div className="h-px bg-foreground/15" />

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-foreground/70">ROI</p>
                  <p className="mt-1 text-xl font-semibold text-foreground">
                    {results.roi}%
                  </p>
                </div>
                <div>
                  <p className="text-foreground/70">Окупаемость</p>
                  <p className="mt-1 text-xl font-semibold text-foreground">
                    {results.paybackDays
                      ? `${results.paybackDays} дней`
                      : "∞"}
                  </p>
                </div>
              </div>

              <Button
                onClick={onConsultationClick}
                className="h-12 w-full cursor-pointer rounded-full bg-foreground text-base font-semibold text-background hover:bg-foreground/90"
              >
                Получить точный расчет
              </Button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
