"use client";

import { useState } from "react";
import Image from "next/image";
import { WhatsAppIcon, PhoneIcon } from "@/components/Icons";
import { BRAND, LEADERSHIP_TEAM } from "@/data/portfolioData";

const EVENT_CATEGORIES = [
  {
    id: "Weddings",
    label: "Weddings",
    hint: "Ceremonies, Receptions & Rituals",
    image: "/images/floral-stage-aisle.jpg",
  },
  {
    id: "Social Events",
    label: "Social Events",
    hint: "Birthdays, Showers & Milestones",
    image: "/images/milestone-seventy.jpg",
  },
  {
    id: "Corporate Events",
    label: "Corporate",
    hint: "Galas, Summits & Offsites",
    image: "/images/corporate-pr-gala.jpg",
  },
  {
    id: "PR Events",
    label: "PR Events",
    hint: "Brand Launches & Showcases",
    image: "/images/candelabra-tablescape.jpg",
  },
  {
    id: "Workshops",
    label: "Workshops",
    hint: "Curated Sessions & Panels",
    image: "/images/corporate-workshop-mic.jpg",
  },
];

const SERVICE_OPTIONS = [
  "Catering & Food Tasting",
  "Music, DJs & Live Bands",
  "Live Stations & Games",
  "Photo-Booths & Keepsakes",
  "Ceremony Rings & Return Gifts",
  "Photography & Make-Up",
  "Guest Stays & Logistics",
  "Venues & Mood Boards",
  "Decor & Florists",
];

const GUEST_TIERS = [
  "Under 100",
  "150 – 300",
  "300 – 600",
  "600+ Guests",
];

const STEPS = [
  { id: 1, label: "Occasion" },
  { id: 2, label: "Experience" },
  { id: 3, label: "Details" },
];

