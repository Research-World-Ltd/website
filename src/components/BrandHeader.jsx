import React from "react";

export default function BrandHeader() {
  return (
    <div className="w-full bg-white">
      {/* 1. Global Top Accent Strip */}
      <div className="bg-blue-800 text-white text-[11px] py-1 px-4 md:px-12 font-sans tracking-wide">
        <div className="max-w-[1200px] mx-auto flex justify-between items-center">
          <div className="flex gap-4">
            <span className="opacity-90">Welcome to Research World Ltd</span>
            <div className="hidden sm:flex gap-3 border-l border-blue-600 pl-4 text-gray-200">
              <button className="text-white font-bold hover:underline cursor-pointer">
                English
              </button>
              <button className="hover:text-white hover:underline cursor-pointer">
                Français
              </button>
              <button className="hover:text-white hover:underline cursor-pointer">
                Kiswahili
              </button>
            </div>
          </div>
          <div className="flex items-center gap-1 opacity-90 hover:opacity-100 cursor-pointer">
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <span>Search</span>
          </div>
        </div>
      </div>

      {/* 2. Official Organization Branding Block */}
      <header className="py-8 px-4 md:px-12 border-b border-gray-200">
        <div className="max-w-[1200px] mx-auto flex items-center gap-5">
          {/* Circular Shield Emblem */}
          <div className="w-16 h-16 md:w-20 md:h-20 bg-blue-800 text-white flex items-center justify-center rounded-full font-serif font-bold text-xl tracking-wider shadow-md shrink-0">
            RWL
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-serif font-bold text-gray-900 tracking-tight leading-tight">
              Research World Limited
            </h1>
            <p className="text-xs md:text-sm text-gray-500 font-medium tracking-wider uppercase mt-1">
              Regional Representative Hub for Data Integrity & Analytics
            </p>
          </div>
        </div>
      </header>
    </div>
  );
}
