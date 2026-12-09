import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MapPin, Phone, Mail } from "lucide-react";
import { COMPANY, PROCESS_PHASES } from "@/data/bactive";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about B Active Event Management, our Managing Director Muhammad Saeed, and our operational ethos: Hire Character, Train Skill.",
};

export default function AboutPage() {
  return (
    <div className="bg-[#09090B] text-white pt-20">
      {/* Hero Band */}
      <section className="py-20 lg:py-28 border-b border-white/15 bg-arch-grid">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-8">
            <h1 className="font-display text-6xl sm:text-8xl font-extrabold uppercase tracking-[-0.025em] leading-[0.88]">
              Hire Character, Train Skill
            </h1>
            <p className="mt-6 text-base sm:text-xl text-zinc-300 max-w-2xl leading-relaxed">
              {COMPANY.tagline} Headquartered in Abu Dhabi, B Active Event Management unites disciplined field logistics with attentive guest hospitality.
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Link
              href="/booking/"
              className="inline-flex items-center gap-2 bg-white text-[#09090B] px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] hover:bg-zinc-200 transition-colors"
            >
              <span>Work With Our Team</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Crew Photo + Ethos */}
      <section className="bg-white text-[#09090B] py-20 lg:py-28 border-b border-[#09090B]/15">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] bg-[#09090B] overflow-hidden">
              <img
                src="/images/events/IMG_7192.JPG.webp"
                alt="B Active Event Management team at Manarat Al Saadiyat in Abu Dhabi"
                className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-700"
              />
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-[-0.02em] leading-[0.95]">
              Built On Accountability In The Field
            </h2>
            <p className="text-base text-[#52525B] leading-relaxed">
              Great events feel effortless to guests because every junction, entrance, shuttle bay, and VIP curb is backed by prepared people. We recruit for integrity and composure first, then train every marshal, usher, buggy driver, and valet to operate as one cohesive unit.
            </p>
            <p className="text-base text-[#52525B] leading-relaxed">
              From major cultural exhibitions at Manarat Al Saadiyat to night-time festival corridors and private gala arrivals, our teams take ownership from briefing to final egress.
            </p>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="bg-[#09090B] text-white py-20 lg:py-28 border-b border-white/15">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <h2 className="font-display text-5xl sm:text-6xl font-extrabold uppercase tracking-[-0.02em] leading-[0.94]">
              Leadership
            </h2>
            <div className="pt-4 border-t border-white/15 space-y-3">
              <p className="font-display text-3xl font-bold uppercase text-white">
                {COMPANY.md.name}
              </p>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-zinc-400">
                {COMPANY.md.role}
              </p>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                {COMPANY.md.bio}
              </p>
              <div className="pt-2 space-y-1.5 text-sm">
                <p className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-zinc-400" />
                  <a
                    href={`tel:${COMPANY.md.phone}`}
                    className="hover:underline underline-offset-4 tabular-nums"
                  >
                    {COMPANY.md.phoneDisplay}
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-zinc-400" />
                  <a
                    href={`mailto:${COMPANY.md.email}`}
                    className="hover:underline underline-offset-4"
                  >
                    {COMPANY.md.email}
                  </a>
                </p>
                <p className="flex items-center gap-2 text-zinc-400">
                  <MapPin className="w-4 h-4 shrink-0" />
                  <span>{COMPANY.contact.address}</span>
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 lg:border-l lg:border-white/15 lg:pl-12">
            <blockquote className="text-xl sm:text-2xl lg:text-[1.75rem] font-normal leading-relaxed text-zinc-200">
              &ldquo;{COMPANY.leadershipQuote}&rdquo;
            </blockquote>
          </div>
        </div>
      </section>

      {/* Four-Stage Protocol */}
      <section className="bg-white text-[#09090B] py-20 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <h2 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-[-0.02em] pb-10 border-b border-[#09090B]/15">
            How We Execute
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#09090B]/15 border-b border-[#09090B]/15">
            {PROCESS_PHASES.map((step) => (
              <div key={step.phase} className="py-8 md:px-6 first:md:pl-0 last:md:pr-0 space-y-3">
                <span className="font-display text-3xl font-bold text-[#52525B] tabular-nums">
                  {step.phase}
                </span>
                <h3 className="font-display text-2xl font-bold uppercase">
                  {step.title}
                </h3>
                <p className="text-sm text-[#52525B] leading-relaxed">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
