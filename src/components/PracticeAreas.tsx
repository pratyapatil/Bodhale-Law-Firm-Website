"use client";

import React from "react";
import { siteContent, PracticeArea } from "@/data/content";
import { Building2, Scale, Landmark, Gavel, CheckCircle2, ChevronRight } from "lucide-react";

export const PracticeAreas: React.FC = () => {
  const { practiceAreas } = siteContent;

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Building2":
        return <Building2 className="w-6 h-6 text-[#A98B4F]" />;
      case "Scale":
        return <Scale className="w-6 h-6 text-[#A98B4F]" />;
      case "Landmark":
        return <Landmark className="w-6 h-6 text-[#A98B4F]" />;
      case "Gavel":
        return <Gavel className="w-6 h-6 text-[#A98B4F]" />;
      default:
        return <Scale className="w-6 h-6 text-[#A98B4F]" />;
    }
  };

  return (
    <section id="practice" className="py-12 sm:py-20 lg:py-24 bg-[#F7F3EC] border-b border-[#A98B4F]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        
        {/* Section Header */}
        <div className="border-b border-[#A98B4F]/30 pb-6">
          <span className="text-xs font-mono text-[#A98B4F] uppercase tracking-widest block font-semibold mb-1">
            CORE AREAS OF ADVOCACY
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#14213D] tracking-tight">
            Focused Legal Practice
          </h2>
          <p className="text-sm sm:text-base text-[#6B6459] font-sans mt-2 max-w-xl">
            Delivering disciplined litigation and advisory services across primary civil and administrative legal domains in Maharashtra.
          </p>
        </div>

        {/* Practice Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {practiceAreas.items.map((area: PracticeArea) => (
            <div
              key={area.id}
              className="group relative bg-[#FFFFFF] rounded-md border border-[#A98B4F]/25 hover:border-[#A98B4F]/60 p-5 sm:p-6 transition-all shadow-sm hover:shadow-md flex flex-col justify-between"
            >
              <div className="space-y-3 sm:space-y-4">
                <div className="flex items-center justify-between">
                  <div className="p-2.5 sm:p-3 bg-[#14213D]/5 rounded-md border border-[#A98B4F]/20 group-hover:bg-[#14213D] transition-colors">
                    {getIcon(area.iconName)}
                  </div>
                </div>

                <h3 className="font-serif text-lg sm:text-xl font-bold text-[#14213D] group-hover:text-[#A98B4F] transition-colors">
                  {area.title}
                </h3>

                <p className="text-sm sm:text-base text-[#1F1F1F]/85 leading-relaxed font-sans">
                  {area.description}
                </p>

                <div className="pt-3 border-t border-[#A98B4F]/15 space-y-2">
                  <span className="text-[11px] font-mono uppercase text-[#6B6459] tracking-wider block font-semibold">
                    Key Matters Handled:
                  </span>
                  <ul className="space-y-1.5 text-xs text-[#1F1F1F]">
                    {area.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#A98B4F] shrink-0 mt-0.5" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-5 sm:pt-6 mt-3 sm:mt-4 border-t border-[#A98B4F]/10">
                <a
                  href="#contact"
                  className="text-xs font-semibold text-[#14213D] group-hover:text-[#A98B4F] inline-flex items-center gap-1 font-sans focus-visible:ring-2 focus-visible:ring-[#A98B4F] p-1 rounded"
                >
                  <span>Discuss Matter</span>
                  <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
