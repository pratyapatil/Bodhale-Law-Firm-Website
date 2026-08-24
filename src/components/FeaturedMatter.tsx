"use client";

import React, { useState } from "react";
import { siteContent, FeaturedMatterStep } from "@/data/content";
import { ShieldAlert } from "lucide-react";

export const FeaturedMatter: React.FC = () => {
  const { featuredMatter } = siteContent;
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);

  const activeStep: FeaturedMatterStep = featuredMatter.flow[activeStepIndex];

  return (
    <section id="featured" className="py-12 sm:py-20 lg:py-24 bg-[#14213D] text-[#F7F3EC] relative border-b border-[#A98B4F]/30 overflow-hidden">
      {/* Subtle grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#A98B4F_1px,transparent_1px),linear-gradient(to_bottom,#A98B4F_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8 sm:space-y-10">
        
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#A98B4F]/30 pb-6">
          <div>
            <span className="text-xs font-mono text-[#A98B4F] uppercase tracking-widest block font-semibold mb-1">
              ANONYMIZED CASE REPRESENTATION
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#F7F3EC]">
              {featuredMatter.matterName}
            </h2>
            <p className="text-sm sm:text-base text-[#F7F3EC]/85 font-sans mt-2 max-w-2xl">
              {featuredMatter.description}
            </p>
          </div>

          {/* Anonymized Notice Disclaimer */}
          <div className="bg-[#0F192E] border border-[#A98B4F]/40 p-3 sm:p-4 rounded text-xs text-[#F7F3EC]/80 max-w-md space-y-1 shrink-0">
            <div className="flex items-center gap-1.5 font-mono text-[#A98B4F] text-[11px] font-semibold">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>BAR COUNCIL ETHICS NOTICE</span>
            </div>
            <p className="text-[11px] leading-relaxed font-sans text-[#F7F3EC]/70">
              {featuredMatter.notice}
            </p>
          </div>
        </div>

        {/* Process Flow Tabs */}
        <div className="space-y-0">
          <div className="flex overflow-x-auto gap-1.5 sm:gap-2 border-b border-[#A98B4F]/40 pb-0 no-scrollbar" role="tablist">
            {featuredMatter.flow.map((step, idx) => {
              const isActive = activeStepIndex === idx;

              return (
                <button
                  key={step.number}
                  onClick={() => setActiveStepIndex(idx)}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`featured-panel-${step.number}`}
                  className={`px-3 sm:px-4 py-2.5 sm:py-3 text-[10px] sm:text-xs font-mono tracking-wider transition-all flex items-center gap-1.5 sm:gap-2 rounded-t-md border-t border-x shrink-0 min-h-[44px] focus-visible:ring-2 focus-visible:ring-[#A98B4F] ${
                    isActive
                      ? "bg-[#F7F3EC] text-[#14213D] border-[#A98B4F] font-bold shadow-md -mb-[1px]"
                      : "bg-[#0F192E] text-[#F7F3EC]/70 border-[#A98B4F]/30 hover:text-[#FFFFFF]"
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

          {/* Active Step Box */}
          <div
            id={`featured-panel-${activeStep.number}`}
            role="tabpanel"
            className="bg-[#0F192E] rounded-b-md rounded-tr-md border border-[#A98B4F]/40 border-t-0 p-4 sm:p-6 lg:p-8 shadow-xl"
          >
            <div className="space-y-3 sm:space-y-4 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                <span className="px-2.5 py-1 bg-[#A98B4F] text-[#14213D] font-mono text-xs font-bold rounded">
                  STEP {activeStep.number} OF {featuredMatter.flow.length}
                </span>
                <span className="font-mono text-[10px] sm:text-xs text-[#A98B4F] font-semibold">
                  {activeStep.tabId}
                </span>
              </div>

              <h3 className="font-serif text-xl sm:text-2xl lg:text-3xl font-bold text-[#F7F3EC]">
                {activeStep.stepTitle}
              </h3>

              <p className="text-sm sm:text-base text-[#F7F3EC]/90 font-sans leading-relaxed">
                {activeStep.detail}
              </p>

              <div className="pt-3 sm:pt-4 flex items-center gap-2 sm:gap-3">
                <button
                  disabled={activeStepIndex === 0}
                  onClick={() => setActiveStepIndex((prev) => Math.max(0, prev - 1))}
                  className="px-3 sm:px-4 py-2 text-[11px] sm:text-xs font-mono rounded border border-white/20 text-[#F7F3EC] hover:bg-white/5 disabled:opacity-30 min-h-[44px] focus-visible:ring-2 focus-visible:ring-[#A98B4F]"
                >
                  ← PREV
                </button>
                <button
                  disabled={activeStepIndex === featuredMatter.flow.length - 1}
                  onClick={() => setActiveStepIndex((prev) => Math.min(featuredMatter.flow.length - 1, prev + 1))}
                  className="px-3 sm:px-4 py-2 text-[11px] sm:text-xs font-mono rounded border border-[#A98B4F] text-[#A98B4F] hover:bg-[#A98B4F] hover:text-[#14213D] transition-colors disabled:opacity-30 min-h-[44px] focus-visible:ring-2 focus-visible:ring-[#A98B4F]"
                >
                  NEXT →
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
