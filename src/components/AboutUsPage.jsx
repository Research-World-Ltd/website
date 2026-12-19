import React, { useState } from "react";
import { aboutPages, aboutNavList } from "../data/aboutUsData";

export default function AboutUsPage({ activeSlug = "overview", onSelectPage }) {
  const page = aboutPages[activeSlug] || aboutPages.overview;
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="w-full bg-white font-sans">
      {/* Page Hero Banner */}
      <div className="bg-[#005A9C] text-white py-10 px-4 md:px-12 border-b-4 border-blue-900">
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-widest text-blue-200 font-bold mb-1">
              About Us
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

      {/* Main Layout */}
      <main className="max-w-[1200px] mx-auto px-4 md:px-12 py-10 grid grid-cols-1 lg:grid-cols-3 gap-10">
        <article className="lg:col-span-2 space-y-8">
          <div className="overflow-hidden rounded-xs border border-gray-200 shadow-xs bg-gray-100">
            <img
              src={page.image}
              alt={page.imageAlt}
              className="w-full h-64 md:h-72 object-cover"
            />
          </div>

          {/* Overview */}
          {page.slug === "overview" && (
            <div className="space-y-6">
              <div className="space-y-4 text-[15px] text-gray-700 leading-relaxed">
                {page.paragraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {page.credentials.map((cred) => (
                  <div
                    key={cred.label}
                    className="bg-slate-50 border border-gray-200 border-t-4 border-t-[#005A9C] p-3.5"
                  >
                    <p className="text-[10px] uppercase tracking-wider text-gray-500 font-bold">
                      {cred.label}
                    </p>
                    <p className="text-xs font-mono font-bold text-gray-900 mt-1">
                      {cred.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Principles of Management */}
          {page.slug === "principles" && (
            <div className="space-y-8">
              {page.sections.map((sec) => (
                <section
                  key={sec.heading}
                  className="bg-slate-50 border border-gray-200 border-l-4 border-l-[#005A9C] p-6 space-y-3"
                >
                  <h2 className="text-xl font-serif font-bold text-gray-900">
                    {sec.heading}
                  </h2>
                  {sec.paragraphs?.map((p, i) => (
                    <p
                      key={i}
                      className="text-sm text-gray-700 leading-relaxed"
                    >
                      {p}
                    </p>
                  ))}
                  {sec.bullets && (
                    <ul className="space-y-2.5 text-sm text-gray-700 pt-1">
                      {sec.bullets.map((b) => (
                        <li key={b.label} className="leading-relaxed">
                          <strong className="text-[#005A9C]">{b.label}:</strong>{" "}
                          {b.text}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>
          )}

          {/* Previous Collaborations */}
          {page.slug === "collaborations" && (
            <div className="space-y-5">
              <p className="text-sm text-gray-700 leading-relaxed">
                {page.intro}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {page.partners.map((partner, idx) => (
                  <div
                    key={partner.name}
                    className="bg-slate-50 border border-gray-200 p-4 space-y-1.5"
                  >
                    <p className="text-[11px] font-bold text-[#005A9C]">
                      #{String(idx + 1).padStart(2, "0")}
                    </p>
                    <h3 className="text-sm font-bold text-gray-900">
                      {partner.name}
                    </h3>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      {partner.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Available Resources (AI2SMS omitted) */}
          {page.slug === "resources" && (
            <div className="space-y-6">
              {page.sections.map((sec) => (
                <section
                  key={sec.heading}
                  className="bg-slate-50 border border-gray-200 border-t-4 border-t-[#005A9C] p-6 space-y-4"
                >
                  <h2 className="text-lg font-serif font-bold text-gray-900">
                    {sec.heading}
                  </h2>
                  <ul className="space-y-3 text-sm text-gray-700">
                    {sec.items.map((item) => (
                      <li key={item.label} className="leading-relaxed">
                        <strong className="text-gray-900">{item.label}:</strong>{" "}
                        {item.text}
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          )}

          {/* Contact Us */}
          {page.slug === "contact" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {page.offices.map((office) => (
                  <div
                    key={office.country}
                    className="bg-slate-50 border border-gray-200 border-l-4 border-l-[#005A9C] p-5 space-y-1.5"
                  >
                    <h3 className="text-sm font-bold text-gray-900">
                      {office.country}
                    </h3>
                    <p className="text-xs text-gray-500">{office.region}</p>
                    <a
                      href={office.href}
                      className="inline-block text-sm font-semibold text-[#005A9C] hover:underline pt-1"
                    >
                      {office.phone}
                    </a>
                  </div>
                ))}
              </div>

              <div className="bg-blue-50/70 border border-blue-200 p-5 text-sm text-gray-700 space-y-2">
                <p>
                  <strong className="text-gray-900">Email:</strong>{" "}
                  <a
                    href={`mailto:${page.email}`}
                    className="text-[#005A9C] font-semibold hover:underline"
                  >
                    {page.email}
                  </a>
                </p>
                <p>
                  <strong className="text-gray-900">Regional Presence:</strong>{" "}
                  {page.presence.join(", ")}
                </p>
              </div>

              <form
                onSubmit={handleSubmit}
                className="bg-slate-50 border border-gray-200 p-6 space-y-4"
              >
                <h2 className="text-lg font-serif font-bold text-gray-900">
                  Send an Inquiry
                </h2>
                {submitted ? (
                  <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs p-4 rounded-xs">
                    Thank you. Your inquiry has been noted—please also copy{" "}
                    <a
                      href={`mailto:${page.email}`}
                      className="font-bold underline"
                    >
                      {page.email}
                    </a>{" "}
                    for urgent tender or grant requests.
                  </div>
                ) : (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        type="text"
                        required
                        placeholder="Your Name"
                        className="text-xs bg-white border border-gray-300 px-3 py-2.5 rounded-xs focus:outline-none focus:border-[#005A9C]"
                      />
                      <input
                        type="email"
                        required
                        placeholder="Organization Email"
                        className="text-xs bg-white border border-gray-300 px-3 py-2.5 rounded-xs focus:outline-none focus:border-[#005A9C]"
                      />
                    </div>
                    <textarea
                      rows="4"
                      required
                      placeholder="How can Research World Limited support your project?"
                      className="w-full text-xs bg-white border border-gray-300 px-3 py-2.5 rounded-xs focus:outline-none focus:border-[#005A9C]"
                    />
                    <button
                      type="submit"
                      className="bg-[#005A9C] hover:bg-blue-900 text-white text-xs font-bold px-5 py-2.5 rounded-xs cursor-pointer transition-colors"
                    >
                      Submit Inquiry
                    </button>
                  </>
                )}
              </form>
            </div>
          )}
        </article>

        {/* Right Sidebar */}
        <aside className="space-y-6">
          <div className="bg-slate-50 border border-gray-200 p-6">
            <h3 className="font-serif font-bold text-gray-900 text-lg mb-4 pb-2 border-b border-gray-200">
              About Us
            </h3>
            <ul className="space-y-1">
              {aboutNavList.map((item) => {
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

          <div className="bg-[#005A9C] text-white p-6 rounded-xs space-y-3">
            <h4 className="font-serif font-bold text-base">
              Institutional Desk
            </h4>
            <p className="text-xs text-blue-100 leading-relaxed">
              Need compliance documents, capability statements, or consortium
              references?
            </p>
            <a
              href="mailto:rw@researchworld-ltd.org"
              className="inline-block bg-white text-[#005A9C] hover:bg-blue-50 font-bold text-xs px-4 py-2 rounded-xs transition-colors"
            >
              rw@researchworld-ltd.org
            </a>
          </div>
        </aside>
      </main>
    </div>
  );
}
