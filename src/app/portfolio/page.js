import Image from "next/image";
import PortfolioGallery from "@/components/PortfolioGallery";
import SplitReveal from "@/components/SplitReveal";
import { BRAND } from "@/data/portfolioData";

export const metadata = {
  title: "Portfolio — Opulent Event Planners | Chennai, India",
  description:
    "Explore Opulent Event Planners' curated portfolio of weddings, grand entrances, floral tablescapes, corporate galas, keepsakes, and milestone celebrations.",
};

export default function PortfolioPage() {
  return (
    <div className="bg-[#102B27] text-[#F7F4ED]">
      {/* Compact Left-Aligned Editorial Banner — Inspired by weddingchakra.com/portfolio.html */}
      <section className="relative min-h-[280px] sm:min-h-[400px] flex items-end px-4 sm:px-10 lg:px-14 pt-28 sm:pt-32 pb-12 sm:pb-14 overflow-hidden bg-[#081C19]">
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
              "linear-gradient(90deg, rgba(8, 28, 25, 0.78) 0%, rgba(8, 28, 25, 0.38) 50%, rgba(8, 28, 25, 0.08) 100%)",
          }}
        />

        <div className="relative z-10 max-w-[1360px] mx-auto w-full">
          <span className="eyebrow text-[#DFC18A] block mb-3">
            {BRAND.name} Portfolio
          </span>
          <SplitReveal
            as="h1"
            immediate
            baseDelay={580}
            stagger={75}
            text="Events, Entertainment &"
            highlight="Celebrations"
            className="text-[clamp(44px,6vw,78px)] text-[#F7F4ED] leading-[1.04] max-w-3xl"
          />
          <a
            href="#gallery"
            className="group mt-8 inline-flex items-stretch bg-[#0B211E]/75 backdrop-blur-md border-b-2 border-[#DFC18A] text-[#F7F4ED] hover:bg-[#102B27] transition-all duration-300"
          >
            <span className="px-7 py-3.5 text-[11px] tracking-[0.18em] uppercase font-medium group-hover:text-[#DFC18A] transition-colors">
              Explore The Gallery
            </span>
            <span
              aria-hidden="true"
              className="w-12 bg-[#DFC18A] text-[#102B27] flex items-center justify-center text-lg font-semibold transition-all duration-300 group-hover:w-14 group-hover:bg-[#F7F4ED]"
            >
              ↓
            </span>
          </a>
        </div>
      </section>

      {/* Continuous Deep Forest 3-Column Lookbook Grid */}
      <section
        id="gallery"
        className="px-4 sm:px-10 lg:px-14 pt-8 sm:pt-10 pb-14 sm:pb-16"
      >
        <div className="max-w-[1360px] mx-auto">
          <PortfolioGallery heading="Celebrations" showControls />
        </div>
      </section>
    </div>
  );
}
