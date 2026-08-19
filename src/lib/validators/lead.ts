// src/lib/validators/lead.ts
import { z } from "zod";

export const leadFormSchema = z.object({
  name: z
    .string()
    .min(2, "Имя должно содержать минимум 2 символа")
    .max(50, "Имя слишком длинное"),
  email: z.string().email("Некорректный email адрес"),
  phone: z
    .string()
    .regex(
      /^(\+7|8)?[\s\-]?\(?[0-9]{3}\)?[\s\-]?[0-9]{3}[\s\-]?[0-9]{2}[\s\-]?[0-9]{2}$/,
      "Введите корректный номер телефона"
    ),
  company: z.string().optional(),
  budget: z.number().min(10000).max(1000000).optional(),
  message: z
    .string()
    .min(10, "Опишите вашу задачу подробнее")
    .max(1000, "Сообщение слишком длинное")
    .optional(),
});

export type LeadFormData = z.infer<typeof leadFormSchema>;
