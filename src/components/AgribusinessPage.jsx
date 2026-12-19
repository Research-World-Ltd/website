import React, { useState } from "react";
import elkanaImg from "../assets/profiles/elkana.png";
import yogoImg from "../assets/profiles/yogo.png";

const ACTIVITIES = [
  {
    title: "Growing Fruits and Vegetables",
    desc: "We cultivate high-yield, nutritious fruits and vegetables and support farmers in adopting advanced agricultural techniques—including seed selection, pest management, and optimizing growing conditions to maximize output and quality.",
  },
  {
    title: "Livestock Farming (Dairy, Beef, Goats, Pigs, Poultry)",
    desc: "Through selective breeding, improved feeding practices, and veterinary support, we enhance livestock productivity with a focus on animal health, nutrition, and high-quality meat and dairy products.",
  },
  {
    title: "Food Storage and Preservation",
    desc: "We are constructing a charcoal-cooled structure to preserve fruits and vegetables (with farmer training on construction and maintenance) and a rodent-proof, moisture-resistant cereal store accessible to smallholder farmers for a small fee to reduce post-harvest losses.",
  },
  {
    title: "Farmer Training on Adaptation Techniques",
    desc: "Comprehensive training programs encourage farmers to diversify with alternative crops and livestock to adapt to changing climatic conditions and maintain resilient, productive farms.",
  },
  {
    title: "Implementing Drip Irrigation Systems",
    desc: "We train farmers on installing and maintaining drip irrigation systems to ensure efficient water use, reduce wastage, and sustain crop yields during water-scarce seasons.",
  },
  {
    title: "Promoting Organic Fertilizers",
    desc: "We teach farmers rapid composting techniques that improve soil health, reduce dependency on chemical fertilizers, and advance sustainable farming practices.",
  },
  {
    title: "Developing Bioenergy Solutions",
    desc: "We support biogas production from farm manure to manage agricultural waste and reduce reliance on conventional energy sources, contributing to environmental conservation.",
  },
  {
    title: "Strengthening Capacity Building Efforts",
    desc: "Hands-on training on our model farm covers modern farming techniques, financial literacy for farm management, and collaborative projects with agricultural research institutions.",
  },
];

const TEAM = [
  {
    name: "Dr. Elkana Otiang'",
    role: "Research & Implementation Consultant",
    location: "Nairobi",
    image: elkanaImg,
    shortBio:
      "A seasoned Veterinary, Public, and One Health professional with 14 years' experience in Utility of Livestock for Livelihood (Nutrition & Socioeconomics), Sustainable Agricultural Approaches for Food Security, Global Health Security Packages, AMR/IPC/WASH, Climate Change, Genomic Surveillance, Vaccine Introduction and Access, and Clinical Research.",
    fullBio: [
      "A seasoned Veterinary, Public, and One Health professional with 14 years' experience in Utility of Livestock for Livelihood (Nutrition & Socioeconomics); Sustainable Agricultural Approaches for Food Security; Global Health Security Packages—Zoonotic (Emerging, Re-emerging, and Endemic) and Non-zoonotic disease surveillance, Public Health Emergency Preparedness & Responses and Community Based Early Warnings, AMR/IPC/WASH and Environmental Pollution, Climate Change, Genomic Surveillance, Risk Communication and Community Engagement/Social and Behavior Change Campaigns, Vaccine Introduction and Access; Tertiary Institutions Teaching; Capacity Building and Mentorship; Sustainable investments and Human Centered Designs; Clinical Research procedures and Pharmacovigilance; Stakeholder and Consortium Management; Monitoring and Evaluation; Administration and Management.",
      "Passionate to support trainings in Veterinary Medicine and integrate knowledge acquired in various themes to integrate emerging issues. He has long mixed practice experiences in small scale sizes.",
      "He currently works as a Research and Implementation Consultant with Research World on Research and Implementation in Public Health and Agriculture. Most recently worked as an Independent Study Monitor with Ross University School of Veterinary Medicine (RUSVM) verifying animal subject welfare and protocol adherence; as a Temporary Costing Data Coordinator/Consultant for Respiratory Syncytial Virus (RSV) under PATH Centre for Vaccine Introduction and Access; and as a Senior Technical Advisor providing technical AMR and infectious disease expertise to global and national teams.",
      "Previously worked with Global Implementation Solutions (GIS) as a National Emergency Preparedness and Response Officer responsible for building National and Sub-National One Health Structures under the Performance of Veterinary Services (PVS) Pathway, Points of Entries, and IHR activities. Earlier served as KEMRI's Section Head and One Health Research Officer in western Kenya, linking Human, Animal, and Ecosystem health research studies/programs, as a Clinical Research Assistant Trainee at ACE Research, and taught Diploma and Undergraduate students in three public universities.",
      "Holds a PhD in Applied Microbiology (Virology Option) from the University of Nairobi, an MSc in Animal/Human/Ecosystem Health from the University of Pretoria, and a Bachelor's in Veterinary Medicine from the University of Nairobi. Completed additional short trainings provided by CDC, WSU, WHO, WOHA, FAO, ICIPE, ILRI, FHI 360, UoN, KEMRI, CITI, USAID, Alison, and GSI. Fluent in English and Swahili.",
      "Registered Veterinary Surgeon with the Kenya Veterinary Board, member of the Kenya Veterinary Association (having served as Vice-Chairman and Treasurer for the Nyanza Branch), and former member of the KEMRI Scientific Steering Committee (SSC) and KEMRI Animal Care and Use Committee (ACUC).",
    ],
  },
  {
    name: "Kevin Yogo",
    role: "Consultant",
    location: "Nairobi",
    image: yogoImg,
    shortBio:
      "Agricultural Economist with over 10 years of experience across entrepreneurship, capacity building, dairy ventures, horticulture, beekeeping, and agricultural trade. Currently Field Officer at SNV Netherlands Development Organization.",
    fullBio: [
      "Kevin Yogo is an Agricultural Economist with a wide range of experience across the agricultural space. He holds a BSc in Agriculture (Agricultural Economics Major) from the University of Nairobi and an ongoing MSc in Entrepreneurship at Jomo Kenyatta University of Agriculture and Technology (JKUAT).",
      "He currently works as a Field Officer at The Netherlands Development Organization (SNV), a position he has held since November 2022 with responsibilities on partner advisory, partner coordination, and financial management.",
      "His experience spans over 10 years implementing projects on Entrepreneurship, Capacity Building, Dairy Ventures, Horticulture, Beekeeping, and Agricultural Trade—including the World Bank-funded Kenya Agricultural Productivity & Agribusiness Project (KAPAP), enhancing Farmer Entrepreneurship in Development, Agriterra, and the Kenya Crops and Dairy Markets Systems (KCDMS) funded by USAID Feed the Future.",
      "He has initiated a dairy project supporting over 2,000 farmers to access dairy cows, artificial insemination, improved fodder availability and access, and milk and fodder markets.",
    ],
  },
];

