"use client";

import { useState } from "react";
import Image from "next/image";
import { PhoneIcon, WhatsAppIcon } from "@/components/Icons";
import { supabase } from "@/lib/supabase";
import { BRAND, LEADERSHIP_TEAM } from "@/data/portfolioData";

const EVENT_CATEGORIES = [
  {
    id: "Weddings",
    label: "Weddings",
    hint: "Ceremonies & Receptions",
    image: "/images/floral-stage-aisle.jpg",
  },
  {
    id: "Social Events",
    label: "Social Events",
    hint: "Birthdays & Milestones",
    image: "/images/milestone-seventy.jpg",
  },
  {
    id: "Corporate Events",
    label: "Corporate",
    hint: "Galas & Summits",
    image: "/images/corporate-pr-gala.jpg",
  },
  {
    id: "PR Events",
    label: "PR Events",
    hint: "Launches & Showcases",
    image: "/images/candelabra-tablescape.jpg",
  },
  {
    id: "Workshops",
    label: "Workshops",
    hint: "Curated Sessions",
    image: "/images/corporate-workshop-mic.jpg",
  },
];

const SERVICE_OPTIONS = [
  "Venues & Mood Boards",
  "Decor & Florists",
  "Catering & Food Tasting",
  "Guest Accommodations",
  "Emcee, DJs & Live Bands",
  "Stationery & Digital Media",
  "Photography & Make-Up",
  "Photo-Booths & Return Gifts",
  "Onground Execution & Logistics",
];

