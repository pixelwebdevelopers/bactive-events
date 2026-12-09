"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Mail, MessageCircle, Phone, MapPin } from "lucide-react";
import { COMPANY, SERVICES } from "@/data/bactive";
import { MaskTextReveal, MagneticWrap } from "@/components/MotionPrimitives";

export function HomeBookingForm() {
  const [service, setService] = useState<string>(SERVICES[0].title);
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !location.trim() || !date) {
      setError("Please fill in your name, email, event location, and date.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  const summaryText = [
    "B ACTIVE EVENT MANAGEMENT — WEBSITE INQUIRY",
    `Service: ${service}`,
    `Location: ${location}`,
    `Date: ${date}`,
    `Name: ${fullName}`,
    `Email: ${email}`,
    phone ? `Phone: ${phone}` : "",
    notes ? `Notes: ${notes}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappUrl = `https://wa.me/${COMPANY.contact.whatsappNumber}?text=${encodeURIComponent(
    summaryText
  )}`;
  const mailtoUrl = `mailto:${COMPANY.contact.email}?subject=${encodeURIComponent(
    `Event Inquiry: ${service} — ${date}`
  )}&body=${encodeURIComponent(summaryText)}`;

  return (
    <section
      id="book-now"
      className="bg-white text-[#09090B] py-24 lg:py-32 border-b border-[#09090B]/15"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left: Heading & Direct Contact Details */}
        <div className="lg:col-span-5 space-y-8">
          <MaskTextReveal>
            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold uppercase tracking-[-0.02em] leading-[0.92]">
              Request A Crew Or Event Quote
            </h2>
          </MaskTextReveal>
          <p className="text-base text-[#52525B] leading-relaxed max-w-md">
            Share your venue, date, and required discipline. Our Abu Dhabi operations desk responds promptly with crew availability and site coordination.
          </p>

          <div className="divide-y divide-[#09090B]/15 border-t border-b border-[#09090B]/15 text-sm">
            <div className="py-4 flex items-center gap-3">
              <Phone className="w-4 h-4 shrink-0 text-[#09090B]" />
              <a
                href={`tel:${COMPANY.contact.phone}`}
                className="font-bold hover:underline underline-offset-4 tabular-nums"
              >
                {COMPANY.contact.phoneDisplay}
              </a>
            </div>
            <div className="py-4 flex items-center gap-3">
              <Mail className="w-4 h-4 shrink-0 text-[#09090B]" />
              <a
                href={`mailto:${COMPANY.contact.email}`}
                className="font-bold hover:underline underline-offset-4"
              >
                {COMPANY.contact.email}
              </a>
            </div>
            <div className="py-4 flex items-start gap-3 text-[#52525B]">
              <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#09090B]" />
              <span>{COMPANY.contact.address}</span>
            </div>
          </div>
        </div>

        {/* Right: Interactive Form */}
        <div className="lg:col-span-7 border border-[#09090B]/15 bg-[#F4F4F5] p-6 sm:p-10">
          {submitted ? (
            <div className="space-y-6 py-4">
              <div className="inline-flex items-center gap-2 bg-[#09090B] text-white px-4 py-2 text-xs font-bold uppercase tracking-[0.16em]">
                <Check className="w-4 h-4" />
                <span>Request Ready To Dispatch</span>
              </div>
              <h3 className="font-display text-3xl sm:text-4xl font-extrabold uppercase">
                Send To Our Operations Desk
              </h3>
              <p className="text-sm text-[#52525B] max-w-lg">
                Your inquiry for <strong>{service}</strong> in <strong>{location}</strong> on{" "}
                <strong>{date}</strong> is ready. Choose WhatsApp for immediate dispatch or Email.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#09090B] text-white px-6 py-4 text-xs font-bold uppercase tracking-[0.16em] hover:bg-zinc-800 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send via WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href={mailtoUrl}
                  className="inline-flex items-center gap-2 border border-[#09090B] text-[#09090B] px-6 py-4 text-xs font-bold uppercase tracking-[0.16em] hover:bg-[#09090B] hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>Send via Email</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-4 py-4 text-xs font-bold uppercase tracking-[0.14em] text-[#52525B] underline underline-offset-4"
                >
                  Edit Form
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {error && (
                <div
                  role="alert"
                  className="border border-[#09090B] bg-white p-3.5 text-sm font-medium text-[#09090B]"
                >
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label
                    htmlFor="home-service"
                    className="block text-xs font-bold uppercase tracking-[0.14em]"
                  >
                    Service *
                  </label>
                  <select
                    id="home-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full border border-[#09090B]/25 bg-white px-4 py-3.5 text-sm focus:border-[#09090B] focus:outline-none"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                    <option value="Full Integrated Crew">Full Integrated Crew</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="home-date"
                    className="block text-xs font-bold uppercase tracking-[0.14em]"
                  >
                    Event Date *
                  </label>
                  <input
                    id="home-date"
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full border border-[#09090B]/25 bg-white px-4 py-3.5 text-sm focus:border-[#09090B] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2 space-y-2">
                  <label
                    htmlFor="home-location"
                    className="block text-xs font-bold uppercase tracking-[0.14em]"
                  >
                    Venue / Location *
                  </label>
                  <input
                    id="home-location"
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Abu Dhabi National Exhibition Centre / Yas Island"
                    className="w-full border border-[#09090B]/25 bg-white px-4 py-3.5 text-sm focus:border-[#09090B] focus:outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="home-name"
                    className="block text-xs font-bold uppercase tracking-[0.14em]"
                  >
                    Full Name *
                  </label>
                  <input
                    id="home-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your name"
                    className="w-full border border-[#09090B]/25 bg-white px-4 py-3.5 text-sm focus:border-[#09090B] focus:outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="home-email"
                    className="block text-xs font-bold uppercase tracking-[0.14em]"
                  >
                    Email Address *
                  </label>
                  <input
                    id="home-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full border border-[#09090B]/25 bg-white px-4 py-3.5 text-sm focus:border-[#09090B] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2 space-y-2">
                  <label
                    htmlFor="home-phone"
                    className="block text-xs font-bold uppercase tracking-[0.14em]"
                  >
                    Phone / WhatsApp Number
                  </label>
                  <input
                    id="home-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+971 50 ..."
                    className="w-full border border-[#09090B]/25 bg-white px-4 py-3.5 text-sm focus:border-[#09090B] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2 space-y-2">
                  <label
                    htmlFor="home-notes"
                    className="block text-xs font-bold uppercase tracking-[0.14em]"
                  >
                    Requirements / Headcount Notes
                  </label>
                  <textarea
                    id="home-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Number of marshals, ushers, VIP valets, or shift timings..."
                    className="w-full border border-[#09090B]/25 bg-white px-4 py-3.5 text-sm focus:border-[#09090B] focus:outline-none"
                  />
                </div>
              </div>

              <MagneticWrap>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2.5 bg-[#09090B] text-white px-8 py-4 text-xs font-bold uppercase tracking-[0.16em] hover:bg-zinc-800 transition-colors"
                >
                  <span>Book Online Now</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </MagneticWrap>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
