"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { SERVICES } from "@/data/bactive";
import { MaskTextReveal, MagneticWrap } from "@/components/MotionPrimitives";

export function HomeServicesShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = SERVICES[activeIndex];

  return (
    <section className="bg-white text-[#09090B] py-24 lg:py-32 border-b border-[#09090B]/12 bg-arch-grid-light">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#09090B]/15">
          <MaskTextReveal className="max-w-2xl">
            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold uppercase tracking-[-0.02em] leading-[0.92]">
              Five Operational Disciplines Under One Command
            </h2>
          </MaskTextReveal>
          <Link
            href="/services/"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#09090B] border-b-2 border-[#09090B] pb-1 self-start lg:self-end hover:opacity-70 transition-opacity"
          >
            <span>Explore Full Capabilities</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pt-12 items-start">
          {/* Left: Interactive Typographic Index */}
          <div className="lg:col-span-5 divide-y divide-[#09090B]/15 border-b border-[#09090B]/15">
            {SERVICES.map((service, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className="relative w-full text-left py-6 transition-all duration-200 flex items-center justify-between gap-4 group pl-4"
                >
                  {isSelected && (
                    <motion.span
                      layoutId="serviceActiveBar"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute left-0 top-3 bottom-3 w-[3px] bg-[#09090B]"
                    />
                  )}
                  <div>
                    <span
                      className={`block font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight transition-colors ${
                        isSelected
                          ? "text-[#09090B]"
                          : "text-[#09090B]/40 group-hover:text-[#09090B]/80"
                      }`}
                    >
                      {service.title}
                    </span>
                    <AnimatePresence initial={false}>
                      {isSelected && (
                        <motion.span
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25 }}
                          className="block overflow-hidden text-sm text-[#52525B] mt-1.5 max-w-md leading-relaxed"
                        >
                          {service.summary}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </div>
                  <ArrowUpRight
                    className={`w-5 h-5 shrink-0 transition-transform duration-300 ${
                      isSelected
                        ? "text-[#09090B] translate-x-0 rotate-0"
                        : "text-[#09090B]/30 group-hover:text-[#09090B] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Kinetic Editorial Plate & Deliverables */}
          <div className="lg:col-span-7">
            <div className="bg-[#09090B] text-white overflow-hidden">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeService.image}
                    initial={{ clipPath: "inset(0 0 0 100%)", scale: 1.04 }}
                    animate={{ clipPath: "inset(0 0 0 0%)", scale: 1 }}
                    exit={{ clipPath: "inset(0 100% 0 0)" }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0"
                  >
                    <img
                      src={activeService.image}
                      alt={activeService.alt}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-transparent opacity-80 pointer-events-none" />
                <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-4 pointer-events-none">
                  <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-white">
                    {activeService.headline}
                  </h3>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-2xl">
                  {activeService.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-white/15">
                  {activeService.deliverables.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-zinc-200"
                    >
                      <Check className="w-4 h-4 shrink-0 mt-0.5 text-white" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-white/15">
                  <div className="flex flex-wrap gap-2">
                    {activeService.roles.map((role) => (
                      <span
                        key={role}
                        className="px-3 py-1 border border-white/25 text-xs uppercase tracking-[0.12em] text-zinc-200"
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                  <MagneticWrap>
                    <Link
                      href={`/booking/?service=${encodeURIComponent(activeService.title)}`}
                      className="inline-flex items-center gap-2 bg-white text-[#09090B] px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] hover:bg-zinc-200 transition-colors"
                    >
                      <span>Book This Unit</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </MagneticWrap>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
