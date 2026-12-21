"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Citrus, Loader2, Send } from "lucide-react";

import { createLead } from "@/app/actions/lead-actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { leadFormSchema, type LeadFormData } from "@/lib/validators/lead";
import { cn } from "@/lib/utils";

interface ContactFormProps {
  source?: string;
  /** Только карточка формы — для встраивания на страницу контактов */
  compact?: boolean;
}

const BENEFITS = [
  "Разберём ваш сайт и рекламные каналы",
  "Посчитаем потенциал роста и стоимость лида",
  "Предложим план продвижения с прогнозом ROI",
];

const fieldClassName =
  "h-11 rounded-xl border-input bg-background focus-visible:ring-lemon-400";

export function ContactForm({
  source = "contact_form",
  compact = false,
}: ContactFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<LeadFormData>({
    resolver: zodResolver(leadFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      message: "",
    },
  });

  const onSubmit = async (data: LeadFormData) => {
    setIsSubmitting(true);
    setSubmitSuccess(false);
    setSubmitError("");

    try {
      const result = await createLead(data, source);

      if (result.success) {
        setSubmitSuccess(true);
        reset();
      } else {
        setSubmitError(result.message);
      }
    } catch {
      setSubmitError("Произошла ошибка. Попробуйте позже.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const formContent = (
    <>
      {submitSuccess ? (
        <div className="flex flex-col items-center py-10 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full border border-leaf-200 bg-leaf-50">
            <CheckCircle2 className="h-8 w-8 text-leaf-600" />
          </div>
          <h3 className="mt-4 text-2xl font-bold text-foreground">
            Заявка отправлена!
          </h3>
          <p className="mt-2 text-muted-foreground">
            Мы свяжемся с вами в течение 15 минут.
          </p>
          <Button
            variant="outline"
            onClick={() => setSubmitSuccess(false)}
            className="mt-6 cursor-pointer rounded-full border-leaf-300 text-leaf-700 hover:bg-leaf-50 hover:text-leaf-800"
          >
            Отправить ещё одну
          </Button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-4"
          noValidate
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="lead-name">Имя *</Label>
              <Input
                id="lead-name"
                placeholder="Ваше имя"
                autoComplete="name"
                aria-invalid={errors.name ? true : undefined}
                className={cn(
                  fieldClassName,
                  errors.name && "border-destructive focus-visible:ring-destructive"
                )}
                {...register("name")}
              />
              {errors.name && (
                <p className="text-sm text-destructive">{errors.name.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="lead-phone">Телефон *</Label>
              <Input
                id="lead-phone"
                type="tel"
                placeholder="+7 (999) 123-45-67"
                autoComplete="tel"
                aria-invalid={errors.phone ? true : undefined}
                className={cn(
                  fieldClassName,
                  errors.phone && "border-destructive focus-visible:ring-destructive"
                )}
                {...register("phone")}
              />
              {errors.phone && (
                <p className="text-sm text-destructive">{errors.phone.message}</p>
              )}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="lead-email">Email *</Label>
              <Input
                id="lead-email"
                type="email"
                placeholder="your@email.com"
                autoComplete="email"
                aria-invalid={errors.email ? true : undefined}
                className={cn(
                  fieldClassName,
                  errors.email && "border-destructive focus-visible:ring-destructive"
                )}
                {...register("email")}
              />
              {errors.email && (
                <p className="text-sm text-destructive">{errors.email.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="lead-company">Компания</Label>
              <Input
                id="lead-company"
                placeholder="Название компании"
                autoComplete="organization"
                className={fieldClassName}
                {...register("company")}
              />
              {errors.company && (
                <p className="text-sm text-destructive">
                  {errors.company.message}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="lead-message">Задача</Label>
            <Textarea
              id="lead-message"
              rows={4}
              placeholder="Коротко опишите задачу: что продвигаем и какой результат нужен"
              aria-invalid={errors.message ? true : undefined}
              className="min-h-28 rounded-xl border-input bg-background focus-visible:ring-lemon-400"
              {...register("message")}
            />
            {errors.message && (
              <p className="text-sm text-destructive">
                {errors.message.message}
              </p>
            )}
          </div>

          {submitError && (
            <div
              role="alert"
              className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive"
            >
              {submitError}
            </div>
          )}

          <Button
            type="submit"
            disabled={isSubmitting}
            className="h-12 w-full cursor-pointer rounded-full bg-lemon-400 text-base font-semibold text-primary-foreground shadow-lemon hover:bg-lemon-300 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Отправка...
              </>
            ) : (
              <>
                <Send className="mr-2 h-5 w-5" />
                Отправить заявку
              </>
            )}
          </Button>
          <p className="text-center text-xs text-muted-foreground">
            Нажимая кнопку, вы соглашаетесь на обработку персональных данных
          </p>
        </form>
      )}
    </>
  );

  if (compact) {
    return formContent;
  }

  const formCard = (
    <div className="rounded-[2rem] border border-border/70 bg-card p-6 shadow-lemon sm:p-8">
      {formContent}
    </div>
  );

  return (
    <section id="contact" className="relative overflow-hidden py-24">
      <div className="citrus-dots pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto grid w-full max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:px-8">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-lemon-200 bg-lemon-100 px-4 py-1.5 text-sm font-medium text-lemon-700">
            <Citrus className="h-4 w-4 text-leaf-500" />
            Бесплатная консультация
          </span>
          <h2 className="mt-5 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Расскажите о задаче —{" "}
            <span className="lemon-text">предложим решение</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Оставьте заявку, и мы свяжемся с вами в течение 15 минут. Без
            навязчивых звонков и обязательств.
          </p>
          <ul className="mt-6 space-y-3">
            {BENEFITS.map((benefit) => (
              <li
                key={benefit}
                className="flex items-start gap-3 text-muted-foreground"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-leaf-500" />
                {benefit}
              </li>
            ))}
          </ul>
        </div>

        {formCard}
      </div>
    </section>
  );
}
