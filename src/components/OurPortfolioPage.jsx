import React, { useState } from "react";

const RECENT_ACTIVITIES = [
  {
    id: 1,
    title: "Laboratory Equipment Maintenance, Calibration and Supply",
    partner: "Hospital and Health Administration Services (HHAS)",
    period: "2021",
    location: "Sierra Leone",
  },
  {
    id: 2,
    title:
      "The East-South Africa Anopheles funestus Consortium: Building the capacity of An. funestus entomological surveillance, insecticide resistance and genomic diversity studies in Malawi, Kenya, Uganda and Tanzania",
    partner:
      "Malaria Alert Center – PAMCA (Prime Award: Bill & Melinda Gates Foundation)",
    period: "2021/2022",
    location: "Kenya, Uganda",
  },
  {
    id: 3,
    title:
      "The Impact of Spatial Repellents on Asymptomatic Malaria Prevalence",
    partner: "University of Notre Dame",
    period: "2021/2022",
    location: "Busia, Kenya",
  },
  {
    id: 4,
    title: "Evaluation of NopixGlobal Wrist Bands on African Mosquitoes",
    partner: "Nopix Global",
    period: "2020",
    location: "Kenya",
  },
  {
    id: 5,
    title:
      "An Assessment to Demonstrate the Feasibility of VISITECT at the Lowest-Level Health Facilities in Kenya",
    partner: "Clinton Health Access Initiative, Inc (CHAI)",
    period: "2022",
    location: "Kenya",
  },
  {
    id: 6,
    title:
      "Prevalence Assessment of Chlamydia Trachomatis and Neisseria Gonorrhoeae Infections among Pregnant Women Visiting Antenatal Care Centres and Key Populations Visiting Dice Clinics in Kenya (STI-Zoli005)",
    partner:
      "Global Antibiotic Research & Development Partnership (GARDP)",
    period: "2022",
    location: "Kenya (Nairobi, Mombasa, Homa-Bay)",
  },
  {
    id: 7,
    title: "HIV Viral Load Testing",
    partner: "University of Washington",
    period: "2019 to date",
    location: "Kenya",
  },
  {
    id: 8,
    title: "HIV Viral Load Testing",
    partner: "Médecins Sans Frontières (MSF)",
    period: "2019 to date",
    location: "Kenya",
  },
  {
    id: 9,
    title: "Experimental Huts Modification",
    partner: "HFHI",
    period: "2022",
    location: "Kisumu, Kenya",
  },
  {
    id: 10,
    title: "Cancer Research",
    partner: "Li-Fraumeni Syndrome Association Africa",
    period: "2022",
    location: "Kenya",
  },
  {
    id: 11,
    title:
      "Production of Peet Grady Chambers — Entomology Insecticide Research",
    partner: "KEMSA",
    period: "2021 to date",
    location: "Kenya (Kisumu, Nairobi, Murang'a)",
  },
  {
    id: 12,
    title: "HIV Research",
    partner: "KEMRI",
    period: "2019",
    location: "Kisumu, Kenya",
  },
  {
    id: 13,
    title: "Mosquito Laboratory Analysis",
    partner: "Mentor Initiative",
    period: "2022",
    location: "Kenya",
  },
  {
    id: 14,
    title:
      "Understanding Genomic Diversity and Heterogeneity of Insecticide Resistance Phenotypes in Anopheles gambiae s.l in The Gambia",
    partner:
      "London School of Hygiene & Tropical Medicine (BMGF-PAMCA)",
    period: "2022",
    location: "Kenya",
  },
];

const MAJOR_SUPPLIERS = [
  {
    id: 1,
    partner: "Thermo Fisher Scientific",
    specialization: "Laboratory Equipment and Reagents",
    account: "SGN: 70630261 | BT: 70630262 | ST: 70630263",
    period: "2021",
    location: "Nairobi",
  },
  {
    id: 2,
    partner: "Biofirm Technologies",
    specialization: "Laboratory Equipment and Reagents",
    period: "2019",
    location: "Nairobi",
  },
  {
    id: 3,
    partner: "Cepheid",
    specialization: "Laboratory Equipment and Reagents",
    period: "2022",
    location: "Nairobi",
  },
  {
    id: 4,
    partner: "Chemoquip Limited",
    specialization: "Laboratory Equipment and Reagents",
    period: "2011",
    location: "Nairobi",
  },
  {
    id: 5,
    partner: "Roche Diagnostics",
    specialization: "Roche Diagnostics",
    period: "2021",
    location: "Nairobi",
  },
];

const MOUS = [
  {
    id: 1,
    organization: "Kenya Medical Research Institute (KEMRI)",
    location: "Nairobi",
  },
  {
    id: 2,
    organization: "Kenya National Reference Laboratories",
    location: "Nairobi",
  },
];

