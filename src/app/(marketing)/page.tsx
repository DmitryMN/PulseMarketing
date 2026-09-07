"use client";

import React, { useState } from "react";
import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
import { RoiCalculator } from "@/components/sections/RoiCalculator";
import { ContactForm } from "@/components/sections/ContactForm";
import { CTA } from "@/components/sections/CTA";
import { ConsultationModal } from "@/components/sections/ConsultationModal";

export default function HomePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <main id="main">
      <Hero onConsultationClick={openModal} />
      <Stats />
      <ServicesPreview />
      <RoiCalculator onConsultationClick={openModal} />
      <CTA onConsultationClick={openModal} />
      <ContactForm />
      
      <ConsultationModal 
        isOpen={isModalOpen} 
        onClose={closeModal} 
      />
    </main>
  );
}