// src/app/actions/lead-actions.ts
"use server";

import { prisma } from "@/lib/prisma";
import { leadFormSchema, LeadFormData } from "@/lib/validators/lead";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";

type LeadActionResult = {
  success: boolean;
  message: string;
  leadId?: string;
  errors?: Record<string, string[]>;
};

// Простой rate limiter на основе Map (для production лучше использовать Redis)
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000; // 1 час
const MAX_REQUESTS_PER_WINDOW = 5;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const userLimit = rateLimitMap.get(ip);

  if (!userLimit) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }

  if (now > userLimit.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }

  if (userLimit.count >= MAX_REQUESTS_PER_WINDOW) {
    return false;
  }

  userLimit.count += 1;
  return true;
}

export async function createLead(
  formData: LeadFormData
): Promise<LeadActionResult> {
  // 1. Rate Limiting
  const headersList = await headers();
  const forwardedFor = headersList.get("x-forwarded-for");
  const ip = forwardedFor?.split(",")[0] ?? "unknown";

  if (!checkRateLimit(ip)) {
    return {
      success: false,
      message: "Слишком много запросов. Пожалуйста, попробуйте позже.",
    };
  }

  // 2. Серверная валидация
  const validationResult = leadFormSchema.safeParse(formData);

  if (!validationResult.success) {
    return {
      success: false,
      message: "Данные формы некорректны",
      errors: validationResult.error.flatten().fieldErrors,
    };
  }

  const { name, email, phone, company, budget, message } = validationResult.data;

  try {
    // 3. Запись в базу данных через Prisma
    const lead = await prisma.lead.create({
      data: {
        name,
        email,
        phone,
        company: company || null,
        budget: budget || null,
        message: message || null,
        status: "NEW",
        source: "roi_calculator_consultation",
      },
    });

    // 4. Перевалидация кеша (если есть админ-панель)
    revalidatePath("/admin/leads");

    return {
      success: true,
      message: "Заявка успешно отправлена! Мы свяжемся с вами в течение 15 минут.",
      leadId: lead.id,
    };
  } catch (error) {
    console.error("Ошибка создания лида:", error);

    // Проверка на уникальность email (если нужно)
    if (
      error instanceof Error &&
      error.message.includes("Unique constraint failed")
    ) {
      return {
        success: false,
        message: "Вы уже оставляли заявку. Мы скоро свяжемся с вами!",
      };
    }

    return {
      success: false,
      message: "Произошла ошибка сервера. Пожалуйста, попробуйте позже.",
    };
  }
}