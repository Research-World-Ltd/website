import React from "react";

export default function GlobalTopBar() {
  return (
    <div className="bg-[#005A9C] text-white text-xs py-2 px-4 md:px-12 w-full border-b border-blue-900/40">
      <div className="max-w-[1400px] mx-auto flex flex-wrap justify-between items-center gap-2">
        {/* Left Side: Welcome & Contact Details */}
        <div className="flex flex-wrap gap-4 items-center">
          <span className="font-medium text-blue-100 hidden xl:inline">
            Welcome to Research World Ltd
          </span>

          <div className="flex flex-wrap items-center gap-3.5 text-[11.5px] font-medium text-white xl:border-l xl:border-blue-400/30 xl:pl-4">
            {/* Email Link */}
            <a
              href="mailto:rw@researchworld-ltd.org"
              className="flex items-center gap-1.5 hover:text-blue-200 transition-colors mr-1"
            >
              <svg
                className="w-3.5 h-3.5 text-blue-200 shrink-0"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              <span>rw@researchworld-ltd.org</span>
            </a>

            {/* Kenya Phone */}
            <a
              href="tel:+254700608956"
              className="flex items-center gap-1.5 hover:text-blue-200 transition-colors"
              title="Kenya Office"
            >
              <svg
                className="w-4 h-2.5 shrink-0 rounded-2xs shadow-2xs border border-white/20 inline-block align-middle"
                viewBox="0 0 600 400"
                preserveAspectRatio="none"
              >
                <rect width="600" height="400" fill="#000" />
                <rect y="120" width="600" height="160" fill="#fff" />
                <rect y="140" width="600" height="120" fill="#900" />
                <rect y="280" width="600" height="120" fill="#060" />
              </svg>
              <span>+254 700 608 956</span>
            </a>

            <span className="text-blue-300/50">|</span>

            {/* Sierra Leone Phone */}
            <a
              href="tel:+23279702572"
              className="flex items-center gap-1.5 hover:text-blue-200 transition-colors"
              title="Sierra Leone Office"
            >
              <svg
                className="w-4 h-2.5 shrink-0 rounded-2xs shadow-2xs border border-white/20 inline-block align-middle"
                viewBox="0 0 3 2"
                preserveAspectRatio="none"
              >
                <rect width="3" height="0.667" fill="#1EB53A" />
                <rect y="0.667" width="3" height="0.667" fill="#FFFFFF" />
                <rect y="1.333" width="3" height="0.667" fill="#0072C6" />
              </svg>
              <span>+232 79 702 572</span>
            </a>
          </div>

          {/* Language Switcher */}
          <div className="hidden lg:flex gap-3 border-l border-blue-400/30 pl-4 items-center text-blue-100">
            <svg
              className="w-3.5 h-3.5 opacity-80"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <circle cx="12" cy="12" r="10" />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 2a14.5 14.5 0 000 20M12 2a14.5 14.5 0 010 20M2 12h20"
              />
            </svg>
            <button className="hover:text-white font-bold cursor-pointer">
              English
            </button>
            <button className="hover:text-white cursor-pointer">
              Français
            </button>
            <button className="hover:text-white cursor-pointer">
              Kiswahili
            </button>
          </div>
        </div>

        {/* Right Side: Search Input */}
        <div className="relative flex items-center ml-auto sm:ml-0">
          <input
            type="text"
            placeholder="Search our research..."
            className="pl-2.5 pr-7 py-1 bg-white/10 text-white placeholder-blue-200 border border-blue-300/30 rounded-xs text-xs w-44 md:w-52 focus:outline-none focus:bg-white focus:text-gray-900 focus:placeholder-gray-400 transition-all"
          />
          <svg
            className="w-3.5 h-3.5 text-blue-200 absolute right-2 pointer-events-none"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
