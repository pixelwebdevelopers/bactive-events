"use client";

import React, { useState } from "react";
import { MapPin, Phone, Mail, MessageCircle, ArrowUpRight, Check } from "lucide-react";
import { COMPANY } from "@/data/bactive";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please provide your name, email address, and inquiry message.");
      return;
    }
    setError("");
    setSent(true);
  };

  const whatsappUrl = `https://wa.me/${COMPANY.contact.whatsappNumber}?text=${encodeURIComponent(
    `Hello B Active Event Management,\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nMessage: ${message}`
  )}`;

  const mailtoUrl = `mailto:${COMPANY.contact.email}?subject=${encodeURIComponent(
    `Website Inquiry from ${name}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\n${message}`
  )}`;

  return (
    <div className="bg-[#09090B] text-white pt-20">
      {/* Header */}
      <section className="py-20 lg:py-24 border-b border-white/15 bg-arch-grid">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <h1 className="font-display text-6xl sm:text-8xl font-extrabold uppercase tracking-[-0.025em] leading-[0.88]">
            Contact Us
          </h1>
          <p className="mt-5 text-base sm:text-xl text-zinc-300 max-w-2xl leading-relaxed">
            Have a question about crew availability, site surveys, or event logistics? Our Abu Dhabi team is always ready to assist.
          </p>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="bg-white text-[#09090B] py-16 lg:py-24 border-b border-[#09090B]/15">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Direct Channels */}
          <div className="lg:col-span-5 space-y-8">
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight">
              Visit Our Office In Abu Dhabi
            </h2>

            <div className="divide-y divide-[#09090B]/15 border-t border-b border-[#09090B]/15">
              <div className="py-5 flex items-start gap-4">
                <MapPin className="w-5 h-5 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#52525B]">
                    Address
                  </p>
                  <p className="text-base font-medium mt-1">
                    {COMPANY.contact.address}
                  </p>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <Phone className="w-5 h-5 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#52525B]">
                    General Operations Phone
                  </p>
                  <a
                    href={`tel:${COMPANY.contact.phone}`}
                    className="text-base font-bold mt-1 inline-block hover:underline underline-offset-4 tabular-nums"
                  >
                    {COMPANY.contact.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <Phone className="w-5 h-5 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#52525B]">
                    Managing Director ({COMPANY.md.name})
                  </p>
                  <a
                    href={`tel:${COMPANY.md.phone}`}
                    className="text-base font-bold mt-1 inline-block hover:underline underline-offset-4 tabular-nums"
                  >
                    {COMPANY.md.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <Mail className="w-5 h-5 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#52525B]">
                    Email
                  </p>
                  <a
                    href={`mailto:${COMPANY.contact.email}`}
                    className="text-base font-bold mt-1 inline-block hover:underline underline-offset-4"
                  >
                    {COMPANY.contact.email}
                  </a>
                </div>
              </div>
            </div>

            <a
              href={`https://wa.me/${COMPANY.contact.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-[#09090B] text-white px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] hover:bg-zinc-800 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Message on WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* Right: Inquiry Form */}
          <div className="lg:col-span-7 border border-[#09090B]/15 p-6 sm:p-10 bg-[#F4F4F5]">
            {sent ? (
              <div className="space-y-6 py-6">
                <div className="inline-flex items-center gap-2 bg-[#09090B] text-white px-4 py-2 text-xs font-bold uppercase tracking-[0.16em]">
                  <Check className="w-4 h-4" />
                  <span>Message Ready</span>
                </div>
                <h3 className="font-display text-3xl sm:text-4xl font-extrabold uppercase">
                  Choose Your Delivery Channel
                </h3>
                <p className="text-sm text-[#52525B] max-w-lg">
                  Send your inquiry directly to B Active Event Management via WhatsApp or your email app.
                </p>
                <div className="flex flex-wrap gap-4">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#09090B] text-white px-6 py-4 text-xs font-bold uppercase tracking-[0.16em] hover:bg-zinc-800 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send via WhatsApp</span>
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
                    onClick={() => setSent(false)}
                    className="px-4 py-4 text-xs font-bold uppercase tracking-[0.14em] text-[#52525B] underline underline-offset-4"
                  >
                    Edit Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <h3 className="font-display text-3xl sm:text-4xl font-extrabold uppercase">
                  Send A Direct Inquiry
                </h3>

                {error && (
                  <div
                    role="alert"
                    className="border border-[#09090B] bg-white p-3.5 text-sm font-medium"
                  >
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-bold uppercase tracking-[0.14em]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full border border-[#09090B]/25 bg-white px-4 py-3.5 text-sm focus:border-[#09090B] focus:outline-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-bold uppercase tracking-[0.14em]"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full border border-[#09090B]/25 bg-white px-4 py-3.5 text-sm focus:border-[#09090B] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-bold uppercase tracking-[0.14em]"
                  >
                    Phone Number
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+971 50 ..."
                    className="w-full border border-[#09090B]/25 bg-white px-4 py-3.5 text-sm focus:border-[#09090B] focus:outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-bold uppercase tracking-[0.14em]"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your venue, dates, or staffing requirements..."
                    className="w-full border border-[#09090B]/25 bg-white px-4 py-3.5 text-sm focus:border-[#09090B] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2.5 bg-[#09090B] text-white px-8 py-4 text-xs font-bold uppercase tracking-[0.16em] hover:bg-zinc-800 transition-colors"
                >
                  <span>Prepare Inquiry</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Monochrome Map Band */}
      <section className="bg-[#09090B] py-16">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6">
            <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase">
              M-39 · Musaffah · Abu Dhabi
            </h2>
            <a
              href="https://maps.google.com/?q=M-39+Musaffah+Abu+Dhabi+United+Arab+Emirates"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-white border-b border-white pb-1 self-start"
            >
              <span>Open in Google Maps</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
          <div className="w-full h-80 sm:h-96 border border-white/15 overflow-hidden bg-zinc-900">
            <iframe
              title="B Active Event Management Abu Dhabi Location"
              src="https://www.google.com/maps?q=M-39,+Musaffah,+Abu+Dhabi,+United+Arab+Emirates&output=embed"
              className="w-full h-full grayscale invert contrast-125 opacity-85 border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
