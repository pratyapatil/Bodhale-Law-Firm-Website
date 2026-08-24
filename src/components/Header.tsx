"use client";

import React, { useState, useEffect, useCallback } from "react";
import { siteContent } from "@/data/content";
import { Phone, MessageSquare, Mail, Menu, X, Scale } from "lucide-react";

interface HeaderProps {
  onOpenConsultation?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenConsultation }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { firmInfo } = siteContent;

  const navLinks = [
    { name: "Practice Areas", href: "#practice" },
    { name: "Process", href: "#process" },
    { name: "The Team", href: "#team" },
    { name: "Featured Case", href: "#featured" },
    { name: "Approach", href: "#approach" },
    { name: "FAQ", href: "#faq" },
    { name: "Contact", href: "#contact" },
  ];

  // Close mobile menu on Escape key
  const handleEscape = useCallback((e: KeyboardEvent) => {
    if (e.key === "Escape" && mobileMenuOpen) {
      setMobileMenuOpen(false);
    }
  }, [mobileMenuOpen]);

  useEffect(() => {
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [handleEscape]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-40 bg-[#14213D] text-[#F7F3EC] border-b border-[#A98B4F]/30 shadow-md">
      {/* Top persistent contact bar */}
      <div className="bg-[#0B1325] text-xs py-2 px-4 sm:px-8 border-b border-[#A98B4F]/20 flex flex-wrap justify-between items-center text-[#F7F3EC]/80">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#A98B4F] tracking-wider uppercase font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#A98B4F]" />
            Pune, Maharashtra
          </span>
          <span className="hidden md:inline text-white/20">|</span>
          <span className="hidden md:inline text-[11px] text-white/70">
            {firmInfo.barEnrollment.split("|")[0]}
          </span>
        </div>

        {/* Contact links with generous touch targets */}
        <div className="flex items-center gap-1 sm:gap-3 text-xs font-sans">
          <a
            href={firmInfo.telUrl}
            className="inline-flex items-center gap-1.5 hover:text-[#A98B4F] transition-colors py-1 px-2 rounded hover:bg-white/5 min-h-[36px] focus-visible:ring-2 focus-visible:ring-[#A98B4F]"
            aria-label="Call Bodhale Law Chambers"
          >
            <Phone className="w-3.5 h-3.5 text-[#A98B4F]" />
            <span className="hidden sm:inline font-mono tracking-tight text-[12px]">{firmInfo.phoneDisplay}</span>
          </a>

          <span className="hidden sm:inline text-white/20">|</span>

          <a
            href={firmInfo.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-[#A98B4F] transition-colors py-1 px-2 rounded hover:bg-white/5 min-h-[36px] focus-visible:ring-2 focus-visible:ring-[#A98B4F]"
            aria-label="Contact Bodhale Law on WhatsApp"
          >
            <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
            <span className="hidden sm:inline font-mono tracking-tight text-[12px]">WhatsApp</span>
          </a>

          <span className="hidden sm:inline text-white/20">|</span>

          <a
            href={firmInfo.mailtoUrl}
            className="inline-flex items-center gap-1.5 hover:text-[#A98B4F] transition-colors py-1 px-2 rounded hover:bg-white/5 min-h-[36px] focus-visible:ring-2 focus-visible:ring-[#A98B4F]"
            aria-label="Email Bodhale Law"
          >
            <Mail className="w-3.5 h-3.5 text-[#A98B4F]" />
            <span className="hidden sm:inline font-mono tracking-tight text-[12px]">Email</span>
          </a>
        </div>
      </div>

      {/* Main Navigation Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          
          {/* Brand Wordmark */}
          <a href="#hero" className="flex flex-col group py-2 focus-visible:ring-2 focus-visible:ring-[#A98B4F] rounded shrink-0">
            <div className="flex items-center gap-2">
              <Scale className="w-5 h-5 lg:w-6 lg:h-6 text-[#A98B4F] group-hover:rotate-12 transition-transform duration-300" />
              <span className="font-serif text-xl lg:text-2xl font-bold tracking-widest text-[#F7F3EC] group-hover:text-[#A98B4F] transition-colors">
                {firmInfo.name}
              </span>
            </div>
            <span className="text-[9px] lg:text-[10px] tracking-widest text-[#A98B4F] font-sans font-semibold uppercase mt-0.5">
              {firmInfo.tagline}
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Main navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative group px-2 xl:px-3 py-2 text-[11px] xl:text-xs uppercase tracking-wider font-sans font-medium text-[#F7F3EC]/85 hover:text-[#FFFFFF] transition-colors flex items-center gap-1 focus-visible:ring-2 focus-visible:ring-[#A98B4F] rounded"
              >
                <span>{link.name}</span>
                <span className="absolute bottom-0 left-2 right-2 xl:left-3 xl:right-3 h-[2px] bg-[#A98B4F] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
              </a>
            ))}
          </nav>

          {/* CTA + Mobile Menu Button */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => onOpenConsultation && onOpenConsultation()}
              className="hidden sm:inline-flex px-4 py-2.5 text-xs uppercase tracking-wider font-sans font-semibold rounded bg-[#A98B4F] text-[#14213D] hover:bg-[#8C713B] hover:text-white transition-all shadow-sm focus-visible:ring-2 focus-visible:ring-[#A98B4F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#14213D]"
            >
              Discuss Your Matter
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 rounded text-[#F7F3EC] hover:text-[#A98B4F] hover:bg-white/5 focus-visible:ring-2 focus-visible:ring-[#A98B4F] min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <nav
          className="lg:hidden bg-[#0F192E] border-t border-[#A98B4F]/30 px-4 pt-3 pb-6 space-y-4 animate-hero-settle max-h-[calc(100vh-8rem)] overflow-y-auto"
          aria-label="Mobile navigation"
        >
          <div className="grid grid-cols-1 gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between px-3 py-3 text-sm font-sans text-[#F7F3EC] hover:bg-[#14213D] hover:text-[#A98B4F] rounded transition-colors min-h-[44px]"
              >
                <span>{link.name}</span>
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-[#A98B4F]/20 flex flex-col gap-2.5">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                if (onOpenConsultation) onOpenConsultation();
              }}
              className="w-full text-center py-3 text-xs uppercase tracking-wider font-semibold rounded bg-[#A98B4F] text-[#14213D] min-h-[44px] flex items-center justify-center"
            >
              Submit a Legal Query
            </button>

            <div className="grid grid-cols-3 gap-2 pt-1">
              <a
                href={firmInfo.telUrl}
                className="text-center py-2.5 text-[11px] font-mono bg-white/5 rounded text-[#F7F3EC] border border-white/10 min-h-[44px] flex flex-col items-center justify-center gap-1"
              >
                <Phone className="w-4 h-4 text-[#A98B4F]" />
                <span>Call</span>
              </a>
              <a
                href={firmInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-center py-2.5 text-[11px] font-sans bg-emerald-950/60 rounded text-emerald-300 border border-emerald-500/30 min-h-[44px] flex flex-col items-center justify-center gap-1"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
              <a
                href={firmInfo.mailtoUrl}
                className="text-center py-2.5 text-[11px] font-mono bg-white/5 rounded text-[#F7F3EC] border border-white/10 min-h-[44px] flex flex-col items-center justify-center gap-1"
              >
                <Mail className="w-4 h-4 text-[#A98B4F]" />
                <span>Email</span>
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
};
