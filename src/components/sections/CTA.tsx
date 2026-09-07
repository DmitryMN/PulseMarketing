"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, PhoneCall } from "lucide-react";

interface CTAProps {
  onConsultationClick: () => void;
}

export function CTA({ onConsultationClick }: CTAProps) {
  const scrollToContact = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="py-20 gradient-bg relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-neon-blue/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-neon-purple/10 rounded-full blur-3xl" />
      
      <div className="container relative z-10 mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Готовы увеличить продажи?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Получите бесплатную консультацию и план продвижения для вашего бизнеса
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              onClick={onConsultationClick}
              className="bg-gradient-to-r from-neon-blue to-neon-purple text-white hover:opacity-90 text-lg px-12 py-6 cursor-pointer"
            >
              <PhoneCall className="mr-2 h-5 w-5" />
              Получить консультацию
            </Button>
            <Button 
              size="lg"
              variant="outline"
              onClick={() => window.location.href = "/cases"}
              className="border-white/20 text-white hover:bg-white/10 text-lg px-12 py-6 cursor-pointer"
            >
              Смотреть кейсы
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}