export default function OurPortfolioPage() {
  const [search, setSearch] = useState("");
  const [locationFilter, setLocationFilter] = useState("All");

  const filteredActivities = RECENT_ACTIVITIES.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.partner.toLowerCase().includes(search.toLowerCase()) ||
      item.location.toLowerCase().includes(search.toLowerCase());

    const matchesLocation =
      locationFilter === "All" ||
      item.location.toLowerCase().includes(locationFilter.toLowerCase());

    return matchesSearch && matchesLocation;
  });

  return (
    <div className="w-full bg-white font-sans">
      {/* Page Hero Banner */}
      <div className="bg-[#005A9C] text-white py-10 px-4 md:px-12 border-b-4 border-blue-900">
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-widest text-blue-200 font-bold mb-1">
              Research World Limited
            </p>
            <h1 className="text-3xl md:text-4xl font-serif font-bold tracking-tight">
              Our Portfolio
            </h1>
            <p className="text-sm text-blue-100 mt-2 max-w-2xl">
              Recent research activities, global supplier partnerships, and
              institutional Memoranda of Understanding across East and West
              Africa.
            </p>
          </div>
          <div className="text-xs text-blue-100 flex items-center gap-2 shrink-0">
            <a href="#home" className="hover:text-white hover:underline">
              Home
            </a>
            <span className="opacity-50">/</span>
            <span className="font-semibold text-white">Our Portfolio</span>
          </div>
        </div>
      </div>

      {/* Summary Stats Strip */}
      <div className="bg-slate-50 border-b border-gray-200 px-4 md:px-12 py-6">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          <div>
            <p className="text-3xl font-serif font-bold text-[#005A9C]">
              {RECENT_ACTIVITIES.length}
            </p>
            <p className="text-xs uppercase tracking-wider text-gray-500 font-semibold mt-1">
              Recent Activities & Studies
            </p>
          </div>
          <div className="sm:border-x sm:border-gray-200">
            <p className="text-3xl font-serif font-bold text-[#005A9C]">
              {MAJOR_SUPPLIERS.length}
            </p>
            <p className="text-xs uppercase tracking-wider text-gray-500 font-semibold mt-1">
              Major Laboratory Suppliers
            </p>
          </div>
          <div>
            <p className="text-3xl font-serif font-bold text-[#005A9C]">
              {MOUS.length}
            </p>
            <p className="text-xs uppercase tracking-wider text-gray-500 font-semibold mt-1">
              Institutional MoUs
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-[1200px] mx-auto px-4 md:px-12 py-12 space-y-16">
        {/* 1. Recent Activities (Card Grid — No Table) */}
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 border-b-2 border-[#005A9C] pb-3">
            <div>
              <h2 className="text-2xl font-serif font-bold text-gray-900">
                Recent Activities
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                Research World brief portfolio of consultancy, laboratory, and
                implementation engagements.
              </p>
            </div>

            {/* Search & Location Filter */}
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search title or partner..."
                className="text-xs border border-gray-300 rounded-xs px-3 py-1.5 w-52 focus:outline-none focus:ring-1 focus:ring-[#005A9C] focus:border-[#005A9C]"
              />
              {["All", "Kenya", "Uganda", "Sierra Leone"].map((loc) => (
                <button
                  key={loc}
                  onClick={() => setLocationFilter(loc)}
                  className={`text-xs font-semibold px-3 py-1.5 rounded-xs border transition-colors cursor-pointer ${
                    locationFilter === loc
                      ? "bg-[#005A9C] text-white border-[#005A9C]"
                      : "bg-white text-gray-700 border-gray-300 hover:border-[#005A9C] hover:text-[#005A9C]"
                  }`}
                >
                  {loc}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredActivities.map((item) => {
              const isOngoing = item.period.toLowerCase().includes("date");
              return (
                <article
                  key={item.id}
                  className="bg-white border border-gray-200 border-l-4 border-l-[#005A9C] p-5 shadow-2xs hover:shadow-md transition-shadow flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold text-[#005A9C] bg-blue-50 px-2 py-0.5 rounded-xs">
                        #{String(item.id).padStart(2, "0")}
                      </span>
                      <span
                        className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                          isOngoing
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {item.period}
                      </span>
                    </div>

                    <h3 className="text-sm font-bold text-gray-900 leading-snug">
                      {item.title}
                    </h3>
                  </div>

                  <div className="space-y-1.5 pt-3 border-t border-gray-100 text-xs text-gray-600">
                    <p>
                      <span className="font-semibold text-gray-800">
                        Partner:{" "}
                      </span>
                      {item.partner}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <svg
                        className="w-3.5 h-3.5 text-[#005A9C] shrink-0"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                      <span>{item.location}</span>
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          {filteredActivities.length === 0 && (
            <p className="text-sm text-gray-500 text-center py-8 bg-slate-50 border border-gray-200">
              No activities match your current filter.
            </p>
          )}
        </section>

        {/* 2. Major Suppliers */}
        <section className="space-y-6">
          <div className="border-b-2 border-[#005A9C] pb-3">
            <h2 className="text-2xl font-serif font-bold text-gray-900">
              Major Suppliers
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              Trusted global and regional suppliers powering our laboratory and
              diagnostic operations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {MAJOR_SUPPLIERS.map((sup) => (
              <div
                key={sup.id}
                className="bg-slate-50 border border-gray-200 border-t-4 border-t-emerald-600 p-5 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-xs">
                    Since {sup.period}
                  </span>
                  <span className="text-[11px] font-medium text-gray-500">
                    {sup.location}
                  </span>
                </div>
                <h3 className="text-base font-serif font-bold text-gray-900">
                  {sup.partner}
                </h3>
                <p className="text-xs text-gray-600">{sup.specialization}</p>
                {sup.account && (
                  <p className="text-[11px] font-mono bg-white border border-gray-200 px-2.5 py-1.5 rounded-xs text-gray-700">
                    {sup.account}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* 3. Memoranda of Understanding */}
        <section className="space-y-6">
          <div className="border-b-2 border-[#005A9C] pb-3">
            <h2 className="text-2xl font-serif font-bold text-gray-900">
              Memoranda of Understanding
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              Formal institutional frameworks supporting national and regional
              health research.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {MOUS.map((mou) => (
              <div
                key={mou.id}
                className="bg-blue-50/60 border border-blue-200 p-5 flex items-center gap-4"
              >
                <div className="w-10 h-10 rounded-full bg-[#005A9C] text-white font-serif font-bold text-sm flex items-center justify-center shrink-0">
                  {mou.id}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">
                    {mou.organization}
                  </h3>
                  <p className="text-xs text-gray-600 mt-0.5">{mou.location}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}