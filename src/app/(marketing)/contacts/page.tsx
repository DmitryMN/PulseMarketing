import React from "react";
import { ContactForm } from "@/components/sections/ContactForm";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function ContactsPage() {
  return (
    <main className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Наши <span className="gradient-text">контакты</span>
          </h1>
          <p className="text-xl text-muted-foreground">
            Свяжитесь с нами удобным способом
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto mb-16">
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-neon-blue/10 border border-neon-blue/20 flex items-center justify-center shrink-0">
                <Phone className="w-6 h-6 text-neon-blue" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-1">Телефон</h3>
                <a href="tel:+74951234567" className="text-muted-foreground hover:text-neon-blue transition-colors">
                  +7 (495) 123-45-67
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-neon-purple/10 border border-neon-purple/20 flex items-center justify-center shrink-0">
                <Mail className="w-6 h-6 text-neon-purple" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-1">Email</h3>
                <a href="mailto:hello@pulsemarketing.ru" className="text-muted-foreground hover:text-neon-purple transition-colors">
                  hello@pulsemarketing.ru
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-neon-pink/10 border border-neon-pink/20 flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6 text-neon-pink" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-1">Адрес</h3>
                <p className="text-muted-foreground">
                  Москва, ул. Тверская, 1
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-neon-green/10 border border-neon-green/20 flex items-center justify-center shrink-0">
                <Clock className="w-6 h-6 text-neon-green" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-1">Режим работы</h3>
                <p className="text-muted-foreground">
                  Пн-Пт: 9:00 - 19:00
                </p>
              </div>
            </div>
          </div>

          <div className="bg-card/30 border border-border/50 rounded-lg p-8">
            <h2 className="text-2xl font-semibold text-white mb-4">
              Быстрая связь
            </h2>
            <p className="text-muted-foreground mb-6">
              Оставьте заявку, и мы перезвоним в течение 15 минут
            </p>
            <ContactForm />
          </div>
        </div>
      </div>
    </main>
  );
}