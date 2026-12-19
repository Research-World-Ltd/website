import React from "react";

export default function AboutRW() {
  const complianceIds = [
    { label: "UEI", value: "VXS2BJP33BC5" },
    { label: "DUNS", value: "851760076" },
    { label: "NCAGE", value: "SNDJ8" },
    { label: "Registration", value: "LLP-RV1MLP (Kenya)" },
  ];

  const partners = [
    "Bill & Melinda Gates Foundation",
    "University of Washington",
    "University of Notre Dame",
    "Clinton Health Access Initiative (CHAI)",
    "GARDP",
    "Médecins Sans Frontières (MSF)",
    "Wellcome Trust",
    "LSHTM",
    "Thermo Fisher Scientific",
    "Vestergaard",
    "SC Johnson (SCJ)",
  ];

  const capabilities = [
    "Grant Management & Financial Stewardship",
    "Regulatory Compliance & Procurement",
    "Laboratory & Field Research Execution",
    "Product Evaluation & Tech Validation",
    "Diagnostic & Vector Control Studies",
    "Capacity Building & Technical Training",
  ];

  return (
    <section className="space-y-8 font-sans">
      {/* Title Header matching UN solid bar style */}
      <h3 className="text-2xl font-serif font-bold text-gray-900 border-b-2 border-[#005A9C] pb-2 tracking-tight">
        About Research World Limited
      </h3>

      {/* Main Narrative Paragraphs */}
      <div className="space-y-4 text-gray-700 leading-relaxed text-[14.5px]">
        <p>
          Established in 2018 and registered as Research World Limited Liability
          Partnership (
          <span className="font-semibold text-gray-900">LLP-RV1MLP</span>),
          Research World (RW) provides high-level consultancy and research
          services in health, biomedical, laboratory, and implementation
          research. Fully registered in Kenya with valid tax compliance status,
          RW is authorized to manage international donor-funded projects via
          <span className="font-semibold text-gray-900"> Grants.gov</span> and
          the
          <span className="font-semibold text-gray-900">
            {" "}
            European Commission Funding & Tenders Portal
          </span>
          .
        </p>

        <p>
          Since inception, RW has successfully managed over
          <span className="font-semibold text-[#005A9C]">
            {" "}
            20 research and implementation grants
          </span>{" "}
          funded by globally recognized partners, delivering high-impact
          empirical evaluations across multinational projects.
        </p>
      </div>

      {/* Institutional Compliance Identification Bar */}
      <div className="bg-slate-50 border border-gray-200 p-4 rounded-xs">
        <span className="text-[11px] font-bold text-gray-500 uppercase tracking-widest block mb-2">
          Global Institutional Credentials
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          {complianceIds.map((item) => (
            <div
              key={item.label}
              className="bg-white p-2.5 border border-gray-200"
            >
              <span className="text-[10px] font-mono font-bold text-[#005A9C] block">
                {item.label}
              </span>
              <span className="font-mono font-semibold text-gray-800 text-[12px]">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Why Work With Us Section */}
      <div className="bg-gray-50 p-6 border-l-4 border-[#005A9C] border-y border-r border-gray-200 space-y-4">
        <h4 className="text-base font-bold text-gray-900 tracking-tight">
          Why Work With Us?
        </h4>
        <p className="text-xs text-gray-600 leading-relaxed">
          Research World is a trusted partner in donor-funded research and
          public health programmes. Our multidisciplinary team offers deep
          technical expertise across:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-semibold text-gray-800 pt-1">
          {capabilities.map((cap, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <svg
                className="w-3.5 h-3.5 text-[#005A9C] shrink-0"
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
              <span>{cap}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Partners Badge Wall */}
      <div className="pt-2">
        <span className="text-[11px] font-bold text-gray-500 uppercase tracking-widest block mb-3">
          Granting & Implementation Partners
        </span>
        <div className="flex flex-wrap gap-2">
          {partners.map((partner) => (
            <span
              key={partner}
              className="px-3 py-1 bg-white border border-gray-200 text-gray-700 text-xs font-medium rounded-full hover:border-[#005A9C] hover:text-[#005A9C] transition-colors"
            >
              {partner}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
