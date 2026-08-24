"use client";

import React, { useState } from "react";
import { siteContent, ProcessStep } from "@/data/content";
import { ShieldCheck } from "lucide-react";

export const PersonalStakes: React.FC = () => {
  const { personalStakes } = siteContent;
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);

  const activeStep: ProcessStep = personalStakes.flow[activeStepIndex];

  return (
    <section id="process" className="py-12 sm:py-20 lg:py-24 bg-[#14213D] text-[#F7F3EC] relative border-b border-[#A98B4F]/30 overflow-hidden">
      {/* Texture background */}
      <div className="absolute inset-0 bg-[radial-gradient(#A98B4F_0.6px,transparent_0.6px)] [background-size:20px_20px] opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8 sm:space-y-12">
        
        {/* Header narrative */}
        <div className="max-w-3xl space-y-3 sm:space-y-4">
          <span className="text-xs font-mono text-[#A98B4F] uppercase tracking-widest block font-semibold">
            {personalStakes.badge}
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#F7F3EC]">
            {personalStakes.title}
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-[#F7F3EC]/90 font-sans leading-relaxed">
            {personalStakes.narrative}
          </p>
        </div>

        {/* Signature Process Flow using Case-File Dossier Tab Motif */}
        <div className="space-y-0">
          <div className="text-xs font-mono text-[#A98B4F] uppercase tracking-widest flex items-center gap-2 font-semibold mb-4">
            <span className="w-2 h-2 rounded-full bg-[#A98B4F]" />
            <span>MATTER LIFECYCLE</span>
          </div>

          {/* Dossier Tabs — horizontal scroll on mobile */}
          <div className="flex overflow-x-auto gap-1.5 sm:gap-2 border-b border-[#A98B4F]/40 pb-0 no-scrollbar" role="tablist">
            {personalStakes.flow.map((step, idx) => {
              const isActive = activeStepIndex === idx;

              return (
                <button
                  key={step.number}
                  onClick={() => setActiveStepIndex(idx)}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`process-panel-${step.number}`}
                  className={`px-3 sm:px-4 py-2.5 sm:py-3 text-[10px] sm:text-xs font-mono tracking-wider transition-all flex items-center gap-1.5 sm:gap-2 rounded-t-md border-t border-x shrink-0 min-h-[44px] focus-visible:ring-2 focus-visible:ring-[#A98B4F] ${
                    isActive
                      ? "bg-[#F7F3EC] text-[#14213D] border-[#A98B4F] font-bold shadow-md -mb-[1px]"
                      : "bg-[#0F192E] text-[#F7F3EC]/70 border-[#A98B4F]/30 hover:text-[#FFFFFF] hover:border-[#A98B4F]/60"
                  }`}
                >
                  <span className={isActive ? "text-[#A98B4F]" : "text-[#A98B4F]/70"}>
                    {step.tabId.split(" — ")[0]}
                  </span>
                  <span className="hidden sm:inline">{step.tabId.split(" — ")[1]}</span>
                </button>
              );
            })}
          </div>

          {/* Active Step Dossier Content Panel */}
          <div
            id={`process-panel-${activeStep.number}`}
            role="tabpanel"
            className="bg-[#0F192E] rounded-b-md rounded-tr-md border border-[#A98B4F]/40 border-t-0 p-4 sm:p-6 lg:p-8 shadow-xl"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
              
              <div className="lg:col-span-8 space-y-3 sm:space-y-4">
                <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                  <span className="px-2.5 py-1 bg-[#A98B4F] text-[#14213D] font-mono text-xs font-bold rounded">
                    STAGE {activeStep.number} OF {personalStakes.flow.length}
                  </span>
                  <span className="font-mono text-[10px] sm:text-xs text-[#A98B4F] font-semibold">
                    {activeStep.tabId}
                  </span>
                </div>

                <h3 className="font-serif text-xl sm:text-2xl lg:text-3xl font-bold text-[#F7F3EC]">
                  {activeStep.title}
                </h3>

                <p className="text-sm sm:text-base text-[#F7F3EC]/90 font-sans leading-relaxed">
                  {activeStep.description}
                </p>

                {/* Step navigation buttons */}
                <div className="pt-3 sm:pt-4 flex items-center gap-2 sm:gap-3">
                  <button
                    disabled={activeStepIndex === 0}
                    onClick={() => setActiveStepIndex((prev) => Math.max(0, prev - 1))}
                    className="px-3 sm:px-4 py-2 text-[11px] sm:text-xs font-mono rounded border border-white/20 text-[#F7F3EC] hover:bg-white/5 disabled:opacity-30 min-h-[44px] focus-visible:ring-2 focus-visible:ring-[#A98B4F]"
                  >
                    ← PREV
                  </button>
                  <button
                    disabled={activeStepIndex === personalStakes.flow.length - 1}
                    onClick={() => setActiveStepIndex((prev) => Math.min(personalStakes.flow.length - 1, prev + 1))}
                    className="px-3 sm:px-4 py-2 text-[11px] sm:text-xs font-mono rounded border border-[#A98B4F] text-[#A98B4F] hover:bg-[#A98B4F] hover:text-[#14213D] transition-colors disabled:opacity-30 min-h-[44px] focus-visible:ring-2 focus-visible:ring-[#A98B4F]"
                  >
                    NEXT →
                  </button>
                </div>
              </div>

              {/* Step Summary Box */}
              <div className="lg:col-span-4 bg-[#14213D] p-4 sm:p-5 rounded border border-[#A98B4F]/30 space-y-3">
                <div className="flex items-center gap-2 text-xs text-[#A98B4F] font-mono font-semibold border-b border-white/10 pb-2">
                  <ShieldCheck className="w-4 h-4 text-[#A98B4F]" />
                  <span>CLIENT PRIVILEGE NOTE</span>
                </div>
                <p className="text-xs text-[#F7F3EC]/80 leading-relaxed font-sans">
                  Every stage is documented and communicated to the client before court submission, ensuring full transparency on strategy and timelines.
                </p>
                <div className="pt-2 text-[11px] font-mono text-[#A98B4F] flex justify-between font-semibold">
                  <span>DISCRETION GUARANTEED</span>
                  <span>SEC 126 IEA</span>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
