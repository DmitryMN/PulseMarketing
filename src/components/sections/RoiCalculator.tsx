"use client";

import React, { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface RoiCalculatorProps {
  onConsultationClick: () => void;
}

const calculatorSchema = z.object({
  monthlyBudget: z.number().min(10000).max(1000000),
  averageCheck: z.number().min(500).max(100000),
});

type CalculatorFormValues = z.infer<typeof calculatorSchema>;

export function RoiCalculator({ onConsultationClick }: RoiCalculatorProps) {
  const [estimatedRevenue, setEstimatedRevenue] = useState(0);
  const [estimatedProfit, setEstimatedProfit] = useState(0);

  const {
    setValue,
    watch,
    formState: { errors },
  } = useForm<CalculatorFormValues>({
    resolver: zodResolver(calculatorSchema),
    defaultValues: {
      monthlyBudget: 100000,
      averageCheck: 5000,
    },
    mode: "onChange",
  });

  const monthlyBudget = watch("monthlyBudget") || 100000;
  const averageCheck = watch("averageCheck") || 5000;

  const calculateResults = useCallback(() => {
    const leadsGenerated = (monthlyBudget / 1000) * 2.5;
    const conversionRate = 0.15;
    const grossRevenue = leadsGenerated * conversionRate * averageCheck;
    const agencyFee = monthlyBudget * 0.2;
    const profit = grossRevenue - monthlyBudget - agencyFee;

    setEstimatedRevenue(Math.round(grossRevenue));
    setEstimatedProfit(Math.round(profit));
  }, [monthlyBudget, averageCheck]);

  useEffect(() => {
    calculateResults();
  }, [calculateResults]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("ru-RU", {
      style: "currency",
      currency: "RUB",
      maximumFractionDigits: 0,
    }).format(value);
  };

  const handleBudgetChange = (value: number) => {
    const safeValue = isNaN(value)
      ? 100000
      : Math.min(Math.max(value, 10000), 1000000);
    setValue("monthlyBudget", safeValue, { shouldValidate: true });
  };

  const handleCheckChange = (value: number) => {
    const safeValue = isNaN(value)
      ? 5000
      : Math.min(Math.max(value, 500), 100000);
    setValue("averageCheck", safeValue, { shouldValidate: true });
  };

  return (
    <section className="py-24 bg-background/50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Рассчитайте ваш{" "}
            <span className="gradient-text">возврат инвестиций</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Передвиньте ползунки, чтобы увидеть, как маркетинг может увеличить вашу прибыль
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="bg-card/50 border border-border/50 rounded-lg p-6 space-y-8">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium text-muted-foreground">
                  Рекламный бюджет в месяц
                </label>
                <span className="text-lg font-semibold text-neon-blue">
                  {formatCurrency(monthlyBudget)}
                </span>
              </div>
              <input
                type="range"
                min={10000}
                max={500000}
                step={5000}
                value={monthlyBudget}
                onChange={(e) => handleBudgetChange(Number(e.target.value))}
                className="w-full h-2 bg-border rounded-lg appearance-none cursor-pointer accent-neon-blue"
              />
              <Input
                type="number"
                value={monthlyBudget}
                onChange={(e) => handleBudgetChange(Number(e.target.value))}
                className="bg-background"
                min={10000}
                max={1000000}
              />
              {errors.monthlyBudget && (
                <p className="text-red-500 text-sm">
                  {errors.monthlyBudget.message}
                </p>
              )}
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium text-muted-foreground">
                  Средний чек
                </label>
                <span className="text-lg font-semibold text-neon-purple">
                  {formatCurrency(averageCheck)}
                </span>
              </div>
              <input
                type="range"
                min={500}
                max={50000}
                step={500}
                value={averageCheck}
                onChange={(e) => handleCheckChange(Number(e.target.value))}
                className="w-full h-2 bg-border rounded-lg appearance-none cursor-pointer accent-neon-purple"
              />
              <Input
                type="number"
                value={averageCheck}
                onChange={(e) => handleCheckChange(Number(e.target.value))}
                className="bg-background"
                min={500}
                max={100000}
              />
              {errors.averageCheck && (
                <p className="text-red-500 text-sm">
                  {errors.averageCheck.message}
                </p>
              )}
            </div>
          </div>

          <div className="bg-gradient-to-br from-card to-card/50 border border-neon-blue/30 rounded-lg p-6 space-y-6">
            <div className="text-center">
              <p className="text-sm font-medium text-muted-foreground">
                Прогнозируемая выручка
              </p>
              <AnimatePresence mode="wait">
                <motion.p
                  key={estimatedRevenue}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.4 }}
                  className="text-5xl font-bold gradient-text mt-2"
                >
                  {formatCurrency(estimatedRevenue)}
                </motion.p>
              </AnimatePresence>
            </div>

            <div className="h-px bg-border" />

            <div className="text-center">
              <p className="text-sm font-medium text-muted-foreground">
                Чистая прибыль
              </p>
              <AnimatePresence mode="wait">
                <motion.p
                  key={estimatedProfit}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.4 }}
                  className="text-4xl font-bold text-neon-green mt-2"
                >
                  {formatCurrency(estimatedProfit)}
                </motion.p>
              </AnimatePresence>
            </div>

            <div className="h-px bg-border" />

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">ROI</p>
                <p className="text-xl font-semibold text-white">
                  {estimatedProfit > 0
                    ? Math.round(
                        (estimatedProfit / (monthlyBudget * 1.2)) * 100
                      )
                    : 0}
                  %
                </p>
              </div>
              <div>
                <p className="text-muted-foreground">Окупаемость</p>
                <p className="text-xl font-semibold text-white">
                  {estimatedProfit > 0
                    ? `${Math.ceil(
                        (monthlyBudget * 1.2) / (estimatedProfit / 30)
                      )} дней`
                    : "∞"}
                </p>
              </div>
            </div>

            <Button
              className="w-full bg-gradient-to-r from-neon-blue to-neon-purple text-white hover:opacity-90 cursor-pointer"
              onClick={onConsultationClick}
            >
              Получить точный расчет
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}