"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Sparkles, TrendingUp, Award } from "lucide-react";

interface HeroProps {
  onConsultationClick: () => void;
}

export function Hero({ onConsultationClick }: HeroProps) {
  const scrollToContact = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Фоновые эффекты */}
      <div className="absolute inset-0 gradient-bg" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-blue/20 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-purple/20 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-neon-pink/10 rounded-full blur-3xl" />
      
      <div className="container relative z-10 mx-auto px-4 py-32">
        <div className="text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center px-4 py-2 rounded-full bg-neon-blue/10 text-neon-blue text-sm font-medium mb-6 border border-neon-blue/20">
              <Sparkles className="w-4 h-4 mr-2" />
              Маркетинговое агентство №1 в России
            </span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6"
          >
            Превращаем трафик в{" "}
            <span className="gradient-text neon-text">
              прибыль
            </span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto"
          >
            Комплексный интернет-маркетинг для бизнеса. Гарантируем рост продаж
            или вернем деньги.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
          >
            <Button 
              size="lg" 
              onClick={onConsultationClick}
              className="bg-neon-blue text-background hover:bg-neon-blue/90 text-lg px-8 py-6 cursor-pointer"
            >
              Получить консультацию
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              onClick={() => window.location.href = "/cases"}
              className="border-neon-purple text-neon-purple hover:bg-neon-purple/10 text-lg px-8 py-6 cursor-pointer"
            >
              <Play className="mr-2 h-5 w-5" />
              Смотреть кейсы
            </Button>
          </motion.div>

          {/* Мини-преимущества */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-2xl mx-auto"
          >
            <div className="flex items-center gap-2 text-muted-foreground">
              <TrendingUp className="w-5 h-5 text-neon-green" />
              <span>ROI от 300%</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Award className="w-5 h-5 text-neon-blue" />
              <span>Гарантия результата</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Sparkles className="w-5 h-5 text-neon-purple" />
              <span>7 лет опыта</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}