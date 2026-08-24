"use client";

import React, { useState } from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { CredibilityStrip } from "@/components/CredibilityStrip";
import { Positioning } from "@/components/Positioning";
import { PracticeAreas } from "@/components/PracticeAreas";
import { PersonalStakes } from "@/components/PersonalStakes";
import { TeamSection } from "@/components/TeamSection";
import { FeaturedMatter } from "@/components/FeaturedMatter";
import { ApproachSection } from "@/components/ApproachSection";
import { FAQSection } from "@/components/FAQSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

import { ConsultationModal } from "@/components/ConsultationModal";

export default function Home() {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F3EC] text-[#1F1F1F] font-sans antialiased">
      {/* 1. Header/Nav */}
      <Header onOpenConsultation={() => setIsConsultationOpen(true)} />

      <main className="flex-grow">
        {/* 2. Hero */}
        <Hero />

        {/* 3. Credibility Strip */}
        <CredibilityStrip />

        {/* 4. Positioning */}
        <Positioning />

        {/* 5. Practice Areas */}
        <PracticeAreas />

        {/* 6. When the Stakes Are Personal (Process Flow) */}
        <PersonalStakes />

        {/* 7. The Bodhale Team */}
        <TeamSection />

        {/* 8. Featured Matter */}
        <FeaturedMatter />

        {/* 9. Our Approach */}
        <ApproachSection />

        {/* 10. FAQ */}
        <FAQSection />

        {/* 11. Contact — includes Google Form embed */}
        <ContactSection onOpenConsultation={() => setIsConsultationOpen(true)} />
      </main>

      {/* 12. Footer */}
      <Footer />

      <ConsultationModal 
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
      />
    </div>
  );
}
