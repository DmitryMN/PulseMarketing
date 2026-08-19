import React from "react";
import Link from "next/link";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-lg font-bold gradient-text">PulseMarketing</span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors">
              Главная
            </Link>
            <Link href="/services" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors">
              Услуги
            </Link>
            <Link href="/cases" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors">
              Кейсы
            </Link>
            <Link href="/contacts" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors">
              Контакты
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <a 
              href="tel:+74951234567" 
              className="text-sm font-medium text-neon-blue hover:text-neon-blue/80 transition-colors"
            >
              +7 (495) 123-45-67
            </a>
            <Link 
              href="#contact"
              className="hidden sm:inline-flex items-center justify-center rounded-md bg-neon-blue text-background px-4 py-2 text-sm font-medium hover:bg-neon-blue/90 transition-colors"
            >
              Получить консультацию
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>{children}</main>

      {/* Footer */}
      <footer className="border-t border-border/40 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-bold gradient-text mb-4">PulseMarketing</h3>
              <p className="text-sm text-muted-foreground">
                Маркетинговое агентство полного цикла. Превращаем трафик в прибыль.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white mb-4">Услуги</h4>
              <ul className="space-y-2">
                <li><Link href="/services" className="text-sm text-muted-foreground hover:text-white transition-colors">SEO-оптимизация</Link></li>
                <li><Link href="/services" className="text-sm text-muted-foreground hover:text-white transition-colors">Контекстная реклама</Link></li>
                <li><Link href="/services" className="text-sm text-muted-foreground hover:text-white transition-colors">Таргетированная реклама</Link></li>
                <li><Link href="/services" className="text-sm text-muted-foreground hover:text-white transition-colors">Аналитика</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white mb-4">Компания</h4>
              <ul className="space-y-2">
                <li><Link href="/cases" className="text-sm text-muted-foreground hover:text-white transition-colors">Кейсы</Link></li>
                <li><Link href="/about" className="text-sm text-muted-foreground hover:text-white transition-colors">О нас</Link></li>
                <li><Link href="/contacts" className="text-sm text-muted-foreground hover:text-white transition-colors">Контакты</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white mb-4">Контакты</h4>
              <ul className="space-y-2">
                <li><a href="tel:+74951234567" className="text-sm text-muted-foreground hover:text-white transition-colors">+7 (495) 123-45-67</a></li>
                <li><a href="mailto:hello@pulsemarketing.ru" className="text-sm text-muted-foreground hover:text-white transition-colors">hello@pulsemarketing.ru</a></li>
                <li><p className="text-sm text-muted-foreground">Москва, ул. Тверская, 1</p></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-border/40 text-center text-sm text-muted-foreground">
            © 2026 PulseMarketing. Все права защищены.
          </div>
        </div>
      </footer>
    </div>
  );
}