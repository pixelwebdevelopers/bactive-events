"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Users, Clock, MapPin } from "lucide-react";
import {
  AnimatedNumber,
  MagneticWrap,
  MaskTextReveal,
} from "@/components/MotionPrimitives";

const EVENT_TYPES = [
  { id: "Exhibition & Summit", label: "Exhibition & Summit", ratio: 1.0 },
  { id: "Festival & Public Concert", label: "Festival & Concert", ratio: 1.35 },
  { id: "Road & Route Event", label: "Road & Route Event", ratio: 1.45 },
  { id: "VIP Gala & Valet", label: "VIP Gala & Valet", ratio: 0.9 },
  { id: "Private Party", label: "Private Party", ratio: 0.75 },
] as const;

const SHIFT_MODES = [
  { id: "Day Shift (8h)", label: "Day Shift (8h)" },
  { id: "Night Shift (8h)", label: "Night Shift (8h)" },
  { id: "Full Day / Multi-Day", label: "Full Day / Multi-Day" },
] as const;

export function CrewConfigurator() {
  const [eventType, setEventType] = useState<string>(EVENT_TYPES[0].id);
  const [guests, setGuests] = useState<number>(1500);
  const [shift, setShift] = useState<string>(SHIFT_MODES[0].id);

  const selectedType =
    EVENT_TYPES.find((t) => t.id === eventType) ?? EVENT_TYPES[0];
  const baseFactor = (guests / 500) * selectedType.ratio;

  const trafficMarshals = Math.max(2, Math.round(baseFactor * 2.5));
  const ushersAndCrowd = Math.max(4, Math.round(baseFactor * 4.5));
  const routeOrValet =
    eventType === "VIP Gala & Valet"
      ? Math.max(4, Math.round(baseFactor * 3))
      : Math.max(2, Math.round(baseFactor * 1.8));
  const supervisors = Math.max(1, Math.ceil((trafficMarshals + ushersAndCrowd) / 14));
  const totalCrew = trafficMarshals + ushersAndCrowd + routeOrValet + supervisors;

  const bookingQuery = `/booking/?eventType=${encodeURIComponent(
    eventType
  )}&guests=${guests}&shift=${encodeURIComponent(shift)}&crew=${totalCrew}`;

  return (
    <section className="bg-[#09090B] text-white py-24 lg:py-32 border-b border-white/15 bg-arch-grid">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Controls */}
          <div className="lg:col-span-7 space-y-10">
            <div>
              <MaskTextReveal>
                <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold uppercase tracking-[-0.02em] leading-[0.92]">
                  Estimate Your Field Deployment
                </h2>
              </MaskTextReveal>
              <p className="text-zinc-400 text-base mt-4 max-w-xl leading-relaxed">
                Configure your event format, expected attendance, and shift window to preview a recommended B Active unit structure before requesting a formal site survey.
              </p>
            </div>

            {/* Event Format Selector with Sliding Highlight */}
            <div className="space-y-3">
              <label className="block text-xs font-bold uppercase tracking-[0.16em] text-zinc-400">
                Event Format
              </label>
              <div className="flex flex-wrap gap-2.5">
                {EVENT_TYPES.map((type) => {
                  const active = eventType === type.id;
                  return (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => setEventType(type.id)}
                      className={`relative px-4 py-2.5 text-xs font-bold uppercase tracking-[0.12em] border transition-colors ${
                        active
                          ? "text-[#09090B] border-white"
                          : "bg-transparent text-zinc-300 border-white/20 hover:border-white"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="eventTypePill"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          className="absolute inset-0 bg-white -z-0"
                        />
                      )}
                      <span className="relative z-10">{type.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Guest Attendance Slider */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="guest-range"
                  className="text-xs font-bold uppercase tracking-[0.16em] text-zinc-400"
                >
                  Expected Attendance
                </label>
                <span className="font-display text-3xl font-bold tabular-nums text-white">
                  <AnimatedNumber value={guests} /> Guests
                </span>
              </div>
              <input
                id="guest-range"
                type="range"
                min={100}
                max={10000}
                step={100}
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full h-1.5 bg-zinc-800 appearance-none cursor-pointer accent-white"
              />
              <div className="flex justify-between text-xs text-zinc-500 tabular-nums">
                <span>100</span>
                <span>2,500</span>
                <span>5,000</span>
                <span>7,500</span>
                <span>10,000+</span>
              </div>
            </div>

            {/* Shift Window */}
            <div className="space-y-3">
              <label className="block text-xs font-bold uppercase tracking-[0.16em] text-zinc-400">
                Operational Window
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {SHIFT_MODES.map((mode) => {
                  const active = shift === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setShift(mode.id)}
                      className={`relative px-4 py-3 text-xs font-bold uppercase tracking-[0.12em] border text-center transition-colors ${
                        active
                          ? "text-[#09090B] border-white"
                          : "bg-transparent text-zinc-300 border-white/20 hover:border-white"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="shiftModePill"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          className="absolute inset-0 bg-white -z-0"
                        />
                      )}
                      <span className="relative z-10">{mode.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Live Unit Breakdown */}
          <div className="lg:col-span-5 bg-white text-[#09090B] p-8 sm:p-10">
            <div className="flex items-baseline justify-between pb-6 border-b border-[#09090B]/15">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#52525B]">
                  Recommended Unit
                </p>
                <p className="font-display text-6xl font-extrabold tabular-nums mt-1">
                  <AnimatedNumber value={totalCrew} /> Personnel
                </p>
              </div>
              <Users className="w-7 h-7 text-[#09090B]" />
            </div>

            <div className="divide-y divide-[#09090B]/12 py-4">
              <div className="py-3.5 flex items-center justify-between text-sm">
                <span className="text-[#52525B] font-medium">Traffic Marshals</span>
                <span className="font-bold tabular-nums">
                  <AnimatedNumber value={trafficMarshals} /> Marshals
                </span>
              </div>
              <div className="py-3.5 flex items-center justify-between text-sm">
                <span className="text-[#52525B] font-medium">Ushers &amp; Crowd Control</span>
                <span className="font-bold tabular-nums">
                  <AnimatedNumber value={ushersAndCrowd} /> Staff
                </span>
              </div>
              <div className="py-3.5 flex items-center justify-between text-sm">
                <span className="text-[#52525B] font-medium">
                  {eventType === "VIP Gala & Valet"
                    ? "VIP Valet & Curbside"
                    : "Route & Buggy Controllers"}
                </span>
                <span className="font-bold tabular-nums">
                  <AnimatedNumber value={routeOrValet} /> Specialists
                </span>
              </div>
              <div className="py-3.5 flex items-center justify-between text-sm">
                <span className="text-[#52525B] font-medium">Shift Supervisors</span>
                <span className="font-bold tabular-nums">
                  <AnimatedNumber value={supervisors} /> Leads
                </span>
              </div>
            </div>

            <div className="pt-4 pb-6 border-t border-[#09090B]/15 space-y-2 text-xs text-[#52525B]">
              <p className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#09090B]" />
                <span>Window: {shift}</span>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#09090B]" />
                <span>Final headcount confirmed after venue/route survey.</span>
              </p>
            </div>

            <MagneticWrap className="w-full" strength={0.12}>
              <Link
                href={bookingQuery}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#09090B] text-white px-6 py-4 text-xs font-bold uppercase tracking-[0.16em] hover:bg-zinc-800 transition-colors"
              >
                <span>Lock Estimate &amp; Book Crew</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </MagneticWrap>
          </div>
        </div>
      </div>
    </section>
  );
}
