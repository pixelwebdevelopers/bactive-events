"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ArrowUpRight, MapPin } from "lucide-react";
import { EVENT_GALLERY, type EventPhoto } from "@/data/bactive";
import { MaskTextReveal } from "@/components/MotionPrimitives";

const CATEGORIES: Array<"All" | EventPhoto["category"]> = [
  "All",
  "Traffic & Route",
  "Event Staffing",
  "VIP Valet",
  "Crowd & Venue",
];

export default function EventsPage() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | EventPhoto["category"]
  >("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    selectedCategory === "All"
      ? EVENT_GALLERY
      : EVENT_GALLERY.filter((item) => item.category === selectedCategory);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filtered.length) % filtered.length
    );
  }, [filtered.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filtered.length
    );
  }, [filtered.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activePhoto =
    lightboxIndex !== null ? filtered[lightboxIndex] ?? null : null;

  return (
    <div className="bg-[#09090B] text-white pt-20">
      {/* Header */}
      <section className="py-20 lg:py-24 border-b border-white/15 bg-arch-grid">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <MaskTextReveal>
              <h1 className="font-display text-6xl sm:text-8xl font-extrabold uppercase tracking-[-0.025em] leading-[0.88]">
                Events Archive
              </h1>
            </MaskTextReveal>
            <p className="mt-5 text-base sm:text-xl text-zinc-300 max-w-2xl leading-relaxed">
              Live deployments across Abu Dhabi and the UAE — filter by discipline or select any frame to inspect full-screen.
            </p>
          </div>
          <Link
            href="/booking/"
            className="inline-flex items-center gap-2 bg-white text-[#09090B] px-6 py-4 text-xs font-bold uppercase tracking-[0.16em] hover:bg-zinc-200 transition-colors self-start lg:self-end"
          >
            <span>Book Crew For Your Event</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="bg-white text-[#09090B] border-b border-[#09090B]/15 sticky top-20 z-30">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setLightboxIndex(null);
                  }}
                  className={`relative px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] border transition-colors ${
                    active
                      ? "text-white border-[#09090B]"
                      : "bg-transparent text-[#09090B] border-[#09090B]/20 hover:border-[#09090B]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="eventsCategoryBg"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 bg-[#09090B] -z-0"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#52525B] tabular-nums">
            {filtered.length} Field Frames
          </span>
        </div>
      </section>

      {/* Editorial Grid with Animated Layout Reflow */}
      <section className="bg-white text-[#09090B] py-14 lg:py-20">
        <motion.div
          layout
          className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((photo, idx) => (
              <motion.button
                layout
                key={photo.id}
                type="button"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setLightboxIndex(idx)}
                className="group text-left bg-[#09090B] text-white overflow-hidden focus-visible:outline-2 focus-visible:outline-[#09090B]"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={photo.src}
                    alt={photo.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 px-2.5 py-1 bg-[#09090B]/85 border border-white/20 text-[11px] font-bold uppercase tracking-[0.14em] text-white">
                    {photo.category}
                  </span>
                </div>
                <div className="p-5 space-y-1.5">
                  <h2 className="font-display text-2xl font-bold uppercase tracking-tight">
                    {photo.title}
                  </h2>
                  <p className="text-xs text-zinc-400 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span>{photo.location}</span>
                  </p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Animated Lightbox */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close lightbox"
              className="absolute top-6 right-6 w-11 h-11 border border-white/25 text-white flex items-center justify-center hover:bg-white hover:text-[#09090B] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={showPrev}
              aria-label="Previous image"
              className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 w-11 h-11 border border-white/25 text-white flex items-center justify-center hover:bg-white hover:text-[#09090B] transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <motion.div
              key={activePhoto.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-5xl w-full space-y-4"
            >
              <div className="relative max-h-[75vh] overflow-hidden flex items-center justify-center bg-[#09090B]">
                <img
                  src={activePhoto.src}
                  alt={activePhoto.title}
                  className="max-h-[75vh] w-auto object-contain"
                />
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-white border-t border-white/15 pt-4">
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase">
                    {activePhoto.title}
                  </h3>
                  <p className="text-sm text-zinc-400">{activePhoto.caption}</p>
                </div>
                <span className="text-xs uppercase tracking-[0.16em] text-zinc-400">
                  {activePhoto.category} · {activePhoto.location}
                </span>
              </div>
            </motion.div>

            <button
              type="button"
              onClick={showNext}
              aria-label="Next image"
              className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 w-11 h-11 border border-white/25 text-white flex items-center justify-center hover:bg-white hover:text-[#09090B] transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
