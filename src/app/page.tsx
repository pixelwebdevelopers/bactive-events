"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import {
  COMPANY,
  EVENT_GALLERY,
  FAQS,
  PROCESS_PHASES,
  SPECIALIST_ROLES,
} from "@/data/bactive";
import { HeroSlideshow } from "@/components/HeroSlideshow";
import { HomeServicesShowcase } from "@/components/HomeServicesShowcase";
import { CrewConfigurator } from "@/components/CrewConfigurator";
import { HomeBookingForm } from "@/components/HomeBookingForm";
import {
  MaskTextReveal,
  CurtainImageReveal,
  MagneticWrap,
} from "@/components/MotionPrimitives";

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const previewPhotos = EVENT_GALLERY.slice(0, 6);

  return (
    <div className="bg-[#09090B] text-white">
      {/* ============================================================ */}
      {/* 1. KINETIC FULL-COLOR HERO SLIDESHOW                         */}
      {/* ============================================================ */}
      <HeroSlideshow />

      {/* ============================================================ */}
      {/* 2. SPECIALIST ROLES MARQUEE (PURE WHITE BAND)                */}
      {/* ============================================================ */}
      <section className="bg-white text-[#09090B] py-5 border-b border-[#09090B]/15 overflow-hidden">
        <div className="animate-bactive-marquee items-center">
          {[...SPECIALIST_ROLES, ...SPECIALIST_ROLES, ...SPECIALIST_ROLES].map(
            (role, i) => (
              <div key={`${role}-${i}`} className="flex items-center">
                <span className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight px-6 whitespace-nowrap">
                  {role}
                </span>
                <span className="w-2 h-2 bg-[#09090B] shrink-0" aria-hidden="true" />
              </div>
            )
          )}
        </div>
      </section>

      {/* ============================================================ */}
      {/* 3. INTERACTIVE FIVE-DISCIPLINE SHOWCASE (PURE WHITE BAND)    */}
      {/* ============================================================ */}
      <HomeServicesShowcase />

      {/* ============================================================ */}
      {/* 4. FIELD EXECUTION PROTOCOL (OBSIDIAN BAND)                  */}
      {/* ============================================================ */}
      <section className="bg-[#09090B] text-white py-24 lg:py-32 border-b border-white/15">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <MaskTextReveal>
                <h2 className="font-display text-5xl sm:text-6xl font-extrabold uppercase tracking-[-0.02em] leading-[0.94]">
                  From Site Mapping To Final Egress
                </h2>
              </MaskTextReveal>
              <p className="mt-5 text-zinc-400 text-base leading-relaxed max-w-md">
                Every venue presents distinct traffic arteries, guest expectations, and crowd dynamics. Our four-stage protocol keeps operations calm under pressure.
              </p>
              <div className="mt-8">
                <Link
                  href="/about/"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-white border-b border-white pb-1 hover:opacity-75 transition-opacity"
                >
                  <span>About Our Methodology</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-white/15 border-t border-b border-white/15">
              {PROCESS_PHASES.map((item, idx) => (
                <motion.div
                  key={item.phase}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="py-8 grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline"
                >
                  <span className="sm:col-span-2 font-display text-3xl font-bold text-zinc-500 tabular-nums">
                    {item.phase}
                  </span>
                  <div className="sm:col-span-10 space-y-2">
                    <h3 className="font-display text-3xl font-bold uppercase tracking-tight text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 5. INTERACTIVE CREW CONFIGURATOR                             */}
      {/* ============================================================ */}
      <CrewConfigurator />

      {/* ============================================================ */}
      {/* 6. ASYMMETRIC FIELD ARCHIVE PREVIEW (PURE WHITE BAND)        */}
      {/* ============================================================ */}
      <section className="bg-white text-[#09090B] py-24 lg:py-32 border-b border-[#09090B]/15">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-12 border-b border-[#09090B]/15">
            <MaskTextReveal>
              <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold uppercase tracking-[-0.02em] leading-[0.92]">
                In The Field
              </h2>
            </MaskTextReveal>
            <MagneticWrap className="self-start sm:self-end">
              <Link
                href="/events/"
                className="inline-flex items-center gap-2 bg-[#09090B] text-white px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] hover:bg-zinc-800 transition-colors"
              >
                <span>View Full Events Archive</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </MagneticWrap>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-12">
            {/* Lead Wide Plate */}
            <CurtainImageReveal className="md:col-span-8">
              <Link
                href="/events/"
                className="block group relative aspect-[16/10] bg-[#09090B] overflow-hidden"
              >
                <img
                  src={previewPhotos[0].src}
                  alt={previewPhotos[0].title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.16em] text-zinc-300">
                      {previewPhotos[0].category} · {previewPhotos[0].location}
                    </p>
                    <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase mt-1">
                      {previewPhotos[0].title}
                    </h3>
                  </div>
                  <ArrowUpRight className="w-6 h-6 shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </Link>
            </CurtainImageReveal>

            {/* Tall Side Plate */}
            <CurtainImageReveal className="md:col-span-4" delay={0.1}>
              <Link
                href="/events/"
                className="block h-full group relative aspect-[4/5] md:aspect-auto bg-[#09090B] overflow-hidden"
              >
                <img
                  src={previewPhotos[1].src}
                  alt={previewPhotos[1].title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <p className="text-xs uppercase tracking-[0.16em] text-zinc-300">
                    {previewPhotos[1].category}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase mt-1">
                    {previewPhotos[1].title}
                  </h3>
                </div>
              </Link>
            </CurtainImageReveal>

            {/* Bottom 4 Editorial Frames */}
            {previewPhotos.slice(2, 6).map((photo, idx) => (
              <CurtainImageReveal
                key={photo.id}
                className="md:col-span-3"
                delay={0.06 * idx}
              >
                <Link
                  href="/events/"
                  className="block group relative aspect-[4/5] bg-[#09090B] overflow-hidden"
                >
                  <img
                    src={photo.src}
                    alt={photo.title}
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <p className="text-[11px] uppercase tracking-[0.14em] text-zinc-300">
                      {photo.location}
                    </p>
                    <h3 className="font-display text-xl font-bold uppercase mt-0.5 leading-tight">
                      {photo.title}
                    </h3>
                  </div>
                </Link>
              </CurtainImageReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 7. LEADERSHIP STATEMENT (OBSIDIAN BAND, IMAGE ON LEFT)       */}
      {/* ============================================================ */}
      <section className="bg-[#09090B] text-white py-24 lg:py-32 border-b border-white/15">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <CurtainImageReveal className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden border border-white/15 bg-zinc-900">
                <img
                  src="/images/muhammad-saeed.webp"
                  alt="Muhammad Saeed, Managing Director of B Active Event Management"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </CurtainImageReveal>

            <div className="lg:col-span-7 space-y-8">
              <MaskTextReveal>
                <blockquote className="text-lg sm:text-xl lg:text-2xl font-normal leading-relaxed text-zinc-200">
                  &ldquo;{COMPANY.leadershipQuote}&rdquo;
                </blockquote>
              </MaskTextReveal>

              <div className="pt-6 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 gap-6 items-start">
                <div>
                  <p className="font-display text-3xl font-bold uppercase text-white">
                    {COMPANY.md.name}
                  </p>
                  <p className="text-xs uppercase tracking-[0.16em] text-zinc-400 mt-1">
                    {COMPANY.md.role}
                  </p>
                  <div className="pt-3 flex flex-col gap-1.5 text-sm">
                    <a
                      href={`tel:${COMPANY.md.phone}`}
                      className="text-white hover:underline underline-offset-4 tabular-nums"
                    >
                      {COMPANY.md.phoneDisplay}
                    </a>
                    <a
                      href={`mailto:${COMPANY.md.email}`}
                      className="text-zinc-300 hover:text-white underline underline-offset-4"
                    >
                      {COMPANY.md.email}
                    </a>
                  </div>
                </div>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  {COMPANY.md.bio}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 8. HOME BOOKING & INQUIRY FORM (PURE WHITE BAND)             */}
      {/* ============================================================ */}
      <HomeBookingForm />

      {/* ============================================================ */}
      {/* 9. OPERATIONAL FAQS (OBSIDIAN BAND)                          */}
      {/* ============================================================ */}
      <section className="bg-[#09090B] text-white py-24 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <MaskTextReveal>
              <h2 className="font-display text-5xl sm:text-6xl font-extrabold uppercase tracking-[-0.02em] leading-[0.94]">
                Operational Questions
              </h2>
            </MaskTextReveal>
            <p className="mt-4 text-sm text-zinc-400 leading-relaxed">
              Direct answers on crew deployment, UAE coverage, and booking lead times.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-white/15 border-t border-b border-white/15">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question} className="py-6">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-6 text-left group"
                    aria-expanded={isOpen}
                  >
                    <span className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white">
                      {faq.question}
                    </span>
                    <span className="w-9 h-9 border border-white/25 flex items-center justify-center shrink-0 group-hover:bg-white group-hover:text-[#09090B] transition-colors">
                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.25 }}
                        className="inline-flex"
                      >
                        <Plus className="w-4 h-4" />
                      </motion.span>
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="mt-4 text-sm sm:text-base text-zinc-300 leading-relaxed max-w-2xl">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
