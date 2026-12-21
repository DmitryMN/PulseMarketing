"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";

import { LemonLogo } from "@/components/shared/LemonLogo";
import { buttonVariants } from "@/components/ui/button";
import { COMPANY_INFO } from "@/lib/constants";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Главная" },
  { href: "/services", label: "Услуги" },
  { href: "/cases", label: "Кейсы" },
  { href: "/about", label: "О нас" },
  { href: "/contacts", label: "Контакты" },
];

const ctaClassName = cn(
  buttonVariants({ size: "lg" }),
  "h-10 rounded-full bg-lemon-400 px-5 text-sm font-semibold text-primary-foreground shadow-lemon hover:bg-lemon-300"
);

export function SiteHeader() {
  const pathname = usePathname();
  // Меню открыто только для текущего маршрута — при переходе закрывается само
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const isMenuOpen = menuPath === pathname;
  const toggleMenu = () => setMenuPath(isMenuOpen ? null : pathname);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label="Lemony Marketing — на главную"
          className="rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-leaf-500"
        >
          <LemonLogo />
        </Link>

        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Основная навигация"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={cn(
                "rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                isActive(link.href)
                  ? "bg-lemon-100 text-leaf-700"
                  : "text-muted-foreground hover:bg-lemon-50 hover:text-foreground"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={COMPANY_INFO.phoneHref}
            className="inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-leaf-600"
          >
            <Phone className="h-4 w-4 text-leaf-500" />
            {COMPANY_INFO.phone}
          </a>
          <Link href="/#contact" className={ctaClassName}>
            Получить консультацию
          </Link>
        </div>

        <button
          type="button"
          onClick={toggleMenu}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMenuOpen ? "Закрыть меню" : "Открыть меню"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-lemon-50 md:hidden"
        >
          {isMenuOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="border-t border-border/70 bg-background md:hidden"
        >
          <nav
            className="mx-auto flex w-full max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6"
            aria-label="Мобильная навигация"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={cn(
                  "rounded-2xl px-4 py-3 text-base font-medium transition-colors",
                  isActive(link.href)
                    ? "bg-lemon-100 text-leaf-700"
                    : "text-muted-foreground hover:bg-lemon-50 hover:text-foreground"
                )}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={COMPANY_INFO.phoneHref}
              className="mt-2 inline-flex items-center gap-2 rounded-2xl px-4 py-3 text-base font-semibold text-foreground"
            >
              <Phone className="h-5 w-5 text-leaf-500" />
              {COMPANY_INFO.phone}
            </a>
            <Link
              href="/#contact"
              className={cn(ctaClassName, "mt-2 h-12 w-full text-base")}
            >
              Получить консультацию
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
