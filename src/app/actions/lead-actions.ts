// src/app/actions/lead-actions.ts
"use server";

import { headers } from "next/headers";
import { z } from "zod";

import { sendLeadNotification } from "@/lib/mailer";
import { prisma } from "@/lib/prisma";
import { leadFormSchema, type LeadFormData } from "@/lib/validators/lead";

type LeadActionResult = {
  success: boolean;
  message: string;
  leadId?: string;
  errors?: Record<string, string[] | undefined>;
};

// Простой rate limiter на основе Map (для production лучше использовать Redis)
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000; // 1 час
const MAX_REQUESTS_PER_WINDOW = 5;

type RateLimitEntry = { count: number; resetTime: number };

const globalForRateLimit = globalThis as unknown as {
  leadRateLimit?: Map<string, RateLimitEntry>;
};
const rateLimitMap = (globalForRateLimit.leadRateLimit ??=
  new Map<string, RateLimitEntry>());

function checkRateLimit(ip: string): boolean {
  const now = Date.now();

  // Периодически чистим устаревшие записи, чтобы карта не росла бесконечно
  if (rateLimitMap.size > 500) {
    for (const [key, entry] of rateLimitMap) {
      if (now > entry.resetTime) {
        rateLimitMap.delete(key);
      }
    }
  }

  const userLimit = rateLimitMap.get(ip);

  if (!userLimit || now > userLimit.resetTime) {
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
  formData: LeadFormData,
  source = "website_form"
): Promise<LeadActionResult> {
  // 1. Rate Limiting
  const headersList = await headers();
  const forwardedFor = headersList.get("x-forwarded-for");
  const ip =
    forwardedFor?.split(",")[0]?.trim() ||
    headersList.get("x-real-ip") ||
    "unknown";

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
      errors: z.flattenError(validationResult.error).fieldErrors,
    };
  }

  const { name, email, phone, company, budget, message } =
    validationResult.data;
  const normalizedSource = source.slice(0, 64);

  try {
    // 3. Запись в базу данных через Prisma
    const lead = await prisma.lead.create({
      data: {
        name,
        email,
        phone,
        company: company || null,
        budget: budget ?? null,
        message: message || null,
        status: "NEW",
        source: normalizedSource,
      },
    });

    // 4. Уведомление на почту (не критично для успеха заявки)
    try {
      await sendLeadNotification({
        name,
        email,
        phone,
        company,
        message,
        source: normalizedSource,
      });
    } catch (mailError) {
      console.error("Ошибка отправки уведомления о лиде:", mailError);
    }

    return {
      success: true,
      message:
        "Заявка успешно отправлена! Мы свяжемся с вами в течение 15 минут.",
      leadId: lead.id,
    };
  } catch (error) {
    console.error("Ошибка создания лида:", error);

    return {
      success: false,
      message: "Произошла ошибка сервера. Пожалуйста, попробуйте позже.",
    };
  }
}
