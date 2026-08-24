"use client";

import React from "react";
import { siteContent } from "@/data/content";

export const ApproachSection: React.FC = () => {
  const { approach } = siteContent;

  return (
    <section id="approach" className="py-16 sm:py-24 bg-[#F7F3EC] border-b border-[#A98B4F]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="border-b border-[#A98B4F]/30 pb-6 max-w-3xl">
          <span className="text-xs font-mono text-[#A98B4F] uppercase tracking-widest block font-semibold mb-1">
            PRACTICE PRINCIPLES
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#14213D] tracking-tight">
            {approach.title}
          </h2>
          <p className="text-base text-[#6B6459] font-sans mt-2">
            {approach.subtitle}
          </p>
        </div>

        {/* 4 Principles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {approach.principles.map((principle, idx) => (
            <div
              key={idx}
              className="bg-[#FFFFFF] rounded-md border border-[#A98B4F]/30 p-6 space-y-3 shadow-sm hover:border-[#A98B4F] transition-colors relative flex flex-col justify-between"
            >
              {/* Top index marker */}
              <div className="flex items-center justify-between border-b border-[#A98B4F]/20 pb-3">
                <span className="font-mono text-xs text-[#A98B4F] font-bold">
                  PRINCIPLE 0{idx + 1}
                </span>
                <span className="w-2 h-2 rounded-full bg-[#A98B4F]" />
              </div>

              <div className="space-y-2 py-2">
                <h3 className="font-serif text-xl font-bold text-[#14213D]">
                  {principle.title}
                </h3>

                <p className="text-base text-[#1F1F1F]/85 font-sans leading-relaxed">
                  {principle.description}
                </p>
              </div>

              <div className="pt-3 border-t border-[#A98B4F]/10 text-[10px] font-mono text-[#6B6459] uppercase tracking-wider font-semibold">
                CORE ADVOCACY RULE
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
