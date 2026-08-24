"use client";

import React from "react";
import { siteContent } from "@/data/content";
import { ArrowRight, Shield, Award, FileText } from "lucide-react";

export const Hero: React.FC = () => {
  const { hero, firmInfo } = siteContent;

  return (
    <section id="hero" className="relative bg-[#14213D] text-[#F7F3EC] py-12 sm:py-20 lg:py-28 overflow-hidden border-b border-[#A98B4F]/30">
      {/* Background subtle legal paper texture & subtle brass grid lines */}
      <div className="absolute inset-0 bg-[radial-gradient(#A98B4F_0.75px,transparent_0.75px)] [background-size:24px_24px] opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          
          {/* Main Hero Column */}
          <div className="lg:col-span-8 space-y-5 sm:space-y-6 animate-hero-settle">
            
            {/* Top Bar Enrollment Note Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#F7F3EC]/10 border border-[#A98B4F]/40 rounded text-xs font-mono text-[#A98B4F]">
              <FileText className="w-3.5 h-3.5" />
              <span>{hero.credibilityBadge}</span>
            </div>

            {/* Commanding Serif Headline */}
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-[#F7F3EC] leading-[1.12] max-w-3xl">
              {hero.headline}
            </h1>

            {/* Subhead with clear contrast */}
            <p className="text-base sm:text-lg lg:text-xl text-[#F7F3EC]/90 font-sans font-normal max-w-2xl leading-relaxed">
              {hero.subhead}
            </p>

            {/* CTA Buttons */}
            <div className="pt-2 sm:pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-5">
              <a
                href={hero.primaryCTA.href}
                className="px-6 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider rounded bg-[#A98B4F] text-[#14213D] hover:bg-[#8C713B] hover:text-white transition-all shadow-md inline-flex items-center justify-center gap-2 group focus-visible:ring-2 focus-visible:ring-[#A98B4F] min-h-[44px]"
              >
                <span>{hero.primaryCTA.label}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href={hero.secondaryCTA.href}
                className="px-6 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider rounded border border-[#A98B4F]/60 text-[#F7F3EC] hover:bg-white/5 hover:border-[#A98B4F] transition-all inline-flex items-center justify-center gap-2 focus-visible:ring-2 focus-visible:ring-[#A98B4F] min-h-[44px]"
              >
                <span>{hero.secondaryCTA.label}</span>
              </a>
            </div>

            {/* Trust notes */}
            <div className="pt-4 sm:pt-6 border-t border-[#A98B4F]/20 flex flex-wrap gap-4 sm:gap-6 text-xs text-[#F7F3EC]/80 font-sans">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-[#A98B4F]" />
                <span>Direct Partner Representation</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-[#A98B4F]" />
                <span>Shivajinagar Chambers & High Court</span>
              </div>
            </div>
          </div>

          {/* Asymmetric Side Dossier Panel */}
          <div className="lg:col-span-4">
            <div className="relative bg-[#0F192E] rounded-md border border-[#A98B4F]/40 p-5 sm:p-7 shadow-xl space-y-5">
              
              <div className="flex items-center justify-between border-b border-[#A98B4F]/30 pb-3">
                <span className="font-mono text-xs text-[#A98B4F] uppercase tracking-wider font-semibold">
                  PRACTICE DOSSIER
                </span>
                <span className="font-mono text-[10px] text-[#A98B4F]">PUNE • MAH</span>
              </div>

              <div className="space-y-4">
                <div>
                  <h2 className="font-serif text-lg sm:text-xl font-bold text-[#F7F3EC]">
                    Legal Representation in Pune
                  </h2>
                  <p className="text-xs text-[#F7F3EC]/75 mt-1.5 leading-relaxed">
                    Handling litigation matters with meticulous procedural compliance, deep land revenue expertise, and trial advocacy.
                  </p>
                </div>

                <div className="bg-[#14213D] p-3 sm:p-4 rounded border border-white/10 space-y-2.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-[#A98B4F] font-mono">ENROLLMENT</span>
                    <span className="text-[#F7F3EC]/90 font-mono text-[11px]">MAH / XXXX / 2004</span>
                  </div>
                  <div className="flex justify-between items-center text-xs border-t border-white/5 pt-2">
                    <span className="text-[#A98B4F] font-mono">LOCATION</span>
                    <span className="text-[#F7F3EC]/90">Shivajinagar, Pune</span>
                  </div>
                  <div className="flex justify-between items-center text-xs border-t border-white/5 pt-2">
                    <span className="text-[#A98B4F] font-mono">CONFIDENTIALITY</span>
                    <span className="text-emerald-400 font-sans font-medium">Sec. 126 IEA Privileged</span>
                  </div>
                </div>

                <div className="pt-1 text-center">
                  <a
                    href={firmInfo.telUrl}
                    className="block text-center py-2 text-xs font-mono text-[#A98B4F] hover:underline"
                  >
                    Direct Telephone: {firmInfo.phoneDisplay}
                  </a>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
