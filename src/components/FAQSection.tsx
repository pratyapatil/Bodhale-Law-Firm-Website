"use client";

import React, { useState } from "react";
import { siteContent, FAQItem } from "@/data/content";
import { ChevronDown, HelpCircle } from "lucide-react";

export const FAQSection: React.FC = () => {
  const { faq } = siteContent;
  const [openFaqId, setOpenFaqId] = useState<string | null>(faq.items[0].id);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-16 sm:py-24 bg-[#F7F3EC] border-b border-[#A98B4F]/20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="border-b border-[#A98B4F]/30 pb-6 text-center sm:text-left">
          <span className="text-xs font-mono text-[#A98B4F] uppercase tracking-widest block font-semibold mb-1">
            PRELIMINARY CONSULTATION FAQ
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#14213D] tracking-tight">
            {faq.title}
          </h2>
          <p className="text-base text-[#6B6459] font-sans mt-2">
            {faq.subtitle}
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faq.items.map((item: FAQItem) => {
            const isOpen = openFaqId === item.id;

            return (
              <div
                key={item.id}
                className="bg-[#FFFFFF] rounded-md border border-[#A98B4F]/30 overflow-hidden shadow-sm transition-all"
              >
                <button
                  onClick={() => toggleFaq(item.id)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 focus-visible:ring-2 focus-visible:ring-[#A98B4F] focus:bg-[#14213D]/5 transition-colors min-h-[52px]"
                  aria-expanded={isOpen}
                >
                  <span className="font-serif text-lg font-bold text-[#14213D] flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-[#A98B4F] shrink-0" />
                    <span>{item.question}</span>
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#A98B4F] shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-2 text-base text-[#1F1F1F]/90 font-sans leading-relaxed border-t border-[#A98B4F]/15 bg-[#F7F3EC]/30">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
