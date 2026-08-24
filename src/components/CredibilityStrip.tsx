"use client";

import React from "react";
import { siteContent } from "@/data/content";

export const CredibilityStrip: React.FC = () => {
  const { credibilityStrip } = siteContent;

  return (
    <div className="bg-[#101A30] text-[#F7F3EC] border-b border-[#A98B4F]/30 py-4 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-0 md:divide-x divide-[#A98B4F]/20 text-center md:text-left">
          {credibilityStrip.map((item, idx) => (
            <div
              key={idx}
              className={`flex flex-col justify-center ${idx >= 2 ? "md:pl-6" : ""} ${idx === 1 ? "md:pl-6" : ""}`}
            >
              <span className="font-mono text-[10px] tracking-widest text-[#A98B4F] uppercase">
                {item.label}
              </span>
              <span className="text-xs sm:text-sm font-sans font-medium text-[#F7F3EC] mt-0.5">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
