import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

import { ContactForm } from "@/components/sections/ContactForm";
import { COMPANY_INFO } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Контакты",
  description:
    "Свяжитесь с Lemony Marketing: телефон, email, адрес офиса в Москве и форма обратной связи. Ответим в течение 15 минут.",
};

const contactItems = [
  {
    icon: Phone,
    title: "Телефон",
    value: COMPANY_INFO.phone,
    href: COMPANY_INFO.phoneHref,
    chip: "border-lemon-200 bg-lemon-100 text-lemon-700",
  },
  {
    icon: Mail,
    title: "Email",
    value: COMPANY_INFO.email,
    href: `mailto:${COMPANY_INFO.email}`,
    chip: "border-leaf-200 bg-leaf-100 text-leaf-700",
  },
  {
    icon: MapPin,
    title: "Адрес",
    value: COMPANY_INFO.address,
    chip: "border-zest-200 bg-zest-100 text-zest-600",
  },
  {
    icon: Clock,
    title: "Режим работы",
    value: COMPANY_INFO.workingHours,
    chip: "border-leaf-200 bg-leaf-100 text-leaf-700",
  },
];

export default function ContactsPage() {
  return (
    <main id="main" className="relative overflow-hidden py-20">
      <div className="citrus-dots pointer-events-none absolute inset-0 opacity-30" />
      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            Наши <span className="lemon-text">контакты</span>
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Свяжитесь с нами удобным способом
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-2">
          <div className="space-y-4">
            {contactItems.map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-4 rounded-3xl border border-border/70 bg-card p-5 shadow-card"
              >
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${item.chip}`}
                >
                  <item.icon className="h-6 w-6" />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-foreground">
                    {item.title}
                  </h2>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="mt-1 inline-block text-muted-foreground transition-colors hover:text-leaf-700"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="mt-1 text-muted-foreground">{item.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-[2rem] border border-border/70 bg-card p-6 shadow-lemon sm:p-8">
            <h2 className="text-2xl font-bold tracking-tight text-foreground">
              Быстрая связь
            </h2>
            <p className="mt-2 text-muted-foreground">
              Оставьте заявку, и мы перезвоним в течение 15 минут
            </p>
            <div className="mt-6">
              <ContactForm source="contacts_page" compact />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
