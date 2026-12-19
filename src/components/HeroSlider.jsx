import React, { useState, useEffect } from "react";

const SLIDES = [
  {
    tag: "Scientific & Diagnostic Excellence",
    title: "ISO 15189 Quality Systems & Molecular Diagnostics Across Africa",
    desc: "Supporting laboratories, genomic surveillance, and clinical validations across Kenya, Uganda, Sierra Leone, and Liberia.",
    image:
      "https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=1200&q=80",
    imageAlt:
      "Scientists conducting laboratory diagnostics and quality assurance",
    btnText: "Explore Scientific Programs",
    targetSlug: "scientific-programs",
  },
  {
    tag: "Donor-Compliant Fiduciary Stewardship",
    title: "Grants, Procurement & Cash Transfer Management Built for Audits",
    desc: "End-to-end fiscal oversight aligned with Grants.gov and EU portals (UEI: VXS2BJP33BC5, DUNS: 851760076, NCAGE: SNDJ8).",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80",
    imageAlt:
      "Financial analysts reviewing grant budgets and compliance reports",
    btnText: "View Fiscal Management",
    targetSlug: "fiscal-management",
  },
  {
    tag: "Vector & Field Research Portfolio",
    title:
      "Entomological Surveillance, Clinical Trials & Multi-Country Studies",
    desc: "Delivering validated evidence with PAMCA, CHAI, GARDP, MSF, University of Notre Dame, and regional ministries of health.",
    image:
      "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Research team collaborating on regional public health data",
    btnText: "Browse Our Portfolio",
    targetSlug: "portfolio",
  },
  {
    tag: "One Health & Agribusiness Linkages",
    title: "Model-Farm Training, Food Safety Testing & Market Access",
    desc: "Advancing sustainable livestock, cold-chain preservation, organic soil practices, and farmer-to-laboratory linkages.",
    image:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80",
    imageAlt:
      "Field advisors reviewing agricultural and socio-economic metrics",
    btnText: "Explore Agribusiness",
    targetSlug: "agribusiness",
  },
];

export default function HeroSlider({ onSelectPage }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const goToPrev = () => {
    setActiveSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const goToNext = () => {
    setActiveSlide((prev) => (prev + 1) % SLIDES.length);
  };

  const handleCtaClick = (e, slug) => {
    if (onSelectPage) {
      e.preventDefault();
      onSelectPage(slug);
    }
  };

  const current = SLIDES[activeSlide];

  return (
    <section
      aria-label="Featured Research World Limited Highlights"
      className="w-full bg-gray-100 border-b border-gray-200"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-[1200px] mx-auto px-4 md:px-12 py-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-0 bg-white shadow-xs border border-gray-200">
          {/* Left Side: Institutional Presentation Panel */}
          <div className="md:col-span-5 bg-[#005A9C] text-white p-8 md:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="inline-block text-[10px] font-bold tracking-widest uppercase text-blue-100 bg-white/10 px-2.5 py-1 rounded-xs">
                {current.tag}
              </span>
              <h2 className="text-xl md:text-2xl font-serif font-bold leading-tight tracking-tight">
                {current.title}
              </h2>
              <p className="text-xs md:text-[13px] text-blue-100 font-normal leading-relaxed">
                {current.desc}
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={`#${current.targetSlug}`}
                onClick={(e) => handleCtaClick(e, current.targetSlug)}
                className="bg-white text-[#005A9C] hover:bg-blue-50 text-[11px] font-bold uppercase tracking-wide px-4 py-2.5 transition-colors cursor-pointer shadow-xs"
              >
                {current.btnText}
              </a>
              <span className="text-[11px] text-blue-200 font-mono">
                {String(activeSlide + 1).padStart(2, "0")} /{" "}
                {String(SLIDES.length).padStart(2, "0")}
              </span>
            </div>
          </div>

          {/* Right Side: Visual Slide Layer */}
          <div className="md:col-span-7 relative min-h-[300px] md:min-h-[390px] overflow-hidden bg-gray-900">
            {SLIDES.map((slide, idx) => (
              <div
                key={slide.targetSlug}
                className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                  idx === activeSlide ? "opacity-100 z-10" : "opacity-0 z-0"
                }`}
              >
                <img
                  src={slide.image}
                  alt={slide.imageAlt}
                  className="w-full h-full object-cover object-center filter contrast-105 brightness-95"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
              </div>
            ))}

            {/* Prev / Next Controls */}
            <button
              type="button"
              onClick={goToPrev}
              aria-label="Previous slide"
              className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 bg-black/45 hover:bg-[#005A9C] text-white flex items-center justify-center transition-colors cursor-pointer rounded-xs"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            <button
              type="button"
              onClick={goToNext}
              aria-label="Next slide"
              className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 bg-black/45 hover:bg-[#005A9C] text-white flex items-center justify-center transition-colors cursor-pointer rounded-xs"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>

            {/* Bottom Dot Indicators */}
            <div className="absolute bottom-4 right-6 z-20 flex items-center gap-2">
              {SLIDES.map((slide, idx) => (
                <button
                  key={slide.targetSlug}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    idx === activeSlide
                      ? "w-6 bg-white"
                      : "w-2.5 bg-white/45 hover:bg-white/75"
                  }`}
                  aria-label={`Go to slide ${idx + 1}: ${slide.title}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
