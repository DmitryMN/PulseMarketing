"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";

import { createLead } from "@/app/actions/lead-actions";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { leadFormSchema, type LeadFormData } from "@/lib/validators/lead";
import { cn } from "@/lib/utils";

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const fieldClassName =
  "h-11 rounded-xl border-input bg-background focus-visible:ring-lemon-400";

export function ConsultationModal({
  isOpen,
  onClose,
}: ConsultationModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LeadFormData>({
    resolver: zodResolver(leadFormSchema),
    defaultValues: { name: "", phone: "", email: "", company: "", message: "" },
  });

  useEffect(() => {
    if (!success) return;

    const timer = setTimeout(() => {
      setSuccess(false);
      reset();
      onClose();
    }, 2200);

    return () => clearTimeout(timer);
  }, [success, onClose, reset]);

  const handleOpenChange = (open: boolean) => {
    if (open || isSubmitting) return;
    setSuccess(false);
    setSubmitError("");
    reset();
    onClose();
  };

  const onSubmit = async (data: LeadFormData) => {
    setIsSubmitting(true);
    setSubmitError("");

    try {
      const result = await createLead(data, "consultation_modal");

      if (result.success) {
        setSuccess(true);
      } else {
        setSubmitError(result.message);
      }
    } catch {
      setSubmitError("Ошибка отправки. Попробуйте позже.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-md gap-0 overflow-hidden rounded-[2rem] border border-border/70 bg-card p-0 ring-0 shadow-lemon-lg sm:max-w-md">
        <div className="relative overflow-hidden lemon-gradient px-6 pb-6 pt-8">
          <div className="citrus-dots pointer-events-none absolute inset-0 opacity-40" />
          <DialogHeader className="relative pr-8">
            <DialogTitle className="text-2xl font-bold text-foreground">
              {success ? (
                "Заявка отправлена!"
              ) : (
                <>
                  Получить <span className="lemon-text">консультацию</span>
                </>
              )}
            </DialogTitle>
            <DialogDescription className="text-foreground/75">
              {success
                ? "Мы свяжемся с вами в ближайшее время"
                : "Оставьте контакты, и мы перезвоним в течение 15 минут"}
            </DialogDescription>
          </DialogHeader>
        </div>

        <div className="px-6 py-6">
          {success ? (
            <div className="flex flex-col items-center py-6 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-leaf-200 bg-leaf-50">
                <CheckCircle2 className="h-8 w-8 text-leaf-600" />
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                Спасибо! Менеджер Lemony Marketing уже готовит ответ.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-4"
              noValidate
            >
              <div className="space-y-2">
                <Label htmlFor="modal-name">Имя *</Label>
                <Input
                  id="modal-name"
                  placeholder="Ваше имя"
                  autoComplete="name"
                  aria-invalid={errors.name ? true : undefined}
                  className={cn(
                    fieldClassName,
                    errors.name &&
                      "border-destructive focus-visible:ring-destructive"
                  )}
                  {...register("name")}
                />
                {errors.name && (
                  <p className="text-sm text-destructive">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="modal-phone">Телефон *</Label>
                <Input
                  id="modal-phone"
                  type="tel"
                  placeholder="+7 (999) 123-45-67"
                  autoComplete="tel"
                  aria-invalid={errors.phone ? true : undefined}
                  className={cn(
                    fieldClassName,
                    errors.phone &&
                      "border-destructive focus-visible:ring-destructive"
                  )}
                  {...register("phone")}
                />
                {errors.phone && (
                  <p className="text-sm text-destructive">
                    {errors.phone.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="modal-email">Email *</Label>
                <Input
                  id="modal-email"
                  type="email"
                  placeholder="your@email.com"
                  autoComplete="email"
                  aria-invalid={errors.email ? true : undefined}
                  className={cn(
                    fieldClassName,
                    errors.email &&
                      "border-destructive focus-visible:ring-destructive"
                  )}
                  {...register("email")}
                />
                {errors.email && (
                  <p className="text-sm text-destructive">
                    {errors.email.message}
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
            </form>

          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
