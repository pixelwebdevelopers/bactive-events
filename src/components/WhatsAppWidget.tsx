"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { COMPANY } from "@/data/bactive";

export function WhatsAppWidget() {
  const message = encodeURIComponent(
    "Hello B Active Event Management, I would like to inquire about event staffing / traffic / VIP valet services."
  );

  return (
    <a
      href={`https://wa.me/${COMPANY.contact.whatsappNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with B Active Event Management on WhatsApp"
      className="fixed bottom-6 right-6 z-40 group inline-flex items-center gap-3 bg-white text-[#09090B] border border-[#09090B]/20 px-4 py-3 shadow-[0_12px_32px_rgba(0,0,0,0.45)] hover:bg-zinc-200 transition-all duration-300"
    >
      <MessageCircle className="w-5 h-5 shrink-0" />
      <span className="hidden sm:inline text-xs font-bold uppercase tracking-[0.14em]">
        WhatsApp Dispatch
      </span>
    </a>
  );
}
