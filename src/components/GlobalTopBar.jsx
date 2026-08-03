import React from "react";

export default function GlobalTopBar() {
  return (
    <div className="bg-gray-100 border-b border-gray-200 text-xs text-gray-600 py-2.5 px-4 md:px-12 w-full">
      <div className="max-w-[1400px] mx-auto flex justify-between items-center">
        <div className="flex gap-4 items-center">
          <span className="font-semibold text-gray-500">
            Welcome to Research World Ltd
          </span>
          <div className="flex gap-3 border-l border-gray-300 pl-4 hidden md:flex items-center">
            {/* Native Globe Icon */}
            <svg
              className="w-3.5 h-3.5 text-gray-400"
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
            <button className="hover:text-blue-600 font-bold cursor-pointer">
              English
            </button>
            <button className="hover:text-blue-600 cursor-pointer">
              Français
            </button>
            <button className="hover:text-blue-600 cursor-pointer">
              Kiswahili
            </button>
          </div>
        </div>
        <div className="relative flex items-center">
          <input
            type="text"
            placeholder="Search our research..."
            className="pl-2 pr-7 py-1 bg-white border border-gray-300 rounded text-xs w-48 focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600"
          />
          {/* Native Search Loupe Icon */}
          <svg
            className="w-3.5 h-3.5 text-gray-400 absolute right-2 pointer-events-none"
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
