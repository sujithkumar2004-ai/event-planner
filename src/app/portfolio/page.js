import Image from "next/image";
import PortfolioGallery from "@/components/PortfolioGallery";
import { BRAND } from "@/data/portfolioData";

export const metadata = {
  title: "Portfolio — Opulent Event Planners | Chennai, India",
  description:
    "Explore Opulent Event Planners' curated portfolio of weddings, grand entrances, floral tablescapes, corporate galas, keepsakes, and milestone celebrations.",
};

export default function PortfolioPage() {
  return (
    <div className="bg-[#102B27] text-[#F7F4ED]">
      {/* HD Editorial Banner */}
      <section className="relative min-h-[340px] sm:min-h-[400px] flex items-end px-6 sm:px-10 lg:px-14 pt-32 pb-14 overflow-hidden bg-[#081C19]">
        <Image
          src="/images/royal-evening-pavilion.jpg"
          alt="Opulent Event Planners gilded damask outdoor chandelier pavilion"
          fill
          priority
          unoptimized
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(8, 28, 25, 0.82) 0%, rgba(8, 28, 25, 0.42) 52%, rgba(8, 28, 25, 0.12) 100%)",
          }}
        />

        <div className="relative z-10 max-w-[1360px] mx-auto w-full flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <span className="eyebrow text-[#E6C78B] block mb-3 text-shadow-hero">
              {BRAND.name} Portfolio
            </span>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl text-[#F7F4ED] leading-[1.1] max-w-3xl text-shadow-hero">
              Celebrations &amp; Experiences
            </h1>
          </div>

          <a
            href="#gallery"
            className="group self-end inline-flex items-center gap-3.5 py-1 text-[#F7F4ED] hover:text-[#E6C78B] transition-colors shrink-0"
          >
            <span className="relative text-xs sm:text-sm uppercase tracking-[0.2em] font-semibold text-shadow-hero">
              Jump to Gallery
              <span className="block h-[1px] bg-[#E6C78B] mt-1 origin-left scale-x-50 group-hover:scale-x-100 transition-transform duration-300" />
            </span>
            <span
              aria-hidden="true"
              className="w-10 h-10 rounded-full bg-gradient-to-br from-[#F5E1B3] via-[#E0BA6F] to-[#C99E4E] text-[#071A17] shadow-[0_6px_18px_rgba(5,18,16,0.45)] flex items-center justify-center text-base font-bold transition-transform duration-300 group-hover:scale-105 group-hover:translate-y-0.5"
            >
              ↓
            </span>
          </a>
        </div>
      </section>

      {/* Deep Forest 3-Column Lookbook Grid */}
      <section
        id="gallery"
        className="px-6 sm:px-10 lg:px-14 pt-12 pb-16"
      >
        <div className="max-w-[1360px] mx-auto">
          <PortfolioGallery heading="Celebrations" showControls />
        </div>
      </section>
    </div>
  );
}
