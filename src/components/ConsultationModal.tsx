"use client";

import React from "react";
import { siteConfig } from "@/config/site";
import { siteContent } from "@/data/content";
import { X, Phone, MessageSquare } from "lucide-react";

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({ isOpen, onClose }) => {
  const { firmInfo } = siteContent;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#14213D]/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#FFFFFF] border border-[#A98B4F] rounded-md max-w-4xl w-full p-2 sm:p-4 space-y-4 relative shadow-2xl animate-hero-settle my-8 flex flex-col h-[85vh]">

        {/* Header Bar */}
        <div className="flex items-center justify-between border-b border-[#A98B4F]/30 pb-3 px-2 sm:px-4 pt-2">
          <div>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#14213D]">
              Discuss Your Legal Matter
            </h3>
            <p className="text-[10px] sm:text-xs text-[#6B6459] font-sans mt-0.5">
              Strictly Confidential Inquiry
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex gap-2 mr-2">
              <a
                href={firmInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 bg-emerald-800 text-white rounded text-[11px] font-sans font-medium inline-flex items-center gap-1.5 hover:bg-emerald-700 transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                WhatsApp
              </a>
              <a
                href={`tel:${firmInfo.phoneRaw}`}
                className="px-3 py-1.5 bg-[#14213D] text-[#F7F3EC] rounded text-[11px] font-mono inline-flex items-center gap-1.5 hover:bg-[#0F192E] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#A98B4F]" />
                Call Direct
              </a>
            </div>
            
            <button
              onClick={onClose}
              className="p-2 text-[#6B6459] hover:text-[#14213D] bg-gray-100 hover:bg-gray-200 rounded focus-visible:ring-2 focus-visible:ring-[#A98B4F] transition-colors"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        <div className="flex sm:hidden px-2 gap-2 pb-2 border-b border-[#A98B4F]/20">
            <a
              href={firmInfo.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-2 bg-emerald-800 text-white rounded text-[11px] font-sans font-medium inline-flex items-center justify-center gap-1.5"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              WhatsApp
            </a>
            <a
              href={`tel:${firmInfo.phoneRaw}`}
              className="flex-1 py-2 bg-[#14213D] text-[#F7F3EC] rounded text-[11px] font-mono inline-flex items-center justify-center gap-1.5"
            >
              <Phone className="w-3.5 h-3.5 text-[#A98B4F]" />
              Call Direct
            </a>
        </div>

        {/* Embedded Form */}
        <div className="flex-1 w-full bg-[#F7F3EC] rounded border border-[#A98B4F]/20 overflow-hidden relative">
          {siteConfig.googleFormEmbed ? (
            <iframe 
              src={siteConfig.googleFormUrl}
              width="100%"
              height="100%"
              frameBorder="0"
              marginHeight={0}
              marginWidth={0}
              title="Legal Query Form"
              className="absolute inset-0 w-full h-full"
            >
              Loading…
            </iframe>
          ) : (
            <div className="flex flex-col items-center justify-center h-full space-y-4 p-8 text-center">
              <p className="text-[#14213D] font-sans">
                Please click the button below to open our secure inquiry form in a new tab.
              </p>
              <a 
                href={siteConfig.googleFormUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-6 py-3 bg-[#A98B4F] text-[#14213D] font-semibold uppercase tracking-wider rounded hover:bg-[#8C713B] hover:text-white transition-colors"
              >
                Open Inquiry Form
              </a>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
