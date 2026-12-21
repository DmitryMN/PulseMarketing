// src/lib/validators/lead.ts
import { z } from "zod";

export const leadFormSchema = z.object({
  name: z
    .string()
    .min(2, "Имя должно содержать минимум 2 символа")
    .max(50, "Имя слишком длинное"),
  email: z.email("Некорректный email адрес"),
  phone: z
    .string()
    .regex(
      /^(\+7|8)?[\s\-]?\(?[0-9]{3}\)?[\s\-]?[0-9]{3}[\s\-]?[0-9]{2}[\s\-]?[0-9]{2}$/,
      "Введите корректный номер телефона"
    ),
  company: z
    .string()
    .max(100, "Название компании слишком длинное")
    .optional(),
  budget: z.number().min(10000).max(1000000).optional(),
  message: z
    .string()
    .max(1000, "Сообщение слишком длинное")
    .refine(
      (value) => value.length === 0 || value.length >= 10,
      "Опишите вашу задачу подробнее"
    )
    .optional(),
});

export type LeadFormData = z.infer<typeof leadFormSchema>;
