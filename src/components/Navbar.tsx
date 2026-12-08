"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, Phone } from "lucide-react";
import { COMPANY } from "@/data/bactive";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services/" },
  { label: "Events", href: "/events/" },
  { label: "About", href: "/about/" },
  { label: "Contact", href: "/contact/" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/" || pathname === "";
    return pathname?.startsWith(href.replace(/\/$/, ""));
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 border-b border-white/15 ${
          scrolled || mobileOpen
            ? "bg-[#09090B]/95 backdrop-blur-md"
            : "bg-[#09090B]"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-20 flex items-center justify-between gap-6">
          <Link
            href="/"
            className="relative flex items-center shrink-0 group"
            aria-label="B Active Event Management Home"
          >
            <img
              src="/logo.webp"
              alt="B Active Event Management"
              className="h-11 sm:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </Link>

          <nav
            className="hidden lg:flex items-center gap-1"
            aria-label="Primary Navigation"
          >
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                    active
                      ? "text-white"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute bottom-0.5 left-4 right-4 h-[2px] bg-white" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <a
              href={`tel:${COMPANY.contact.phone}`}
              className="inline-flex items-center gap-2 text-xs font-medium tracking-wider text-zinc-300 hover:text-white transition-colors tabular-nums"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{COMPANY.contact.phoneDisplay}</span>
            </a>

            <Link
              href="/booking/"
              className="inline-flex items-center gap-2 bg-white text-[#09090B] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] hover:bg-zinc-200 transition-colors"
            >
              <span>Book Crew</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 border border-white/20 text-white hover:bg-white hover:text-[#09090B] transition-colors"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Fullscreen Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-[#09090B] pt-24 pb-10 px-6 flex flex-col justify-between lg:hidden overflow-y-auto">
          <nav className="flex flex-col border-t border-white/15" aria-label="Mobile Navigation">
            {[...NAV_LINKS, { label: "Book Crew", href: "/booking/" }].map(
              (item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between py-5 border-b border-white/15 font-display text-4xl font-bold uppercase tracking-tight transition-colors ${
                      active ? "text-white" : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-6 h-6" />
                  </Link>
                );
              }
            )}
          </nav>

          <div className="pt-8 space-y-4 text-sm text-zinc-400">
            <p className="text-white font-semibold">{COMPANY.contact.address}</p>
            <div className="flex flex-col gap-2">
              <a
                href={`tel:${COMPANY.contact.phone}`}
                className="text-white underline underline-offset-4 tabular-nums"
              >
                {COMPANY.contact.phoneDisplay}
              </a>
              <a
                href={`mailto:${COMPANY.contact.email}`}
                className="text-white underline underline-offset-4"
              >
                {COMPANY.contact.email}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
