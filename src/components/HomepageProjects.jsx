import React, { useState, useMemo } from "react";

export default function HomepageProjects() {
  const [activeTab, setActiveTab] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState("cards"); // 'cards' or 'table'

  const projectsData = [
    {
      id: 1,
      title: "Laboratory Equipment maintenance, calibration and supply",
      partner: "Hospital and Health Administration Services (HHAS)",
      period: "2021",
      location: "Sierra Leone",
      category: "Laboratory",
    },
    {
      id: 2,
      title:
        "The East-South Africa Anopheles funestus Consortium, Building the capacity of An. funestus entomological surveillance, insecticide resistance and genomic diversity studies in Malawi, Kenya, Uganda and Tanzania",
      partner:
        "Malaria Alert Center-PAMCA Prime Award-Bill and Melinda Gates Foundation",
      period: "2021/22",
      location: "Kenya / Uganda",
      category: "Entomology",
    },
    {
      id: 3,
      title:
        "The Impact of Spatial Repellents on Asymptomatic Malaria Prevalence",
      partner: "University of Notre Dame",
      period: "2021/2022",
      location: "Kenya (Busia)",
      category: "Malaria Research",
    },
    {
      id: 4,
      title: "Evaluation of NopixGlobal wrist bands on African mosquitoes",
      partner: "Nopix Global",
      period: "2020",
      location: "Kenya",
      category: "Vector Control",
    },
    {
      id: 5,
      title:
        "An assessment to demonstrate the feasibility of VISITECT at the lowest-level health facilities in Kenya",
      partner: "Clinton Health Access Initiative, Inc (CHAI)",
      period: "2022",
      location: "Kenya",
      category: "Public Health",
    },
    {
      id: 6,
      title:
        "Prevalence Assessment of Chlamydia Trachomatis and Neisseria Gonorrhoeae Infections among Pregnant Women Visiting Antenatal Care Centres and Key Populations Visiting Dice Clinics in Kenya (STI-Zoli005)",
      partner: "Global Antibiotic Research & Development Partnership (GARDP)",
      period: "2022",
      location: "Kenya (Nairobi, Homa Bay, Mombasa)",
      category: "Clinical Studies",
    },
    {
      id: 7,
      title: "HIV Viral Load Testing",
      partner: "University of Washington",
      period: "2019 to date",
      location: "Kenya",
      category: "Diagnostics",
    },
    {
      id: 8,
      title: "HIV Viral Load Testing",
      partner: "MÉDECINS SANS FRONTIÈRES (MSF)",
      period: "2019 to 2022",
      location: "Kenya",
      category: "Diagnostics",
    },
    {
      id: 9,
      title: "Experimental huts modification",
      partner: "HFHI",
      period: "2022",
      location: "Kenya",
      category: "Vector Control",
    },
    {
      id: 10,
      title: "Cancer research",
      partner: "LI-FRAUMENI SYNDROME ASSOCIATION AFRICA",
      period: "2022",
      location: "Kenya",
      category: "Oncology",
    },
    {
      id: 11,
      title:
        "Production of Peet-Grady Chambers-entomology insecticide research",
      partner: "KEMSA",
      period: "2021 to date",
      location: "Kenya (Kisumu, Nairobi, Murang'a)",
      category: "Entomology",
    },
    {
      id: 12,
      title: "Viral Load testing",
      partner: "Global Health Initiative",
      period: "2019-2024",
      location: "Kenya",
      category: "Diagnostics",
    },
    {
      id: 13,
      title: "Mosquito laboratory analysis",
      partner: "Mentor Initiative",
      period: "2022",
      location: "Kenya",
      category: "Laboratory",
    },
    {
      id: 14,
      title:
        "Understanding Genomic Diversity and Heterogeneity of Insecticide Resistance Phenotypes in Anopheles gambiae s.l in The Gambia",
      partner: "London School of Hygiene & Tropical Medicine (BMGF-PAMCA)",
      period: "2023",
      location: "The Gambia",
      category: "Genomics",
    },
    {
      id: 15,
      title:
        "Evaluation of the Clinical and Analytical Performance of Real-Time PCR Thermo Fisher Scientific TaqMan® Zika Virus Triplex Kit (ZIKV/DENV/CHIKV)",
      partner: "Thermo Fisher Scientific",
      period: "2022-2024",
      location: "Kenya",
      category: "Diagnostics",
    },
    {
      id: 16,
      title:
        "Molecular probes for diagnosis and drug resistance identification of tuberculosis from urine cell-free DNA",
      partner: "University of Washington",
      period: "2022",
      location: "Kenya",
      category: "Diagnostics",
    },
    {
      id: 17,
      title:
        "Effect of housing modification on indoor thermal comfort and malaria vector densities in hot and humid zones of western and coastal Kenya",
      partner: "Wellcome Trust",
      period: "2024-2026",
      location: "Kenya (Western & Coastal)",
      category: "Malaria Research",
    },
    {
      id: 18,
      title:
        "Experimental hut evaluation of PermaNet® Dual against pyrethroid resistant malaria vectors in western Kenya",
      partner: "Vestergaard",
      period: "2023",
      location: "Kenya (Western)",
      category: "Vector Control",
    },
    {
      id: 19,
      title:
        "Experimental Hut Evaluation of Novel Vector Control products in western Kenya",
      partner: "SC Johnson (SCJ)",
      period: "2023-2024",
      location: "Kenya (Western)",
      category: "Vector Control",
    },
    {
      id: 20,
      title:
        '"The Impact of Spatial Repellents on Asymptomatic Malaria Prevalence"',
      partner: "Notre Dame University",
      period: "2024",
      location: "Kenya",
      category: "Malaria Research",
    },
    {
      id: 21,
      title:
        "CSR to provide computers for Bulwani Primary School and a boat/motors for Bulwani Health Clinic in Budalangi",
      partner: "SC Johnson (SCJ)",
      period: "2024",
      location: "Kenya (Budalangi)",
      category: "Community CSR",
    },
    {
      id: 22,
      title:
        "Comprehensive assessment of the biology and public health importance of Anopheles stephensi in Africa (AnoSTEP Africa)",
      partner: "Wellcome Trust",
      period: "2025-2028",
      location: "Kenya / Tanzania",
      category: "Entomology",
    },
  ];

  // Quick Filter Categories
  const filterTabs = [
    "All",
    "Active/Ongoing",
    "Vector Control & Malaria",
    "Diagnostics",
    "Entomology",
  ];

  const filteredProjects = useMemo(() => {
    return projectsData.filter((project) => {
      // Tab Filtering Logic
      const matchesTab =
        activeTab === "All" ||
        (activeTab === "Active/Ongoing" &&
          (project.period.includes("date") ||
            project.period.includes("2025") ||
            project.period.includes("2026"))) ||
        (activeTab === "Vector Control & Malaria" &&
          (project.category === "Vector Control" ||
            project.category === "Malaria Research")) ||
        (activeTab === "Diagnostics" &&
          (project.category === "Diagnostics" ||
            project.category === "Clinical Studies")) ||
        (activeTab === "Entomology" && project.category === "Entomology");

      // Search Query Logic
      const matchesSearch =
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.partner.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (project.location &&
          project.location.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesTab && matchesSearch;
    });
  }, [activeTab, searchQuery]);

  return (
    <section className="mt-16 border-t border-gray-200 pt-10 font-sans">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b-2 border-[#005A9C] pb-3 mb-6">
        <div>
          <span className="text-[11px] font-bold text-[#005A9C] uppercase tracking-widest block mb-0.5">
            Empirical Track Record
          </span>
          <h3 className="text-2xl font-serif font-bold text-gray-900 tracking-tight">
            Our Research & Implementation Projects
          </h3>
        </div>

        {/* View Switcher Toggle & Count */}
        <div className="flex items-center gap-4 mt-4 md:mt-0">
          <span className="text-xs font-semibold text-gray-500">
            Showing{" "}
            <strong className="text-[#005A9C]">
              {filteredProjects.length}
            </strong>{" "}
            of {projectsData.length} initiatives
          </span>
          <div className="flex bg-gray-100 p-0.5 rounded border border-gray-200 text-xs">
            <button
              onClick={() => setViewMode("cards")}
              className={`px-3 py-1 font-semibold rounded cursor-pointer transition-colors ${
                viewMode === "cards"
                  ? "bg-white text-[#005A9C] shadow-xs"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Grid View
            </button>
            <button
              onClick={() => setViewMode("table")}
              className={`px-3 py-1 font-semibold rounded cursor-pointer transition-colors ${
                viewMode === "table"
                  ? "bg-white text-[#005A9C] shadow-xs"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Table View
            </button>
          </div>
        </div>
      </div>

      {/* Filter Tabs & Search Controls Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8 bg-slate-50 p-3 border border-gray-200 rounded-sm">
        {/* Tabs */}
        <div className="flex flex-wrap gap-1">
          {filterTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 text-xs font-bold rounded-xs cursor-pointer transition-all ${
                activeTab === tab
                  ? "bg-[#005A9C] text-white"
                  : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-100"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative min-w-[240px]">
          <input
            type="text"
            placeholder="Search project, partner, or country..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 bg-white border border-gray-300 rounded-xs text-xs text-gray-800 focus:outline-none focus:border-[#005A9C]"
          />
          <svg
            className="w-4 h-4 text-gray-400 absolute left-2.5 top-2"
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
        </div>
      </div>

      {/* --- GRID CARDS VIEW MODE --- */}
      {viewMode === "cards" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-white border border-gray-200 shadow-2xs hover:shadow-md transition-shadow duration-300 rounded-xs p-5 flex flex-col justify-between relative group"
            >
              <div>
                {/* Header Tags: Category + Period */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 bg-blue-50 text-[#005A9C] border border-blue-100 rounded-xs">
                    {project.category}
                  </span>
                  <span className="text-[11px] font-mono font-bold text-gray-600 flex items-center gap-1">
                    <svg
                      className="w-3 h-3 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                      <path d="M16 2v4M8 2v4M3 10h18" />
                    </svg>
                    {project.period}
                  </span>
                </div>

                {/* Project Title */}
                <h4 className="text-sm font-bold text-gray-900 group-hover:text-[#005A9C] transition-colors leading-snug mb-3">
                  {project.title}
                </h4>
              </div>

              {/* Bottom Metadata Block */}
              <div className="pt-3 border-t border-gray-100 space-y-1.5 text-xs text-gray-600">
                <div className="flex items-start gap-1.5">
                  <span className="font-bold text-gray-500 shrink-0">
                    Partner:
                  </span>
                  <span className="text-gray-800 font-medium leading-tight">
                    {project.partner}
                  </span>
                </div>

                {project.location && (
                  <div className="flex items-center gap-1.5 pt-0.5">
                    <svg
                      className="w-3.5 h-3.5 text-red-500 shrink-0"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                    <span className="text-gray-700 font-semibold text-[11.5px]">
                      {project.location}
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* --- REFINED INSTITUTIONAL TABLE VIEW MODE --- */}
      {viewMode === "table" && (
        <div className="overflow-x-auto border border-gray-200 rounded-xs shadow-2xs">
          <table className="w-full text-left text-xs text-gray-700">
            <thead className="bg-[#005A9C] text-white uppercase font-mono text-[11px] tracking-wider">
              <tr>
                <th className="py-3 px-4 w-12 text-center">#</th>
                <th className="py-3 px-4">Project Title</th>
                <th className="py-3 px-4">Funding / Implementing Partner</th>
                <th className="py-3 px-4 w-28">Period</th>
                <th className="py-3 px-4 w-36">Location</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              {filteredProjects.map((project, idx) => (
                <tr
                  key={project.id}
                  className="hover:bg-blue-50/50 transition-colors"
                >
                  <td className="py-3 px-4 text-center font-mono font-bold text-gray-400">
                    {idx + 1}
                  </td>
                  <td className="py-3 px-4 font-semibold text-gray-900 leading-snug">
                    {project.title}
                  </td>
                  <td className="py-3 px-4 text-gray-700 font-medium">
                    {project.partner}
                  </td>
                  <td className="py-3 px-4 font-mono font-bold text-[#005A9C] whitespace-nowrap">
                    {project.period}
                  </td>
                  <td className="py-3 px-4 text-gray-600 font-medium">
                    {project.location || "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
