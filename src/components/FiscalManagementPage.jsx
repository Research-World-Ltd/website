import React from "react";
import { fiscalPages, fiscalNavList } from "../data/fiscalManagementData";

export default function FiscalManagementPage({
  activeSlug = "fiscal-management",
  onSelectPage,
}) {
  const page = fiscalPages[activeSlug] || fiscalPages["fiscal-management"];

  return (
    <div className="w-full bg-white font-sans">
      {/* Page Hero Banner */}
      <div className="bg-[#005A9C] text-white py-10 px-4 md:px-12 border-b-4 border-blue-900">
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-widest text-blue-200 font-bold mb-1">
              Services / Fiscal Management
            </p>
            <h1 className="text-3xl md:text-4xl font-serif font-bold tracking-tight">
              {page.title}
            </h1>
            <p className="text-sm text-blue-100 mt-2 max-w-2xl">
              {page.subtitle}
            </p>
          </div>
          <div className="text-xs text-blue-100 flex items-center gap-2 shrink-0">
            <a href="#home" className="hover:text-white hover:underline">
              Home
            </a>
            <span className="opacity-50">/</span>
            <span className="font-semibold text-white">{page.title}</span>
          </div>
        </div>
      </div>

      {/* Main Content + Sidebar */}
      <main className="max-w-[1200px] mx-auto px-4 md:px-12 py-10 grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Left Main Content */}
        <article className="lg:col-span-2 space-y-8">
          {/* Featured Image */}
          <div className="overflow-hidden rounded-xs border border-gray-200 shadow-xs bg-gray-100">
            <img
              src={page.image}
              alt={page.imageAlt}
              className="w-full h-64 md:h-80 object-cover"
            />
          </div>

          {/* Intro Paragraph */}
          <p className="text-[15px] text-gray-700 leading-relaxed">
            {page.intro}
          </p>

          {/* Key Services Bullet List */}
          <section className="bg-slate-50 border-t-4 border-t-[#005A9C] border-x border-b border-gray-200 p-6">
            <h2 className="text-lg font-serif font-bold text-gray-900 mb-4">
              {page.bulletsTitle}
            </h2>
            <ul className="space-y-2.5 text-sm text-gray-700">
              {page.bullets.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <svg
                    className="w-4 h-4 text-[#005A9C] shrink-0 mt-0.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Additional Sections */}
          {page.sections?.map((sec) => (
            <section key={sec.heading} className="space-y-3">
              <h3 className="text-xl font-serif font-bold text-gray-900 border-b-2 border-[#005A9C] pb-1.5">
                {sec.heading}
              </h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                {sec.body}
              </p>
              {sec.items && (
                <ul className="space-y-2 text-sm text-gray-700 pl-5 list-disc">
                  {sec.items.map((sub) => (
                    <li key={sub}>{sub}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </article>

        {/* Right Sidebar Navigation */}
        <aside className="space-y-6">
          <div className="bg-slate-50 border border-gray-200 p-6">
            <h3 className="font-serif font-bold text-gray-900 text-lg mb-4 pb-2 border-b border-gray-200">
              Fiscal Management
            </h3>
            <ul className="space-y-1">
              {fiscalNavList.map((item) => {
                const isActive = item.slug === page.slug;
                return (
                  <li key={item.slug}>
                    <a
                      href={`#${item.slug}`}
                      onClick={(e) => {
                        if (onSelectPage) {
                          e.preventDefault();
                          onSelectPage(item.slug);
                        }
                      }}
                      className={`flex items-center justify-between px-3 py-2 text-xs font-semibold rounded-xs transition-colors ${
                        isActive
                          ? "bg-[#005A9C] text-white"
                          : "text-gray-700 hover:bg-blue-50 hover:text-[#005A9C]"
                      }`}
                    >
                      <span>{item.title}</span>
                      <svg
                        className="w-3 h-3 opacity-70"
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
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Direct Inquiry Box */}
          <div className="bg-[#005A9C] text-white p-6 rounded-xs space-y-3">
            <h4 className="font-serif font-bold text-base">
              Need Fiduciary Support?
            </h4>
            <p className="text-xs text-blue-100 leading-relaxed">
              Speak with our finance and compliance team about grant
              administration, procurement, or bulk disbursements.
            </p>
            <a
              href="mailto:rw@researchworld-ltd.org"
              className="inline-block bg-white text-[#005A9C] hover:bg-blue-50 font-bold text-xs px-4 py-2 rounded-xs transition-colors"
            >
              Contact Our Team
            </a>
          </div>
        </aside>
      </main>
    </div>
  );
}
