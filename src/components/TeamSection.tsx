"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { siteContent, TeamMember } from "@/data/content";
import { User, X } from "lucide-react";
import Image from "next/image";

export const TeamSection: React.FC = () => {
  const { team } = siteContent;
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Focus management for modal
  useEffect(() => {
    if (selectedMember && closeButtonRef.current) {
      closeButtonRef.current.focus();
    }
  }, [selectedMember]);

  // Escape to close
  const handleEscape = useCallback((e: KeyboardEvent) => {
    if (e.key === "Escape" && selectedMember) {
      setSelectedMember(null);
    }
  }, [selectedMember]);

  useEffect(() => {
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [handleEscape]);

  // Lock body scroll when modal open
  useEffect(() => {
    if (selectedMember) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [selectedMember]);

  return (
    <section id="team" className="py-12 sm:py-20 lg:py-24 bg-[#F7F3EC] border-b border-[#A98B4F]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-12">
        
        {/* Section Header */}
        <div className="border-b border-[#A98B4F]/30 pb-6 max-w-3xl">
          <span className="text-xs font-mono text-[#A98B4F] uppercase tracking-widest block font-semibold mb-1">
            ADVOCATES & COUNSEL
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#14213D] tracking-tight">
            {team.title}
          </h2>
          <p className="text-sm sm:text-base text-[#6B6459] font-sans mt-2">
            {team.subtitle}
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {team.members.map((member: TeamMember) => (
            <div
              key={member.id}
              className="bg-[#FFFFFF] rounded-md border border-[#A98B4F]/30 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
            >
              {/* Placeholder or Portrait Block */}
              <div className="relative h-48 sm:h-56 lg:h-64 bg-[#14213D] flex flex-col items-center justify-center p-6 border-b border-[#A98B4F]/30 text-center overflow-hidden">
                {member.imagePath ? (
                  <Image
                    src={member.imagePath}
                    alt={member.name}
                    fill
                    className="object-cover object-top opacity-90 transition-opacity hover:opacity-100"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                ) : (
                  <>
                    <div className="absolute inset-0 bg-[radial-gradient(#A98B4F_0.75px,transparent_0.75px)] [background-size:16px_16px] opacity-15" />
                    
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#0F192E] border border-[#A98B4F]/40 flex items-center justify-center mb-3 shadow-inner z-10">
                      <User className="w-8 h-8 sm:w-10 sm:h-10 text-[#A98B4F]" />
                    </div>

                    <span className="font-mono text-[11px] sm:text-xs text-[#A98B4F] bg-[#0F192E] px-3 py-1 rounded border border-[#A98B4F]/30 z-10 font-medium">
                      {member.placeholderLabel}
                    </span>
                  </>
                )}
              </div>

              {/* Card Body */}
              <div className="p-5 sm:p-6 space-y-3 sm:space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between flex-wrap gap-1">
                    <span className="font-mono text-[11px] text-[#A98B4F] uppercase font-semibold">
                      {member.experience}
                    </span>
                    <span className="font-mono text-[10px] text-[#6B6459]">
                      {member.barNumber}
                    </span>
                  </div>

                  <h3 className="font-serif text-lg sm:text-xl font-bold text-[#14213D] group-hover:text-[#A98B4F] transition-colors">
                    {member.name}
                  </h3>

                  <p className="text-xs font-mono text-[#14213D] uppercase font-bold">
                    {member.role}
                  </p>

                  <p className="text-xs text-[#6B6459] font-sans pt-1">
                    <strong className="text-[#14213D]">Specialization:</strong> {member.specialization}
                  </p>

                  <p className="text-sm sm:text-base text-[#1F1F1F]/85 leading-relaxed font-sans pt-2 border-t border-[#A98B4F]/15">
                    {member.bioStub}
                  </p>
                </div>

                <div className="pt-3 sm:pt-4 border-t border-[#A98B4F]/20">
                  <button
                    onClick={() => setSelectedMember(member)}
                    className="text-xs font-semibold uppercase tracking-wider text-[#14213D] hover:text-[#A98B4F] inline-flex items-center gap-1.5 transition-colors focus-visible:ring-2 focus-visible:ring-[#A98B4F] p-1 rounded min-h-[44px]"
                  >
                    <span>View Profile</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Member Profile Modal */}
      {selectedMember && (
        <div
          className="fixed inset-0 z-50 bg-[#14213D]/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="team-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedMember(null);
          }}
        >
          <div className="bg-[#FFFFFF] border border-[#A98B4F] rounded-md max-w-lg w-full p-5 sm:p-8 space-y-5 sm:space-y-6 relative shadow-2xl animate-hero-settle">
            <button
              ref={closeButtonRef}
              onClick={() => setSelectedMember(null)}
              className="absolute top-4 right-4 p-2 text-[#6B6459] hover:text-[#14213D] focus-visible:ring-2 focus-visible:ring-[#A98B4F] rounded min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label="Close profile"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 border-b border-[#A98B4F]/30 pb-4">
              {selectedMember.imagePath ? (
                <div className="w-12 h-12 relative rounded overflow-hidden flex-shrink-0 border border-[#A98B4F]/30">
                  <Image
                    src={selectedMember.imagePath}
                    alt={selectedMember.name}
                    fill
                    className="object-cover object-top"
                    sizes="48px"
                  />
                </div>
              ) : (
                <div className="p-3 bg-[#14213D] text-[#A98B4F] rounded flex-shrink-0">
                  <User className="w-6 h-6" />
                </div>
              )}
              <div>
                <h3 id="team-modal-title" className="font-serif text-lg sm:text-xl font-bold text-[#14213D]">
                  {selectedMember.name}
                </h3>
                <p className="text-xs font-mono text-[#A98B4F] font-semibold">{selectedMember.role}</p>
              </div>
            </div>

            <div className="space-y-3 text-sm text-[#1F1F1F]">
              <div className="bg-[#F7F3EC] p-3 rounded text-xs space-y-1 font-sans">
                <p><strong>Practice Experience:</strong> {selectedMember.experience}</p>
                <p><strong>Bar Registration:</strong> {selectedMember.barNumber}</p>
                <p><strong>Primary Focus:</strong> {selectedMember.specialization}</p>
              </div>

              <p className="text-sm leading-relaxed text-[#6B6459] font-sans">
                {selectedMember.bioStub} Full biography and list of reported judgments will be updated upon confirmation by counsel.
              </p>
            </div>

            <div className="pt-4 border-t border-[#A98B4F]/20 flex justify-end gap-3">
              <button
                onClick={() => setSelectedMember(null)}
                className="px-4 py-2 text-xs uppercase font-semibold text-[#14213D] bg-[#F7F3EC] hover:bg-[#A98B4F]/20 rounded min-h-[44px]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
