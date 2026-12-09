import React from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin, Mail, Phone } from "lucide-react";
import { COMPANY, SERVICES } from "@/data/bactive";

export function Footer() {
  return (
    <footer className="bg-[#000000] text-white border-t border-white/15 bg-arch-grid">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-20 pb-12">
        {/* Top Monumental CTA Band */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 border-b border-white/15 items-end">
          <div className="lg:col-span-8">
            <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl font-extrabold uppercase tracking-[-0.02em] leading-[0.9] text-white">
              Ready For Your Next Venue Deployment
            </h2>
          </div>
          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 lg:justify-end">
            <Link
              href="/booking/"
              className="inline-flex items-center justify-center gap-2 bg-white text-[#09090B] px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] hover:bg-zinc-200 transition-colors"
            >
              <span>Book Event Crew</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact/"
              className="inline-flex items-center justify-center gap-2 border border-white/30 text-white px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] hover:bg-white hover:text-[#09090B] transition-colors"
            >
              <span>Contact HQ</span>
            </Link>
          </div>
        </div>

        {/* Middle Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 py-16 border-b border-white/15">
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="inline-block">
              <img
                src="/logo.webp"
                alt="B Active Event Management"
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-zinc-400 leading-relaxed max-w-sm">
              {COMPANY.tagline} Guided by our operational standard:{" "}
              <span className="text-white font-medium">&ldquo;{COMPANY.motto}&rdquo;</span>.
            </p>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-400">
              Navigation
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/" className="text-zinc-200 hover:text-white underline-offset-4 hover:underline">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services/" className="text-zinc-200 hover:text-white underline-offset-4 hover:underline">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/events/" className="text-zinc-200 hover:text-white underline-offset-4 hover:underline">
                  Events Gallery
                </Link>
              </li>
              <li>
                <Link href="/about/" className="text-zinc-200 hover:text-white underline-offset-4 hover:underline">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/booking/" className="text-zinc-200 hover:text-white underline-offset-4 hover:underline">
                  Book Online
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="text-zinc-200 hover:text-white underline-offset-4 hover:underline">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-400">
              Core Services
            </h3>
            <ul className="space-y-3 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services/#${service.slug}`}
                    className="text-zinc-200 hover:text-white underline-offset-4 hover:underline"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-400">
              Abu Dhabi HQ
            </h3>
            <div className="space-y-3 text-sm text-zinc-300">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-white" />
                <span>{COMPANY.contact.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 shrink-0 text-white" />
                <a
                  href={`tel:${COMPANY.contact.phone}`}
                  className="hover:text-white underline-offset-4 hover:underline tabular-nums"
                >
                  {COMPANY.contact.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 shrink-0 text-white" />
                <a
                  href={`mailto:${COMPANY.contact.email}`}
                  className="hover:text-white underline-offset-4 hover:underline"
                >
                  {COMPANY.contact.email}
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500 uppercase tracking-[0.14em]">
          <p>© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</p>
          <p>Developed by MHAA Solutions.</p>
          <p>M-39 · Musaffah · Abu Dhabi · UAE</p>
        </div>
      </div>
    </footer>
  );
}
