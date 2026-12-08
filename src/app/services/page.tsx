import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { SERVICES, SPECIALIST_ROLES } from "@/data/bactive";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Traffic management, event staffing, route diversion control, VIP valets, and party planning across Abu Dhabi and the UAE.",
};

export default function ServicesPage() {
  return (
    <div className="bg-[#09090B] text-white pt-20">
      {/* Page Header */}
      <section className="py-20 lg:py-28 border-b border-white/15 bg-arch-grid">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <h1 className="font-display text-6xl sm:text-8xl font-extrabold uppercase tracking-[-0.025em] leading-[0.88] max-w-4xl">
            Event &amp; Traffic Operations
          </h1>
          <p className="mt-6 text-base sm:text-xl text-zinc-300 max-w-2xl leading-relaxed">
            Every venue demands coordinated movement. Deploy our individual specialist units or commission a unified B Active field command.
          </p>
        </div>
      </section>

      {/* Alternating Monochrome Service Bands */}
      {SERVICES.map((service, index) => {
        const isLight = index % 2 === 0;
        return (
          <section
            key={service.id}
            id={service.slug}
            className={`py-20 lg:py-28 border-b ${
              isLight
                ? "bg-white text-[#09090B] border-[#09090B]/15"
                : "bg-[#09090B] text-white border-white/15"
            }`}
          >
            <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div
                className={`lg:col-span-6 ${
                  index % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <div className="relative aspect-[16/11] bg-[#09090B] overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.alt}
                    className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-700"
                  />
                </div>
              </div>

              <div
                className={`lg:col-span-6 space-y-6 ${
                  index % 2 === 1 ? "lg:order-1" : ""
                }`}
              >
                <h2 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-[-0.02em] leading-[0.94]">
                  {service.title}
                </h2>
                <p
                  className={`font-display text-2xl font-bold uppercase tracking-tight ${
                    isLight ? "text-[#52525B]" : "text-zinc-300"
                  }`}
                >
                  {service.headline}
                </p>
                <p
                  className={`text-base leading-relaxed ${
                    isLight ? "text-[#52525B]" : "text-zinc-300"
                  }`}
                >
                  {service.description}
                </p>

                <div
                  className={`grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t ${
                    isLight ? "border-[#09090B]/15" : "border-white/15"
                  }`}
                >
                  {service.deliverables.map((item) => (
                    <div key={item} className="flex items-start gap-2.5 text-sm">
                      <Check className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 flex flex-wrap items-center gap-3">
                  <Link
                    href={`/booking/?service=${encodeURIComponent(service.title)}`}
                    className={`inline-flex items-center gap-2 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] transition-colors ${
                      isLight
                        ? "bg-[#09090B] text-white hover:bg-zinc-800"
                        : "bg-white text-[#09090B] hover:bg-zinc-200"
                    }`}
                  >
                    <span>Book {service.title}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* Specialist Personnel Roster */}
      <section className="bg-white text-[#09090B] py-20 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-[-0.02em] leading-[0.95]">
              All You Will Need On Site
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#52525B] leading-relaxed">
              Mix and match roles under a single shift brief for smooth, end-to-end venue coverage.
            </p>
          </div>
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {SPECIALIST_ROLES.map((role) => (
              <div
                key={role}
                className="border border-[#09090B]/20 p-4 flex items-center justify-between"
              >
                <span className="font-display text-lg font-bold uppercase tracking-tight">
                  {role}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
