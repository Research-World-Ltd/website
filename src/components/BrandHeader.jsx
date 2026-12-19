import React from "react";
import logo from "../assets/logo.png";

export default function BrandHeader() {
  return (
    <header className="w-full bg-white border-b border-gray-200 py-6 px-4 md:px-12">
      <div className="max-w-[1400px] mx-auto flex items-center gap-5">
        {/* Logo Container */}
        <div className="w-16 h-16 md:w-20 md:h-20 shrink-0 flex items-center justify-center">
          <img
            src={logo}
            alt="Research World Limited Logo"
            className="w-full h-full object-contain"
          />
        </div>

        {/* Title & Subtitle */}
        <div>
          <h1 className="text-2xl md:text-3xl font-serif font-bold text-gray-900 tracking-tight leading-tight">
            Research World Limited
          </h1>
          <p className="text-xs md:text-sm text-gray-500 font-medium tracking-wider uppercase mt-1">
            Regional Representative Hub for Research Services
          </p>
        </div>
      </div>
    </header>
  );
}