export default function ConsultationForm({ defaultStyle = "" }) {
  const [selectedCategory, setSelectedCategory] = useState(
    EVENT_CATEGORIES[0].id
  );
  const [selectedServices, setSelectedServices] = useState([
    "Venues & Mood Boards",
    "Decor & Florists",
  ]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    city: "Chennai",
    date: "",
    guests: "150 – 300 Guests",
    budget: "To Be Discussed",
    notes: defaultStyle
      ? `Interested in a design direction inspired by "${defaultStyle}".`
      : "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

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

  const buildWhatsAppUrl = () => {
    const lines = [
      "Hello Opulent Event Planners! New Event Enquiry:",
      "",
      `*Event Category:* ${selectedCategory}`,
      `*Name:* ${formData.name.trim() || "Not provided"}`,
      `*Phone:* ${formData.phone.trim() || "Not provided"}`,
      `*Email:* ${formData.email.trim() || "Not provided"}`,
      `*City / Venue:* ${formData.city.trim() || "Chennai"}`,
      `*Tentative Date:* ${formData.date || "Flexible"}`,
      `*Guest Count:* ${formData.guests || "Not specified"}`,
      selectedServices.length
        ? `*Services:* ${selectedServices.join(", ")}`
        : null,
      formData.notes.trim() ? `*Notes:* ${formData.notes.trim()}` : null,
    ].filter((line) => line !== null);

    return `https://api.whatsapp.com/send?phone=919940014000&text=${encodeURIComponent(
      lines.join("\n")
    )}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");
    setSubmitting(true);

    const whatsappUrl = buildWhatsAppUrl();

    try {
      if (supabase) {
        const { error } = await supabase.from("enquiries").insert([
          {
            category: selectedCategory,
            services: selectedServices,
            name: formData.name.trim(),
            phone: formData.phone.trim(),
            email: formData.email.trim(),
            city: formData.city.trim() || null,
            event_date: formData.date || null,
            guests: formData.guests || null,
            notes: formData.notes.trim() || null,
          },
        ]);

        if (error) {
          throw error;
        }
      }
      setSubmitted(true);
      if (typeof window !== "undefined") {
        window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      }
    } catch (err) {
      setSubmitError(
        err?.message ||
          "Could not save your enquiry right now. Please try again or reach us directly on WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappUrl = buildWhatsAppUrl();

  if (submitted) {
    return (
      <div className="bg-[#102B27] text-[#F7F4ED] border border-[#DFC18A]/40 p-8 sm:p-12">
        <span className="eyebrow text-[#DFC18A] block">
          Private Brief Received
        </span>
        <h3 className="text-4xl sm:text-5xl text-[#F7F4ED] mt-2">
          Thank you, {formData.name || "Friend"}.
        </h3>
        <p className="text-[15px] text-[#F7F4ED]/85 mt-4 leading-[1.85]">
          Chelsea Rawlin, Sudhakar Samuel, and the {BRAND.name} team have
          received your enquiry. Expect a personal response within 12 hours —{" "}
          {BRAND.tagline}
        </p>

        {/* Submitted Brief Recap */}
        <div className="mt-8 pt-6 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <span className="eyebrow text-[#DFC18A] block">Event Category</span>
            <span className="text-[#F7F4ED] mt-1 block">
              {selectedCategory}
            </span>
          </div>
          <div>
            <span className="eyebrow text-[#DFC18A] block">
              Location &amp; Scale
            </span>
            <span className="text-[#F7F4ED] mt-1 block">
              {formData.city || "Chennai"} · {formData.guests}
            </span>
          </div>
          {formData.date && (
            <div>
              <span className="eyebrow text-[#DFC18A] block">
                Tentative Date
              </span>
              <span className="text-[#F7F4ED] mt-1 block">{formData.date}</span>
            </div>
          )}
          {selectedServices.length > 0 && (
            <div className="sm:col-span-2">
              <span className="eyebrow text-[#DFC18A] block">
                Selected Services
              </span>
              <span className="text-[#F7F4ED]/85 mt-1 block">
                {selectedServices.join(" · ")}
              </span>
            </div>
          )}
        </div>

        <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center gap-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#DFC18A] text-[#102B27] hover:bg-[#F7F4ED] text-[11px] uppercase tracking-[0.2em] font-semibold transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>Continue on WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setFormData({
                name: "",
                email: "",
                phone: "",
                city: "Chennai",
                date: "",
                guests: "150 – 300 Guests",
                budget: "To Be Discussed",
                notes: "",
              });
            }}
            className="px-6 py-3.5 border border-[#DFC18A]/60 text-[#DFC18A] hover:bg-[#DFC18A] hover:text-[#102B27] text-[11px] uppercase tracking-[0.2em] transition-colors cursor-pointer"
          >
            Send Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-[#20332F]/15 border-t-[3px] border-t-[#102B27] p-5 sm:p-10 space-y-7 sm:space-y-8"
    >
      {/* Concierge Header */}
      <div className="pb-5 sm:pb-6 border-b border-[#20332F]/12 flex flex-col sm:flex-row sm:items-end justify-between gap-2.5 sm:gap-3">
        <div>
          <span className="eyebrow text-[#8F6B29] block">
            Private Event Brief
          </span>
          <h3 className="text-[26px] sm:text-[32px] text-[#102B27] mt-1 leading-tight">
            Tell us about your celebration
          </h3>
        </div>
        <span className="text-[11px] uppercase tracking-[0.16em] text-[#52635F]">
          Response within 12 hrs
        </span>
      </div>

      {/* SECTION 01: VISUAL EVENT CATEGORY STRIP (5-Up Balanced Editorial Tiles) */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <label className="eyebrow text-[#102B27]">
            01 · Event Category
          </label>
          <span className="text-[11px] uppercase tracking-[0.14em] text-[#8F6B29] font-semibold">
            {selectedCategory}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {EVENT_CATEGORIES.map((category, idx) => {
            const active = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(category.id)}
                className={`group relative ${
                  idx === EVENT_CATEGORIES.length - 1
                    ? "col-span-2 sm:col-span-1 aspect-[16/9] sm:aspect-[3/4]"
                    : "aspect-[4/3] sm:aspect-[3/4]"
                } overflow-hidden text-left cursor-pointer transition-all duration-300 ${
                  active
                    ? "ring-2 ring-[#102B27] ring-offset-2 ring-offset-white opacity-100"
                    : "opacity-75 hover:opacity-100"
                }`}
              >
                <Image
                  src={category.image}
                  alt={category.label}
                  fill
                  sizes="(max-width: 640px) 50vw, 15vw"
                  className={`object-cover transition-transform duration-500 ${
                    active ? "scale-105" : "group-hover:scale-105"
                  }`}
                />
                <div
                  className="absolute inset-0 transition-opacity duration-300"
                  style={{
                    background: active
                      ? "linear-gradient(to top, rgba(16, 43, 39, 0.92) 0%, rgba(16, 43, 39, 0.25) 55%, transparent 100%)"
                      : "linear-gradient(to top, rgba(8, 28, 25, 0.85) 0%, rgba(8, 28, 25, 0.35) 60%, rgba(8, 28, 25, 0.15) 100%)",
                  }}
                />

                {/* Active Gold Top Accent Bar */}
                {active && (
                  <span className="absolute top-0 inset-x-0 h-[3px] bg-[#DFC18A]" />
                )}

                <div className="absolute inset-x-0 bottom-0 p-3">
                  <span
                    className={`block font-editorial text-xl leading-tight ${
                      active ? "text-[#DFC18A]" : "text-[#F7F4ED]"
                    }`}
                  >
                    {category.label}
                  </span>
                  <span className="block text-sm text-[#F7F4ED]/80 leading-tight mt-0.5">
                    {category.hint}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* SECTION 02: SERVICES NEEDED (Clean Text-Only Editorial Toggles) */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <label className="eyebrow text-[#102B27]">
            02 · Services You&apos;re Looking For
          </label>
          <span className="text-[12px] text-[#52635F]">
            {selectedServices.length} Selected
          </span>
        </div>

        <div className="flex flex-wrap gap-x-4 sm:gap-x-5 gap-y-2 pt-1">
          {SERVICE_OPTIONS.map((service) => {
            const active = selectedServices.includes(service);
            return (
              <button
                key={service}
                type="button"
                aria-pressed={active}
                onClick={() => toggleService(service)}
                className={`py-1 text-[14px] sm:text-[15px] tracking-[0.02em] border-b transition-colors cursor-pointer bg-transparent text-left ${
                  active
                    ? "text-[#102B27] border-[#8F6B29] font-semibold"
                    : "text-[#52635F]/80 border-transparent hover:text-[#102B27] hover:border-[#20332F]/30"
                }`}
              >
                {service}
              </button>
            );
          })}
        </div>
      </div>

      {/* SECTION 03: EVENT & HOST DETAILS */}
      <div className="pt-2 border-t border-[#20332F]/12 space-y-5">
        <span className="eyebrow text-[#102B27] block">
          03 · Event &amp; Host Details
        </span>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block eyebrow text-[#52635F] mb-2">
              Full Name *
            </label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="Priya Sharma"
              className="w-full px-4 py-3 bg-[#F7F4ED] border border-[#20332F]/20 text-[16px] sm:text-sm text-[#20332F] placeholder:text-[#52635F]/60 focus:outline-none focus:border-[#8F6B29] focus:bg-white transition-colors"
            />
          </div>

          <div>
            <label className="block eyebrow text-[#52635F] mb-2">
              Phone / WhatsApp *
            </label>
            <input
              type="tel"
              name="phone"
              required
              value={formData.phone}
              onChange={handleChange}
              placeholder="+91 99400 14000"
              className="w-full px-4 py-3 bg-[#F7F4ED] border border-[#20332F]/20 text-[16px] sm:text-sm text-[#20332F] placeholder:text-[#52635F]/60 focus:outline-none focus:border-[#8F6B29] focus:bg-white transition-colors"
            />
          </div>

          <div>
            <label className="block eyebrow text-[#52635F] mb-2">
              Email Address *
            </label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="priya@example.com"
              className="w-full px-4 py-3 bg-[#F7F4ED] border border-[#20332F]/20 text-[16px] sm:text-sm text-[#20332F] placeholder:text-[#52635F]/60 focus:outline-none focus:border-[#8F6B29] focus:bg-white transition-colors"
            />
          </div>

          <div>
            <label className="block eyebrow text-[#52635F] mb-2">
              City / Preferred Venue
            </label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="Chennai, Mahabalipuram, Destination"
              className="w-full px-4 py-3 bg-[#F7F4ED] border border-[#20332F]/20 text-[16px] sm:text-sm text-[#20332F] placeholder:text-[#52635F]/60 focus:outline-none focus:border-[#8F6B29] focus:bg-white transition-colors"
            />
          </div>

          <div>
            <label className="block eyebrow text-[#52635F] mb-2">
              Tentative Date
            </label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-[#F7F4ED] border border-[#20332F]/20 text-[16px] sm:text-sm text-[#20332F] focus:outline-none focus:border-[#8F6B29] focus:bg-white transition-colors"
            />
          </div>

          <div>
            <label className="block eyebrow text-[#52635F] mb-2">
              Estimated Guest Count
            </label>
            <select
              name="guests"
              value={formData.guests}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-[#F7F4ED] border border-[#20332F]/20 text-[16px] sm:text-sm text-[#20332F] focus:outline-none focus:border-[#8F6B29] focus:bg-white transition-colors"
            >
              <option value="Under 100 Guests">Under 100 Guests (Intimate)</option>
              <option value="150 – 300 Guests">150 – 300 Guests</option>
              <option value="300 – 600 Guests">300 – 600 Guests</option>
              <option value="600+ Guests">600+ Guests (Grand Scale)</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block eyebrow text-[#52635F] mb-2">
            Vision, Mood Board &amp; Special Notes
          </label>
          <textarea
            name="notes"
            rows={4}
            value={formData.notes}
            onChange={handleChange}
            placeholder="Share your theme ideas, number of ceremonies, accommodation needs, or entertainment preferences..."
            className="w-full px-4 py-3 bg-[#F7F4ED] border border-[#20332F]/20 text-[16px] sm:text-sm text-[#20332F] placeholder:text-[#52635F]/60 focus:outline-none focus:border-[#8F6B29] focus:bg-white transition-colors resize-none"
          />
        </div>
      </div>

      {/* Submit + Direct Concierge Line */}
      <div className="pt-2 space-y-4">
        {submitError && (
          <div className="px-4 py-3 bg-[#FFF4F2] border border-[#B91C1C]/30 text-[#991B1B] text-[13px]">
            {submitError}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full py-4 bg-[#102B27] text-[#DFC18A] hover:bg-[#DFC18A] hover:text-[#102B27] border border-[#102B27] text-[11px] uppercase tracking-[0.22em] font-semibold transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {submitting ? "Sending Enquiry..." : "Request Private Consultation"}
        </button>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#52635F] pt-1">
          <a
            href={LEADERSHIP_TEAM[0].phoneHref}
            className="inline-flex items-center gap-2 text-[#102B27] font-medium hover:text-[#8F6B29]"
          >
            <PhoneIcon className="w-4 h-4 text-[#8F6B29]" />
            <span>{LEADERSHIP_TEAM[0].phone} (Chelsea)</span>
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 uppercase tracking-[0.14em] text-xs text-[#8F6B29] hover:text-[#102B27]"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </form>
  );
}