export default function AgribusinessPage() {
  const [expanded, setExpanded] = useState({});

  const toggleBio = (name) => {
    setExpanded((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  return (
    <div className="w-full bg-white font-sans">
      {/* Page Hero Banner */}
      <div className="bg-[#005A9C] text-white py-10 px-4 md:px-12 border-b-4 border-blue-900">
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-widest text-blue-200 font-bold mb-1">
              Services
            </p>
            <h1 className="text-2xl md:text-3xl font-serif font-bold tracking-tight">
              Agricultural Research & Agribusiness Linkages
            </h1>
            <p className="text-sm text-blue-100 mt-2 max-w-2xl">
              Pioneering sustainable farming, model-farm training, post-harvest
              preservation, and market linkages across East Africa.
            </p>
          </div>
          <div className="text-xs text-blue-100 flex items-center gap-2 shrink-0">
            <a href="#home" className="hover:text-white hover:underline">
              Home
            </a>
            <span className="opacity-50">/</span>
            <span className="font-semibold text-white">Agribusiness</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-[1200px] mx-auto px-4 md:px-12 py-10 space-y-12">
        {/* Intro */}
        <p className="text-[15px] text-gray-700 leading-relaxed max-w-4xl">
          Our dedicated agricultural arm leads pioneering farming initiatives
          that promote sustainable practices and significantly boost
          productivity for farmers. These activities are conducted on a model
          farm operated by Research World Limited, serving as a hands-on
          training ground for smallholder farmers and partners.
        </p>

        {/* Core Activities Grid */}
        <section className="space-y-4">
          <h2 className="text-xl font-serif font-bold text-gray-900 border-b-2 border-[#005A9C] pb-2">
            Key Model-Farm Activities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {ACTIVITIES.map((act) => (
              <div
                key={act.title}
                className="bg-slate-50 border border-gray-200 border-l-4 border-l-[#005A9C] p-5"
              >
                <h3 className="text-sm font-bold text-gray-900 mb-1.5">
                  {act.title}
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {act.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Additional Activities */}
        <section className="bg-blue-50 border border-blue-200 p-6 space-y-3">
          <h2 className="text-lg font-serif font-bold text-[#005A9C]">
            Additional Linkages & Services
          </h2>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start gap-2.5">
              <span className="text-[#005A9C] font-bold">→</span>
              <span>
                <strong>
                  Connecting Farmers to Laboratories for Food Testing:
                </strong>{" "}
                Facilitating access to laboratory services so farmers meet food
                safety and quality standards, boosting compliance and product
                credibility.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="text-[#005A9C] font-bold">→</span>
              <span>
                <strong>Connecting Farmers to Markets:</strong> Assisting
                farmers in identifying and accessing reliable markets so produce
                reaches consumers efficiently and profitably.
              </span>
            </li>
          </ul>
        </section>

        {/* Agricultural Team */}
        <section className="space-y-6">
          <h2 className="text-2xl font-serif font-bold text-gray-900 border-b-2 border-[#005A9C] pb-2">
            Agricultural Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            {TEAM.map((member) => {
              const isOpen = Boolean(expanded[member.name]);
              return (
                <div
                  key={member.name}
                  className="bg-white border border-gray-200 shadow-xs overflow-hidden flex flex-col"
                >
                  <div className="h-72 bg-gray-100 overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="p-6 space-y-3">
                    <div className="text-center border-b border-gray-100 pb-3">
                      <h3 className="text-lg font-serif font-bold text-gray-900">
                        {member.name}
                      </h3>
                      <p className="text-xs font-semibold text-[#005A9C] mt-0.5">
                        {member.role}
                      </p>
                      <p className="text-[11px] text-gray-500 mt-1">
                        {member.location}
                      </p>
                    </div>

                    {isOpen ? (
                      <div className="space-y-2.5 text-xs text-gray-700 leading-relaxed">
                        {member.fullBio.map((para, i) => (
                          <p key={i}>{para}</p>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-gray-700 leading-relaxed">
                        {member.shortBio}
                      </p>
                    )}

                    <button
                      onClick={() => toggleBio(member.name)}
                      className="text-xs font-bold text-[#005A9C] hover:underline cursor-pointer pt-1"
                    >
                      {isOpen ? "Show less ↑" : "Read full profile ↓"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
