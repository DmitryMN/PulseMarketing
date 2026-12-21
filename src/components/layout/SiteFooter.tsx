import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

import { LemonLogo } from "@/components/shared/LemonLogo";
import { LemonSlice } from "@/components/shared/LemonSlice";
import { COMPANY_INFO, SERVICES } from "@/lib/constants";

const COMPANY_LINKS = [
  { href: "/cases", label: "Кейсы" },
  { href: "/about", label: "О нас" },
  { href: "/contacts", label: "Контакты" },
];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-border/70 bg-card">
      <LemonSlice
        className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 opacity-20"
        variant="slice"
      />
      <div className="relative mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="inline-flex">
              <LemonLogo />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Маркетинговое агентство полного цикла. Свежий взгляд на
              продвижение — превращаем трафик в прибыль.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={COMPANY_INFO.social.telegram}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-leaf-300 hover:bg-leaf-50 hover:text-leaf-700"
              >
                Telegram
              </a>
              <a
                href={COMPANY_INFO.social.vk}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-leaf-300 hover:bg-leaf-50 hover:text-leaf-700"
              >
                VK
              </a>
              <a
                href={COMPANY_INFO.social.youtube}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-leaf-300 hover:bg-leaf-50 hover:text-leaf-700"
              >
                YouTube
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground">Услуги</h4>
            <ul className="mt-4 space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.id}`}
                    className="text-sm text-muted-foreground transition-colors hover:text-leaf-700"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground">Компания</h4>
            <ul className="mt-4 space-y-2.5">
              {COMPANY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-leaf-700"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground">Контакты</h4>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-leaf-700"
                >
                  <Phone className="h-4 w-4 text-leaf-500" />
                  {COMPANY_INFO.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-leaf-700"
                >
                  <Mail className="h-4 w-4 text-leaf-500" />
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li className="inline-flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-leaf-500" />
                {COMPANY_INFO.address}
              </li>
              <li className="text-sm text-muted-foreground">
                {COMPANY_INFO.workingHours}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border/70 pt-6 text-sm text-muted-foreground sm:flex-row">
          <p>© 2026 Lemony Marketing. Все права защищены.</p>
          <p>Маркетинг со вкусом лимона 🍋</p>
        </div>
      </div>
    </footer>
  );
}
