import React from "react";
import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
import { RoiCalculator } from "@/components/sections/RoiCalculator";
import { ContactForm } from "@/components/sections/ContactForm";
import { CTA } from "@/components/sections/CTA";

export default function HomePage() {
  return (
    <main id="main">
      <Hero />
      <Stats />
      <ServicesPreview />
      <RoiCalculator />
      <CTA />
      <ContactForm />
    </main>
  );
}