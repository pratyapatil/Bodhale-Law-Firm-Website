"use client";

import React from "react";
import { siteContent } from "@/data/content";

export const Positioning: React.FC = () => {
  const { positioning } = siteContent;

  return (
    <section id="positioning" className="bg-[#F7F3EC] py-16 sm:py-20 border-b border-[#A98B4F]/20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#FFFFFF] border border-[#A98B4F]/30 rounded-md p-8 sm:p-12 shadow-sm relative">
          
          {/* Dossier Section Header Tag */}
          <div className="absolute -top-3.5 left-8 bg-[#14213D] text-[#F7F3EC] px-3 py-1 text-[11px] font-mono tracking-widest uppercase rounded border border-[#A98B4F]/40 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#A98B4F]"></span>
            <span>POSITIONING STATEMENT</span>
          </div>

          <div className="space-y-6">
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#14213D] tracking-tight">
              {positioning.title}
            </h2>

            <div className="space-y-4 text-base sm:text-lg text-[#1F1F1F] font-sans leading-relaxed">
              {positioning.content.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
