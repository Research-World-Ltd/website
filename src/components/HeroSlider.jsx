import React, { useState, useEffect } from "react";

export default function HeroSlider() {
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = [
    {
      title: "Transforming Data into Human Progress Across the Global South",
      desc: "Providing mission-critical data tracking, analytics, and infrastructure intelligence services to support global sustainable development.",
      image:
        "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=800&q=80",
      btnText: "Read the 2026 Evaluation Report",
    },
    {
      title: "Empowering Regional Decisions Through Strategic Analytics",
      desc: "Delivering baseline socio-economic evaluations and third-party metrics validation for international development frameworks.",
      image:
        "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80",
      btnText: "Explore Data Services",
    },
  ];

  // Auto-play loop to mirror a real institutional dashboard carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="w-full bg-gray-100 border-b border-gray-200">
      <div className="max-w-[1200px] mx-auto px-4 md:px-12 py-8 grid grid-cols-1 md:grid-cols-12 gap-0 bg-white shadow-xs">
        {/* Left Side: Sharp Text Presentation Panel */}
        <div className="md:col-span-5 bg-[#005A9C] text-white p-8 md:p-10 flex flex-col justify-center space-y-4">
          <span className="text-[10px] font-bold tracking-widest uppercase opacity-85">
            Institutional Hub Update
          </span>
          <h2 className="text-xl md:text-2xl font-serif font-bold leading-tight tracking-tight">
            {slides[activeSlide].title}
          </h2>
          <p className="text-xs text-blue-100 font-normal leading-relaxed opacity-90">
            {slides[activeSlide].desc}
          </p>
          <div className="pt-2">
            <button className="bg-white text-[#005A9C] hover:bg-gray-50 text-[11px] font-bold uppercase tracking-wide px-4 py-2.5 transition-all cursor-pointer shadow-xs">
              {slides[activeSlide].btnText}
            </button>
          </div>
        </div>

        {/* Right Side: Flat Image Panel Layer */}
        <div className="md:col-span-7 relative min-h-[300px] md:min-h-[380px] overflow-hidden bg-gray-900">
          {slides.map((slide, idx) => (
            <div
              key={idx}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                idx === activeSlide ? "opacity-100 z-10" : "opacity-0 z-0"
              }`}
            >
              <img
                src={slide.image}
                className="w-full h-full object-cover object-center filter contrast-105 brightness-95"
                alt="UNON Style Slide View"
              />
            </div>
          ))}

          {/* Bottom Navigation Indicators (The UNON Dot Matrix) */}
          <div className="absolute bottom-4 right-6 z-20 flex gap-2">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveSlide(idx)}
                className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                  idx === activeSlide
                    ? "bg-white scale-110"
                    : "bg-white/40 hover:bg-white/70"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
