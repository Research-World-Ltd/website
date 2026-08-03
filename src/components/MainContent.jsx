import React from "react";

export default function MainContent() {
  return (
    <div className="w-full bg-white font-sans">
      {/* Container aligned to the exact 1200px width used by UNON */}
      <main className="max-w-[1200px] mx-auto px-4 md:px-12 py-10 grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Left Content Column */}
        <div className="lg:col-span-2 space-y-10">
          <section>
            {/* UN Style Solid Deep Blue Content Header */}
            <h3 className="text-2xl font-serif font-bold text-gray-900 border-b-2 border-[#005A9C] pb-2 mb-5 tracking-tight">
              About Research World Limited
            </h3>
            <p className="text-gray-700 leading-relaxed text-[15px]">
              Research World Limited is a leading regional research entity
              providing mission-critical data tracking, analytics, and
              infrastructure intelligence services. Much like international hubs
              hosting diverse programs, our operational frameworks provide
              continuous empirical evaluation metrics supporting governments,
              NGOs, and sustainable development initiatives globally.
            </p>
          </section>

          {/* Core Blocks without heavy rounded/shadow presets to maintain flat editorial layout */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-50 p-6 border-t-2 border-b border-x border-gray-200 border-t-[#005A9C]">
              <h4 className="text-md font-bold text-[#005A9C] mb-2 uppercase tracking-wide">
                Socio-Economic Surveys
              </h4>
              <p className="text-sm text-gray-600 leading-relaxed">
                Comprehensive regional surveys monitoring economic resilience
                trends, baseline evaluations, and community-driven progress
                markers.
              </p>
            </div>
            <div className="bg-gray-50 p-6 border-t-2 border-b border-x border-gray-200 border-t-[#005A9C]">
              <h4 className="text-md font-bold text-[#005A9C] mb-2 uppercase tracking-wide">
                Monitoring & Evaluation
              </h4>
              <p className="text-sm text-gray-600 leading-relaxed">
                Rigorous third-party validation and data collection frameworks
                designed to guarantee clean tracking metrics for scaled project
                deployment.
              </p>
            </div>
          </section>
        </div>

        {/* Right Sidebar - Styled matching the institutional panel links */}
        <div className="space-y-6">
          <div className="bg-slate-50 p-6 border border-gray-200">
            <h3 className="font-serif font-bold text-gray-900 text-lg mb-3 pb-1 border-b border-gray-200">
              Connect With Us
            </h3>
            <p className="text-xs text-gray-600 mb-4 leading-relaxed">
              Access institutional portals, verification tools, procurement
              indices, and career openings.
            </p>
            <ul className="space-y-2.5 text-sm font-semibold text-[#005A9C]">
              <li>
                <a
                  href="#careers"
                  className="hover:underline flex items-center gap-2 text-[13px]"
                >
                  <svg
                    className="w-3 h-3 shrink-0 opacity-70"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                  Employment & Consultancy
                </a>
              </li>
              <li>
                <a
                  href="#tenders"
                  className="hover:underline flex items-center gap-2 text-[13px]"
                >
                  <svg
                    className="w-3 h-3 shrink-0 opacity-70"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                  Doing Business (Tenders)
                </a>
              </li>
              <li>
                <a
                  href="#internships"
                  className="hover:underline flex items-center gap-2 text-[13px]"
                >
                  <svg
                    className="w-3 h-3 shrink-0 opacity-70"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                  Graduate Internship Program
                </a>
              </li>
            </ul>
          </div>

          {/* Announcements Sidebar Widget */}
          <div className="bg-white border border-gray-200 p-6">
            <h4 className="font-serif font-bold text-gray-900 border-b pb-2 mb-4 flex items-center gap-2 text-md">
              <svg
                className="w-4 h-4 text-[#005A9C]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <rect x="3" y="4" width="18" height="18" rx="1" ry="1" />
                <path d="M16 2v4M8 2v4M3 10h18" />
              </svg>
              Latest Announcements
            </h4>
            <div className="space-y-4 text-xs">
              <div className="border-b border-gray-100 pb-3">
                <span className="text-[11px] font-mono uppercase text-gray-400 block mb-0.5">
                  July 15, 2026
                </span>
                <a
                  href="#news-1"
                  className="text-[#005A9C] hover:underline font-bold leading-tight block text-[13px]"
                >
                  Strategic Expansion of Regional Data Hub Operations
                </a>
              </div>
              <div>
                <span className="text-[11px] font-mono uppercase text-gray-400 block mb-0.5">
                  June 28, 2026
                </span>
                <a
                  href="#news-2"
                  className="text-[#005A9C] hover:underline font-bold leading-tight block text-[13px]"
                >
                  International Symposium on Data Integrity in the Global South
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
