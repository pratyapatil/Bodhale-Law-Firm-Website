"use client";

import React from "react";
import { siteContent } from "@/data/content";
import { Scale, Shield } from "lucide-react";

export const Footer: React.FC = () => {
  const { firmInfo, barCouncilNotice } = siteContent;

  return (
    <footer className="bg-[#0B1325] text-[#F7F3EC] border-t border-[#A98B4F]/40 pt-16 pb-12 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Brand Info Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <Scale className="w-6 h-6 text-[#A98B4F]" />
              <span className="font-serif text-2xl font-bold tracking-widest text-[#F7F3EC]">
                {firmInfo.name}
              </span>
            </div>
            <p className="text-xs font-mono text-[#A98B4F] uppercase tracking-wider">
              {firmInfo.tagline} • {firmInfo.location}
            </p>
            <p className="text-xs text-[#F7F3EC]/70 max-w-sm leading-relaxed">
              Focused trial advocacy and legal advisory across civil litigation, land revenue disputes, and regulatory matters in Pune & Maharashtra.
            </p>
          </div>

          {/* Minimal Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-mono text-xs text-[#A98B4F] uppercase tracking-widest font-semibold">
              NAVIGATION
            </h4>
            <ul className="space-y-2 text-xs text-[#F7F3EC]/80 font-sans">
              <li><a href="#practice" className="hover:text-[#A98B4F] transition-colors">Practice Areas</a></li>
              <li><a href="#process" className="hover:text-[#A98B4F] transition-colors">Our Process</a></li>
              <li><a href="#team" className="hover:text-[#A98B4F] transition-colors">The Team</a></li>
              <li><a href="#featured" className="hover:text-[#A98B4F] transition-colors">Featured Scenario</a></li>
              <li><a href="#approach" className="hover:text-[#A98B4F] transition-colors">Our Approach</a></li>
              <li><a href="#faq" className="hover:text-[#A98B4F] transition-colors">FAQ</a></li>
              <li><a href="#contact" className="hover:text-[#A98B4F] transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Office & Enrollment */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-mono text-xs text-[#A98B4F] uppercase tracking-widest font-semibold">
              CHAMBERS LOCATION
            </h4>
            <p className="text-xs text-[#F7F3EC]/80 leading-relaxed font-sans">
              {firmInfo.address}
            </p>
            <p className="text-xs font-mono text-[#A98B4F] pt-1">
              Phone: {firmInfo.phoneDisplay}
            </p>
            <p className="text-xs font-mono text-[#F7F3EC]/60">
              {firmInfo.barEnrollment}
            </p>
          </div>

        </div>

        {/* Bar Council Disclosure Notice Banner */}
        <div className="bg-[#14213D] border border-[#A98B4F]/30 p-4 rounded text-xs text-[#F7F3EC]/75 space-y-1">
          <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#A98B4F] font-semibold uppercase">
            <Shield className="w-3.5 h-3.5" />
            <span>BAR COUNCIL OF INDIA REGULATORY DISCLAIMER</span>
          </div>
          <p className="text-[11px] leading-relaxed">
            {barCouncilNotice}
          </p>
        </div>

        {/* Bottom copyright line */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center text-[11px] font-mono text-[#F7F3EC]/50 gap-2">
          <span>© {new Date().getFullYear()} Bodhale Advocates & Legal Counsel. Internal Review Prototype.</span>
          <span>Shivajinagar, Pune, Maharashtra</span>
        </div>

      </div>
    </footer>
  );
};
