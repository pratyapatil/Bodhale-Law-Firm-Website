"use client";

import React from "react";
import { siteContent } from "@/data/content";
import { Phone, MessageSquare, MapPin, ArrowRight, ShieldCheck } from "lucide-react";

interface ContactSectionProps {
  onOpenConsultation: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenConsultation }) => {
  const { consultation, firmInfo } = siteContent;

  return (
    <section id="contact" className="py-16 sm:py-24 bg-[#14213D] text-[#F7F3EC] relative overflow-hidden border-b border-[#A98B4F]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Top Header Card */}
        <div className="bg-[#0F192E] rounded-md border border-[#A98B4F]/40 p-8 sm:p-12 text-center max-w-4xl mx-auto space-y-6 shadow-2xl relative">
          
          <span className="text-xs font-mono text-[#A98B4F] uppercase tracking-widest block font-semibold">
            INITIATE CONSULTATION
          </span>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F7F3EC]">
            {consultation.title}
          </h2>

          <p className="text-base sm:text-lg text-[#F7F3EC]/85 font-sans max-w-2xl mx-auto leading-relaxed">
            {consultation.subtitle}
          </p>

          <div className="pt-4 flex flex-wrap justify-center items-center gap-4">
            <button
              onClick={onOpenConsultation}
              className="px-8 py-4 text-xs sm:text-sm font-semibold uppercase tracking-wider rounded bg-[#A98B4F] text-[#14213D] hover:bg-[#8C713B] hover:text-white transition-all shadow-lg inline-flex items-center gap-2 group focus-visible:ring-2 focus-visible:ring-[#A98B4F] min-h-[44px]"
            >
              <span>{consultation.primaryCTA}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <a
              href={`tel:${firmInfo.phoneRaw}`}
              className="px-6 py-4 text-xs sm:text-sm font-mono tracking-wide rounded border border-[#A98B4F]/60 text-[#F7F3EC] hover:bg-white/5 transition-all inline-flex items-center gap-2 focus-visible:ring-2 focus-visible:ring-[#A98B4F] min-h-[44px]"
            >
              <Phone className="w-4 h-4 text-[#A98B4F]" />
              <span>{consultation.secondaryCTA}</span>
            </a>
          </div>

          <div className="pt-4 text-xs font-mono text-[#A98B4F] flex items-center justify-center gap-2">
            <ShieldCheck className="w-4 h-4" />
            <span>{consultation.disclaimer}</span>
          </div>
        </div>

        {/* Plainly Listed Direct Contact Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 max-w-5xl mx-auto">
          
          {/* Phone */}
          <a
            href={`tel:${firmInfo.phoneRaw}`}
            className="bg-[#0F192E] p-6 rounded-md border border-[#A98B4F]/30 hover:border-[#A98B4F] transition-all flex flex-col justify-between group min-h-[120px] focus-visible:ring-2 focus-visible:ring-[#A98B4F]"
          >
            <div className="flex items-center gap-3">
              <div className="p-3 bg-[#14213D] text-[#A98B4F] rounded border border-[#A98B4F]/30 group-hover:bg-[#A98B4F] group-hover:text-[#14213D] transition-colors">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-[#A98B4F] uppercase tracking-wider block font-semibold">
                  DIRECT PHONE
                </span>
                <span className="font-mono text-base font-bold text-[#F7F3EC]">
                  {firmInfo.phoneDisplay}
                </span>
              </div>
            </div>
            <span className="text-xs text-[#F7F3EC]/70 font-sans mt-4 block">
              Tap to call directly from mobile device
            </span>
          </a>

          {/* WhatsApp Direct */}
          <a
            href={firmInfo.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#0F192E] p-6 rounded-md border border-[#A98B4F]/30 hover:border-[#A98B4F] transition-all flex flex-col justify-between group min-h-[120px] focus-visible:ring-2 focus-visible:ring-[#A98B4F]"
          >
            <div className="flex items-center gap-3">
              <div className="p-3 bg-[#14213D] text-emerald-400 rounded border border-[#A98B4F]/30 group-hover:bg-emerald-500 group-hover:text-[#14213D] transition-colors">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-[#A98B4F] uppercase tracking-wider block font-semibold">
                  WHATSAPP DIRECT
                </span>
                <span className="font-mono text-base font-bold text-[#F7F3EC]">
                  Instant Consultation
                </span>
              </div>
            </div>
            <span className="text-xs text-[#F7F3EC]/70 font-sans mt-4 block">
              Send details of your matter directly on WhatsApp
            </span>
          </a>

          {/* Office Address */}
          <div className="bg-[#0F192E] p-6 rounded-md border border-[#A98B4F]/30 flex flex-col justify-between min-h-[120px]">
            <div className="flex items-start gap-3">
              <div className="p-3 bg-[#14213D] text-[#A98B4F] rounded border border-[#A98B4F]/30 shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-[#A98B4F] uppercase tracking-wider block font-semibold">
                  PUNE CHAMBERS
                </span>
                <p className="text-xs text-[#F7F3EC] font-sans leading-relaxed">
                  {firmInfo.address}
                </p>
              </div>
            </div>
            <span className="text-[11px] font-mono text-[#A98B4F] mt-4 block font-semibold">
              {firmInfo.workingHours}
            </span>
          </div>

        </div>

      </div>
    </section>
  );
};
