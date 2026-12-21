"use client";

import React, { useState } from "react";

import { CTA } from "@/components/sections/CTA";
import { ConsultationModal } from "@/components/sections/ConsultationModal";
import { ContactForm } from "@/components/sections/ContactForm";
import { Hero } from "@/components/sections/Hero";
import { RoiCalculator } from "@/components/sections/RoiCalculator";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
import { Stats } from "@/components/sections/Stats";

export function HomeContent() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <>
      <Hero onConsultationClick={openModal} />
      <Stats />
      <ServicesPreview />
      <RoiCalculator onConsultationClick={openModal} />
      <CTA onConsultationClick={openModal} />
      <ContactForm source="home_contact_form" />
      <ConsultationModal isOpen={isModalOpen} onClose={closeModal} />
    </>
  );
}
