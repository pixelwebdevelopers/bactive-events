"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Check, MessageCircle, Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { COMPANY, SERVICES } from "@/data/bactive";

function BookingFormContent() {
  const searchParams = useSearchParams();

  const [service, setService] = useState<string>(SERVICES[0].title);
  const [location, setLocation] = useState<string>("");
  const [date, setDate] = useState<string>("");
  const [time, setTime] = useState<string>("");
  const [crewSize, setCrewSize] = useState<string>("10–25 Personnel");
  const [firstName, setFirstName] = useState<string>("");
  const [lastName, setLastName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [submitted, setSubmitted] = useState<boolean>(false);

  useEffect(() => {
    const paramService = searchParams.get("service");
    const paramEventType = searchParams.get("eventType");
    const paramGuests = searchParams.get("guests");
    const paramShift = searchParams.get("shift");
    const paramCrew = searchParams.get("crew");

    if (paramService) {
      const match = SERVICES.find(
        (s) => s.title.toLowerCase() === paramService.toLowerCase()
      );
      if (match) setService(match.title);
    }
    if (paramCrew) {
      setCrewSize(`${paramCrew} Personnel (Estimated)`);
    }
    if (paramEventType || paramGuests || paramShift) {
      const parts = [
        paramEventType ? `Format: ${paramEventType}` : "",
        paramGuests ? `Expected Attendance: ${Number(paramGuests).toLocaleString()} guests` : "",
        paramShift ? `Shift: ${paramShift}` : "",
      ].filter(Boolean);
      if (parts.length > 0) {
        setNotes(parts.join(" | "));
      }
    }
  }, [searchParams]);

  const buildSummaryText = () => {
    return [
      "B ACTIVE EVENT MANAGEMENT — CREW BOOKING REQUEST",
      `Service: ${service}`,
      `Location / Venue: ${location}`,
      `Date: ${date} | Start Time: ${time}`,
      `Estimated Crew: ${crewSize}`,
      `Contact: ${firstName} ${lastName}`,
      `Email: ${email}`,
      `Phone: ${phone || "Not provided"}`,
      notes ? `Operational Notes: ${notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!location.trim() || !date || !time || !firstName.trim() || !lastName.trim() || !email.trim()) {
      setError("Please complete all required fields marked with * before submitting.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  const whatsappUrl = `https://wa.me/${COMPANY.contact.whatsappNumber}?text=${encodeURIComponent(
    buildSummaryText()
  )}`;
  const mailtoUrl = `mailto:${COMPANY.contact.email}?subject=${encodeURIComponent(
    `Crew Booking Request: ${service} — ${date}`
  )}&body=${encodeURIComponent(buildSummaryText())}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
      {/* Left: Form */}
      <div className="lg:col-span-8 bg-white text-[#09090B] p-6 sm:p-10 lg:p-12">
        {submitted ? (
          <div className="space-y-8 py-4">
            <div className="inline-flex items-center gap-2 bg-[#09090B] text-white px-4 py-2 text-xs font-bold uppercase tracking-[0.16em]">
              <Check className="w-4 h-4" />
              <span>Booking Brief Prepared</span>
            </div>

            <div>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight">
                Dispatch Your Request
              </h2>
              <p className="mt-3 text-base text-[#52525B] leading-relaxed max-w-xl">
                Your operational brief is ready. Send it directly to our Abu Dhabi dispatch desk via WhatsApp for immediate coordination, or open it in your email client.
              </p>
            </div>

            <div className="border border-[#09090B]/20 bg-[#F4F4F5] p-6 space-y-2 text-sm">
              <p><strong>Service:</strong> {service}</p>
              <p><strong>Venue / Location:</strong> {location}</p>
              <p><strong>Date &amp; Time:</strong> {date} at {time}</p>
              <p><strong>Crew Estimate:</strong> {crewSize}</p>
              <p><strong>Organizer:</strong> {firstName} {lastName} ({email})</p>
              {notes && <p><strong>Notes:</strong> {notes}</p>}
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#09090B] text-white px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] hover:bg-zinc-800 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send via WhatsApp Dispatch</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href={mailtoUrl}
                className="inline-flex items-center gap-2.5 border border-[#09090B] text-[#09090B] px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] hover:bg-[#09090B] hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Send via Email</span>
              </a>

              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="px-5 py-4 text-xs font-bold uppercase tracking-[0.14em] text-[#52525B] hover:text-[#09090B] underline underline-offset-4"
              >
                Edit Details
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-8" noValidate>
            <div>
              <h2 className="font-display text-4xl font-extrabold uppercase tracking-tight">
                Book Online Now
              </h2>
              <p className="mt-2 text-sm text-[#52525B]">
                Fields marked with * are required to schedule a crew or site assessment.
              </p>
            </div>

            {error && (
              <div
                role="alert"
                className="border border-[#09090B] bg-[#F4F4F5] p-4 text-sm font-medium text-[#09090B]"
              >
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label
                  htmlFor="booking-service"
                  className="block text-xs font-bold uppercase tracking-[0.14em]"
                >
                  Service *
                </label>
                <select
                  id="booking-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full border border-[#09090B]/25 bg-white px-4 py-3.5 text-sm focus:border-[#09090B] focus:outline-none"
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                  <option value="Full Integrated Crew (All Disciplines)">
                    Full Integrated Crew (All Disciplines)
                  </option>
                </select>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="booking-crew"
                  className="block text-xs font-bold uppercase tracking-[0.14em]"
                >
                  Estimated Crew Size
                </label>
                <input
                  id="booking-crew"
                  type="text"
                  value={crewSize}
                  onChange={(e) => setCrewSize(e.target.value)}
                  placeholder="e.g. 15 Marshals & Ushers"
                  className="w-full border border-[#09090B]/25 bg-white px-4 py-3.5 text-sm focus:border-[#09090B] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2 space-y-2">
                <label
                  htmlFor="booking-location"
                  className="block text-xs font-bold uppercase tracking-[0.14em]"
                >
                  Venue / Location *
                </label>
                <input
                  id="booking-location"
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Manarat Al Saadiyat, Abu Dhabi"
                  className="w-full border border-[#09090B]/25 bg-white px-4 py-3.5 text-sm focus:border-[#09090B] focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="booking-date"
                  className="block text-xs font-bold uppercase tracking-[0.14em]"
                >
                  Event Date *
                </label>
                <input
                  id="booking-date"
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full border border-[#09090B]/25 bg-white px-4 py-3.5 text-sm focus:border-[#09090B] focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="booking-time"
                  className="block text-xs font-bold uppercase tracking-[0.14em]"
                >
                  Shift Start Time *
                </label>
                <input
                  id="booking-time"
                  type="time"
                  required
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full border border-[#09090B]/25 bg-white px-4 py-3.5 text-sm focus:border-[#09090B] focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="booking-first"
                  className="block text-xs font-bold uppercase tracking-[0.14em]"
                >
                  First Name *
                </label>
                <input
                  id="booking-first"
                  type="text"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="First name"
                  className="w-full border border-[#09090B]/25 bg-white px-4 py-3.5 text-sm focus:border-[#09090B] focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="booking-last"
                  className="block text-xs font-bold uppercase tracking-[0.14em]"
                >
                  Last Name *
                </label>
                <input
                  id="booking-last"
                  type="text"
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Last name"
                  className="w-full border border-[#09090B]/25 bg-white px-4 py-3.5 text-sm focus:border-[#09090B] focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="booking-email"
                  className="block text-xs font-bold uppercase tracking-[0.14em]"
                >
                  Email Address *
                </label>
                <input
                  id="booking-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full border border-[#09090B]/25 bg-white px-4 py-3.5 text-sm focus:border-[#09090B] focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="booking-phone"
                  className="block text-xs font-bold uppercase tracking-[0.14em]"
                >
                  Phone / WhatsApp
                </label>
                <input
                  id="booking-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+971 50 ..."
                  className="w-full border border-[#09090B]/25 bg-white px-4 py-3.5 text-sm focus:border-[#09090B] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2 space-y-2">
                <label
                  htmlFor="booking-notes"
                  className="block text-xs font-bold uppercase tracking-[0.14em]"
                >
                  Operational Brief / Special Requirements
                </label>
                <textarea
                  id="booking-notes"
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Specify gate count, VIP valet volume, buggy routes, or uniform requirements..."
                  className="w-full border border-[#09090B]/25 bg-white px-4 py-3.5 text-sm focus:border-[#09090B] focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#09090B] text-white px-8 py-4 text-xs font-bold uppercase tracking-[0.16em] hover:bg-zinc-800 transition-colors"
            >
              <span>Prepare Booking Brief</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </form>
        )}
      </div>

      {/* Right: Direct Dispatch Info */}
      <aside className="lg:col-span-4 space-y-8 border border-white/15 p-8">
        <div>
          <h3 className="font-display text-3xl font-bold uppercase tracking-tight">
            Direct Dispatch Desk
          </h3>
          <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
            Need urgent marshals, route controllers, or VIP valet coverage in Abu Dhabi? Reach our operations line directly.
          </p>
        </div>

        <div className="space-y-4 pt-4 border-t border-white/15 text-sm">
          <div className="flex items-start gap-3">
            <Phone className="w-4 h-4 shrink-0 mt-1 text-white" />
            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-zinc-400">
                Operations Line
              </p>
              <a
                href={`tel:${COMPANY.contact.phone}`}
                className="text-white font-semibold hover:underline underline-offset-4 tabular-nums"
              >
                {COMPANY.contact.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Mail className="w-4 h-4 shrink-0 mt-1 text-white" />
            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-zinc-400">
                Email
              </p>
              <a
                href={`mailto:${COMPANY.contact.email}`}
                className="text-white font-semibold hover:underline underline-offset-4"
              >
                {COMPANY.contact.email}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <MapPin className="w-4 h-4 shrink-0 mt-1 text-white" />
            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-zinc-400">
                Headquarters
              </p>
              <p className="text-zinc-200">{COMPANY.contact.address}</p>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}

export default function BookingPage() {
  return (
    <div className="bg-[#09090B] text-white pt-20">
      <section className="py-20 lg:py-24 border-b border-white/15 bg-arch-grid">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <h1 className="font-display text-6xl sm:text-8xl font-extrabold uppercase tracking-[-0.025em] leading-[0.88]">
            Book Event Crew
          </h1>
          <p className="mt-5 text-base sm:text-xl text-zinc-300 max-w-2xl leading-relaxed">
            Reserve Traffic Marshals, Ushers, Buggy Drivers, Route Controllers, VIP Valets, or full-service event operations.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <Suspense
            fallback={
              <div className="bg-white text-[#09090B] p-12 text-sm uppercase tracking-widest">
                Loading booking form...
              </div>
            }
          >
            <BookingFormContent />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
