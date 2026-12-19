import React from "react";

export default function HomepageServices() {
  const services = [
    {
      title: "Socio-Economic Surveys",
      desc: "Comprehensive regional surveys monitoring economic resilience trends, baseline evaluations, and community-driven progress markers.",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
          />
        </svg>
      ),
      link: "#surveys",
    },
    {
      title: "Monitoring & Evaluation",
      desc: "Rigorous third-party validation and data collection frameworks designed to guarantee clean tracking metrics for scaled project deployment.",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
          />
        </svg>
      ),
      link: "#me",
    },
    {
      title: "Fiscal Management",
      desc: "Financial management, Financial Reporting, Budgeting, Procurement, HR, Monitoring and Evaluation.",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4 6h16M4 10h16M4 14h16M4 18h16"
          />
        </svg>
      ),
      link: "#fiscal",
    },
    {
      title: "Agricultural Research & Agribusiness Linkages",
      desc: "Our dedicated agricultural arm leads pioneering farming initiatives that promote sustainable value chains and market integration.",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
          />
        </svg>
      ),
      link: "#agribusiness",
    },
    {
      title: "Commitment to Climate Change Initiatives",
      desc: "At Research World Limited, we firmly believe that addressing climate resilience and environmental sustainability is core to future growth.",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 15a4 4 0 004 4h9a5 5 0 001-9.999 5.002 5.002 0 00-9.78 2.096A4.001 4.001 0 003 15z"
          />
        </svg>
      ),
      link: "#climate",
    },
    {
      title: "Laboratory Testing",
      desc: "HIV Drug Resistance Testing, TB sequencing (Partial and Whole Genome), Cholera surveillance, and specialized diagnostic assays.",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L5.6 15.12a2 2 0 00-1.18.118l-.42.19a2 2 0 00-1 1.732V20a2 2 0 002 2h16a2 2 0 002-2v-2.553a2 2 0 00-.572-1.419l-.572-.6zM12 3v9m0 0l-3-3m3 3l3-3"
          />
        </svg>
      ),
      link: "#lab-testing",
    },
    {
      title: "Laboratory & Clinical Supplies",
      desc: "RWL offers a unique approach to sourcing and supplying the highest quality reagent kits, specialized tools, and clinical consumables.",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
          />
        </svg>
      ),
      link: "#lab-supplies",
    },
    {
      title: "Grants Management",
      desc: "Research World is dedicated to providing grants management and fiduciary oversight for international donor-funded research programs.",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
      link: "#grants",
    },
  ];

  return (
    <section className="space-y-6 font-sans">
      <div className="border-b-2 border-[#005A9C] pb-2">
        <span className="text-[11px] font-bold text-[#005A9C] uppercase tracking-widest block mb-0.5">
          Core Capabilities
        </span>
        <h3 className="text-2xl font-serif font-bold text-gray-900 tracking-tight">
          Key Service Offerings
        </h3>
      </div>

      {/* 3-Column Grid across 3 Rows */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((item) => (
          <div
            key={item.title}
            className="bg-gray-50/80 p-5 border-t-4 border-t-[#005A9C] border-x border-b border-gray-200 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between group"
          >
            <div>
              {/* Icon & Title */}
              <div className="flex items-start gap-2.5 mb-2.5">
                <div className="text-[#005A9C] shrink-0 p-1 bg-blue-50 rounded-sm">
                  {item.icon}
                </div>
                <h4 className="text-sm font-bold text-[#005A9C] leading-snug tracking-wide group-hover:underline">
                  {item.title}
                </h4>
              </div>

              {/* Description */}
              <p className="text-xs text-gray-600 leading-relaxed">
                {item.desc}
              </p>
            </div>

            {/* Read More Link */}
            <div className="pt-3 mt-3 border-t border-gray-200/60">
              <a
                href={item.link}
                className="text-xs font-bold text-[#005A9C] hover:text-blue-900 flex items-center gap-1 transition-colors"
              >
                Read More
                <svg
                  className="w-3 h-3 transition-transform group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13 5l7 7-7 7M5 12h15"
                  />
                </svg>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
