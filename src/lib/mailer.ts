import nodemailer from "nodemailer";

export type LeadNotification = {
  name: string;
  phone: string;
  email: string;
  company?: string | null;
  message?: string | null;
  source?: string;
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function isMailConfigured(): boolean {
  return Boolean(
    process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASSWORD
  );
}

/**
 * Отправляет уведомление о новой заявке на почту агентства.
 * Если SMTP не настроен — тихо пропускает отправку (заявка уже сохранена в БД).
 */
export async function sendLeadNotification(
  lead: LeadNotification
): Promise<boolean> {
  if (!isMailConfigured()) {
    return false;
  }

  const port = Number(process.env.SMTP_PORT ?? 465);
  const secure = process.env.SMTP_SECURE
    ? process.env.SMTP_SECURE === "true"
    : port === 465;

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASSWORD,
    },
  });

  const from = process.env.SMTP_FROM || process.env.SMTP_USER!;
  const to =
    process.env.LEAD_NOTIFY_EMAIL ||
    process.env.SMTP_FROM ||
    process.env.SMTP_USER!;

  const rows: Array<[string, string]> = [
    ["Имя", lead.name],
    ["Телефон", lead.phone],
    ["Email", lead.email],
  ];

  if (lead.company) rows.push(["Компания", lead.company]);
  if (lead.message) rows.push(["Задача", lead.message]);
  rows.push(["Источник", lead.source ?? "website_form"]);
  rows.push(["Время", new Date().toLocaleString("ru-RU")]);

  const rowsHtml = rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:8px 12px;color:#6b705c;">${escapeHtml(
          label
        )}</td><td style="padding:8px 12px;color:#22271c;font-weight:600;">${escapeHtml(
          value
        )}</td></tr>`
    )
    .join("");

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #fffdf5;">
      <div style="background: #ffd60a; border-radius: 16px 16px 0 0; padding: 20px 24px;">
        <h2 style="margin: 0; color: #2b2a12;">Новая заявка с сайта Lemony Marketing</h2>
      </div>
      <div style="background: #ffffff; border: 1px solid #e8e0c2; border-top: none; border-radius: 0 0 16px 16px; padding: 16px 12px;">
        <table style="width: 100%; border-collapse: collapse;">${rowsHtml}</table>
      </div>
    </div>
  `;

  await transporter.sendMail({
    from,
    to,
    subject: `Новая заявка с сайта Lemony Marketing — ${lead.name.replace(
      /[\r\n]/g,
      " "
    )}`,
    html,
  });

  return true;
}