export default function ConsultationForm({ defaultStyle = "" }) {
  const [step, setStep] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState(
    EVENT_CATEGORIES[0].id
  );
  const [selectedServices, setSelectedServices] = useState([
    "Catering & Food Tasting",
    "Music, DJs & Live Bands",
  ]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    city: "Chennai",
    date: "",
    guests: GUEST_TIERS[1],
    notes: defaultStyle
      ? `Interested in a direction inspired by "${defaultStyle}".`
      : "",
  });
  const [submitted, setSubmitted] = useState(false);

  const toggleService = (service) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service]
    );
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappSummary = encodeURIComponent(
    `Hello Opulent Event Planners! I would like to enquire about ${selectedCategory}${
      formData.city ? ` in ${formData.city}` : ""
    }${formData.date ? ` on ${formData.date}` : ""} (${formData.guests}).${
      selectedServices.length
        ? ` Services: ${selectedServices.join(", ")}.`
        : ""
    }${formData.name ? ` — ${formData.name}` : ""}`
  );

  if (submitted) {
    return (
      <div className="bg-[#0F2C27] text-[#F7F4ED] rounded-xl p-8 sm:p-11 shadow-[0_24px_60px_rgba(8,28,25,0.22)]">
        <div className="w-12 h-12 rounded-full bg-[#E6C78B]/15 border border-[#E6C78B] text-[#E6C78B] flex items-center justify-center text-xl mb-6">
          ✓
        </div>
        <span className="eyebrow text-[#E6C78B] block">
          Brief Received · Response within 12 hrs
        </span>
        <h3 className="text-3xl sm:text-4xl text-[#F7F4ED] mt-2">
          Thank you, {formData.name || "Friend"}.
        </h3>
        <p className="text-base text-[#F7F4ED]/80 mt-3 leading-relaxed max-w-lg">
          Chelsea Rawlin, Sudhakar Samuel, and the {BRAND.name} team will review
          your brief and connect within 12 hours.
        </p>

        <div className="mt-7 p-5 rounded-lg bg-white/5 border border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-[11px] uppercase tracking-[0.16em] text-[#E6C78B] block">
              Occasion
            </span>
            <span className="text-[#F7F4ED] mt-0.5 block">
              {selectedCategory} · {formData.guests}
            </span>
          </div>
          <div>
            <span className="text-[11px] uppercase tracking-[0.16em] text-[#E6C78B] block">
              Location &amp; Date
            </span>
            <span className="text-[#F7F4ED] mt-0.5 block">
              {formData.city || "Chennai"}
              {formData.date ? ` · ${formData.date}` : ""}
            </span>
          </div>
          {selectedServices.length > 0 && (
            <div className="sm:col-span-2">
              <span className="text-[11px] uppercase tracking-[0.16em] text-[#E6C78B] block">
                Curated Services
              </span>
              <span className="text-[#F7F4ED]/85 mt-0.5 block">
                {selectedServices.join(" · ")}
              </span>
            </div>
          )}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-end gap-4">
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setStep(1);
              setFormData({
                name: "",
                email: "",
                phone: "",
                city: "Chennai",
                date: "",
                guests: GUEST_TIERS[1],
                notes: "",
              });
            }}
            className="text-xs uppercase tracking-[0.16em] text-[#F7F4ED]/75 hover:text-[#E6C78B] underline underline-offset-4 cursor-pointer"
          >
            Start New Brief
          </button>
          <a
            href={`https://wa.me/919940014000?text=${whatsappSummary}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3.5 py-1 text-[#F7F4ED] hover:text-[#E6C78B] transition-colors"
          >
            <span className="relative text-xs sm:text-sm uppercase tracking-[0.2em] font-semibold">
              Continue on WhatsApp
              <span className="block h-[1px] bg-[#E6C78B] mt-1 origin-left scale-x-50 group-hover:scale-x-100 transition-transform duration-300" />
            </span>
            <span
              aria-hidden="true"
              className="w-10 h-10 rounded-full bg-gradient-to-br from-[#F5E1B3] via-[#E0BA6F] to-[#C99E4E] text-[#071A17] shadow-[0_6px_18px_rgba(5,18,16,0.4)] flex items-center justify-center transition-transform duration-300 group-hover:scale-105 group-hover:translate-x-0.5"
            >
              <WhatsAppIcon className="w-4 h-4" />
            </span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-[#162622]/10 shadow-[0_20px_56px_rgba(15,44,39,0.08)] overflow-hidden">
      {/* Live Animated Top Progress Track */}
      <div className="h-1 w-full bg-[#EFEAE0]">
        <div
          className="h-full bg-[#0F2C27] transition-all duration-500 ease-out"
          style={{ width: `${(step / STEPS.length) * 100}%` }}
        />
      </div>

      {/* Top Interactive Stepper Bar */}
      <div className="px-6 sm:px-9 pt-7 pb-5 border-b border-[#162622]/8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          {STEPS.map((s) => {
            const isCurrent = step === s.id;
            const isCompleted = step > s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setStep(s.id)}
                className={`group flex items-center gap-2 text-xs uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                  isCurrent
                    ? "text-[#0F2C27] font-semibold"
                    : isCompleted
                      ? "text-[#8C692D] font-medium"
                      : "text-[#4B5C58]/60 hover:text-[#0F2C27]"
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] transition-colors ${
                    isCurrent
                      ? "bg-[#0F2C27] text-[#E6C78B]"
                      : isCompleted
                        ? "bg-[#E6C78B]/30 text-[#0F2C27]"
                        : "bg-[#EFEAE0] text-[#4B5C58]"
                  }`}
                >
                  {isCompleted ? "✓" : s.id}
                </span>
                <span>{s.label}</span>
              </button>
            );
          })}
        </div>

        <span className="text-xs text-[#4B5C58]">Response within 12 hrs</span>
      </div>

      <form onSubmit={handleSubmit} className="p-6 sm:p-9">
        {/* STEP 1: OCCASION */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl sm:text-3xl text-[#0F2C27]">
                What are you celebrating?
              </h3>
              <p className="text-sm text-[#4B5C58] mt-1">
                Select your occasion so we can tailor the right venues,
                entertainment, and hospitality team.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {EVENT_CATEGORIES.map((category) => {
                const active = selectedCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`group flex items-center gap-3.5 p-2.5 rounded-lg border text-left transition-all duration-200 cursor-pointer ${
                      active
                        ? "bg-[#0F2C27] border-[#0F2C27] text-[#F7F4ED] shadow-[0_8px_24px_rgba(15,44,39,0.16)]"
                        : "bg-[#FAF8F4] border-[#162622]/10 text-[#162622] hover:border-[#8C692D] hover:bg-white"
                    }`}
                  >
                    <div className="relative w-16 h-16 rounded-md overflow-hidden shrink-0 bg-[#102B27]">
                      <Image
                        src={category.image}
                        alt={category.label}
                        fill
                        unoptimized
                        sizes="64px"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="min-w-0 flex-1 pr-1">
                      <span
                        className={`block text-base font-semibold leading-snug ${
                          active ? "text-[#E6C78B]" : "text-[#0F2C27]"
                        }`}
                      >
                        {category.label}
                      </span>
                      <span
                        className={`block text-xs leading-snug mt-0.5 line-clamp-2 ${
                          active ? "text-[#F7F4ED]/80" : "text-[#4B5C58]"
                        }`}
                      >
                        {category.hint}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="pt-4 border-t border-[#162622]/8 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <a
                  href={`https://wa.me/919940014000?text=${whatsappSummary}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Message on WhatsApp"
                  className="w-10 h-10 rounded-lg border border-[#162622]/15 text-[#0F2C27] hover:bg-[#0F2C27] hover:text-[#E6C78B] flex items-center justify-center transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                </a>
                <a
                  href={LEADERSHIP_TEAM[0].phoneHref}
                  aria-label="Call Chelsea Rawlin"
                  className="w-10 h-10 rounded-lg border border-[#162622]/15 text-[#0F2C27] hover:bg-[#0F2C27] hover:text-[#E6C78B] flex items-center justify-center transition-colors"
                >
                  <PhoneIcon className="w-4 h-4" />
                </a>
              </div>

              <button
                type="button"
                onClick={() => setStep(2)}
                className="group inline-flex items-center gap-3 py-1 text-[#0F2C27] hover:text-[#8C692D] transition-colors cursor-pointer bg-transparent border-0"
              >
                <span className="relative text-xs sm:text-sm uppercase tracking-[0.2em] font-semibold">
                  Continue
                  <span className="block h-[1px] bg-[#8C692D] mt-1 origin-left scale-x-50 group-hover:scale-x-100 transition-transform duration-300" />
                </span>
                <span
                  aria-hidden="true"
                  className="w-10 h-10 rounded-full bg-[#0F2C27] text-[#E6C78B] shadow-[0_6px_18px_rgba(15,44,39,0.22)] flex items-center justify-center text-base font-bold transition-transform duration-300 group-hover:scale-105 group-hover:translate-x-0.5"
                >
                  →
                </span>
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: EXPERIENCE & SCALE */}
        {step === 2 && (
          <div className="space-y-7">
            <div>
              <h3 className="text-2xl sm:text-3xl text-[#0F2C27]">
                Curate your event experience
              </h3>
              <p className="text-sm text-[#4B5C58] mt-1">
                Pick the services you&apos;d like Opulent to manage for your{" "}
                <strong className="text-[#0F2C27]">{selectedCategory}</strong>.
              </p>
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="eyebrow text-[#0F2C27]">Services Needed</span>
                <span className="text-xs text-[#8C692D] font-medium">
                  {selectedServices.length} selected
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {SERVICE_OPTIONS.map((service) => {
                  const active = selectedServices.includes(service);
                  return (
                    <button
                      key={service}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleService(service)}
                      className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm border transition-all cursor-pointer flex items-center gap-2 ${
                        active
                          ? "bg-[#0F2C27] text-[#F7F4ED] border-[#0F2C27] shadow-xs"
                          : "bg-[#FAF8F4] text-[#162622] border-[#162622]/12 hover:border-[#8C692D] hover:bg-white"
                      }`}
                    >
                      <span
                        className={`text-[11px] ${
                          active ? "text-[#E6C78B]" : "text-[#4B5C58]/60"
                        }`}
                      >
                        {active ? "✓" : "+"}
                      </span>
                      <span>{service}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tactile Guest Scale & Date Row */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-2">
              <div className="md:col-span-7">
                <span className="eyebrow text-[#0F2C27] block mb-2.5">
                  Expected Guest Scale
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {GUEST_TIERS.map((tier) => {
                    const active = formData.guests === tier;
                    return (
                      <button
                        key={tier}
                        type="button"
                        onClick={() =>
                          setFormData((prev) => ({ ...prev, guests: tier }))
                        }
                        className={`py-2.5 px-2 rounded-lg text-xs text-center border transition-colors cursor-pointer ${
                          active
                            ? "bg-[#E6C78B]/30 border-[#8C692D] text-[#0F2C27] font-semibold"
                            : "bg-[#FAF8F4] border-[#162622]/12 text-[#4B5C58] hover:border-[#0F2C27]"
                        }`}
                      >
                        {tier}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="md:col-span-5">
                <label className="eyebrow text-[#0F2C27] block mb-2.5">
                  Tentative Date
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF8F4] border border-[#162622]/15 text-sm text-[#0F2C27] focus:outline-none focus:border-[#0F2C27] focus:bg-white transition-colors"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-[#162622]/8 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-4 py-2.5 text-xs uppercase tracking-[0.16em] text-[#4B5C58] hover:text-[#0F2C27] cursor-pointer transition-colors"
              >
                ← Back
              </button>

              <button
                type="button"
                onClick={() => setStep(3)}
                className="group inline-flex items-center gap-3 py-1 text-[#0F2C27] hover:text-[#8C692D] transition-colors cursor-pointer bg-transparent border-0"
              >
                <span className="relative text-xs sm:text-sm uppercase tracking-[0.2em] font-semibold">
                  Next: Your Details
                  <span className="block h-[1px] bg-[#8C692D] mt-1 origin-left scale-x-50 group-hover:scale-x-100 transition-transform duration-300" />
                </span>
                <span
                  aria-hidden="true"
                  className="w-10 h-10 rounded-full bg-[#0F2C27] text-[#E6C78B] shadow-[0_6px_18px_rgba(15,44,39,0.22)] flex items-center justify-center text-base font-bold transition-transform duration-300 group-hover:scale-105 group-hover:translate-x-0.5"
                >
                  →
                </span>
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: CONTACT DETAILS & SUBMIT */}
        {step === 3 && (
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl sm:text-3xl text-[#0F2C27]">
                Where should we reach you?
              </h3>
              <p className="text-sm text-[#4B5C58] mt-1">
                {selectedCategory} · {formData.guests}
                {selectedServices.length
                  ? ` · ${selectedServices.length} services selected`
                  : ""}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-[0.14em] text-[#4B5C58] mb-1.5 font-medium">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Priya Sharma"
                  className="w-full px-4 py-3 rounded-lg bg-[#FAF8F4] border border-[#162622]/15 text-sm text-[#0F2C27] placeholder:text-[#4B5C58]/50 focus:outline-none focus:border-[#0F2C27] focus:bg-white transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.14em] text-[#4B5C58] mb-1.5 font-medium">
                  Phone / WhatsApp *
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 99400 14000"
                  className="w-full px-4 py-3 rounded-lg bg-[#FAF8F4] border border-[#162622]/15 text-sm text-[#0F2C27] placeholder:text-[#4B5C58]/50 focus:outline-none focus:border-[#0F2C27] focus:bg-white transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.14em] text-[#4B5C58] mb-1.5 font-medium">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="priya@example.com"
                  className="w-full px-4 py-3 rounded-lg bg-[#FAF8F4] border border-[#162622]/15 text-sm text-[#0F2C27] placeholder:text-[#4B5C58]/50 focus:outline-none focus:border-[#0F2C27] focus:bg-white transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.14em] text-[#4B5C58] mb-1.5 font-medium">
                  City / Venue
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="Chennai, Mahabalipuram..."
                  className="w-full px-4 py-3 rounded-lg bg-[#FAF8F4] border border-[#162622]/15 text-sm text-[#0F2C27] placeholder:text-[#4B5C58]/50 focus:outline-none focus:border-[#0F2C27] focus:bg-white transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-[0.14em] text-[#4B5C58] mb-1.5 font-medium">
                Notes or Special Requests
              </label>
              <textarea
                name="notes"
                rows={3}
                value={formData.notes}
                onChange={handleChange}
                placeholder="Tell us about your catering preferences, live bands, DJs, photo-booths, or ceremony plans..."
                className="w-full px-4 py-3 rounded-lg bg-[#FAF8F4] border border-[#162622]/15 text-sm text-[#0F2C27] placeholder:text-[#4B5C58]/50 focus:outline-none focus:border-[#0F2C27] focus:bg-white transition-colors resize-none"
              />
            </div>

            <div className="pt-4 border-t border-[#162622]/8 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-3 py-2.5 text-xs uppercase tracking-[0.16em] text-[#4B5C58] hover:text-[#0F2C27] cursor-pointer transition-colors"
                >
                  ← Back
                </button>
                <a
                  href={`https://wa.me/919940014000?text=${whatsappSummary}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Message on WhatsApp"
                  className="w-10 h-10 rounded-lg border border-[#162622]/15 text-[#0F2C27] hover:bg-[#0F2C27] hover:text-[#E6C78B] flex items-center justify-center transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                </a>
              </div>

              <button
                type="submit"
                className="group ml-auto inline-flex items-center gap-3 py-1 text-[#0F2C27] hover:text-[#8C692D] transition-colors cursor-pointer bg-transparent border-0"
              >
                <span className="relative text-xs sm:text-sm uppercase tracking-[0.2em] font-semibold">
                  Request Consultation
                  <span className="block h-[1px] bg-[#8C692D] mt-1 origin-left scale-x-50 group-hover:scale-x-100 transition-transform duration-300" />
                </span>
                <span
                  aria-hidden="true"
                  className="w-10 h-10 rounded-full bg-[#0F2C27] text-[#E6C78B] shadow-[0_6px_18px_rgba(15,44,39,0.22)] flex items-center justify-center text-base font-bold transition-transform duration-300 group-hover:scale-105 group-hover:translate-x-0.5"
                >
                  →
                </span>
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
