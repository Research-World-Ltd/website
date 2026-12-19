import React, { useState } from "react";

// Asset imports from src/assets/profiles/
import jlusikeImg from "../assets/profiles/jlusike.png";
import roderoImg from "../assets/profiles/rodero.jpeg";
import muyanziImg from "../assets/profiles/muyanzi.jpeg";
import wanyangaImg from "../assets/profiles/wanyanga.PNG";

export default function TeamSection() {
  const [selectedMember, setSelectedMember] = useState(null);

  const teamMembers = [
    {
      name: "Judith N Lusike",
      role: "Operations",
      image: jlusikeImg,
      linkedin: "https://www.linkedin.com/in/judith-lusike-nabwera-99400956/",
      bio: "I am a public health specialist with over 10 years of program implementation and managerial skills and MPH from LSHTM. I spearhead the infectious disease program at the Clinton Health Access Initiative (CHAI) based in Nairobi, Kenya. I am the Director, Business Strategy & Innovation at Research World. My key areas of expertise include developing relations and collaborations with donors, government, partners, supplier negotiations, procurement, program management, developing new areas of strategy and capacity building. I am always interested in connecting and learning from others within and outside my field of practice on how best to be impactful and to deliver on sustainable, long term results.",
    },
    {
      name: "Ronald Odero",
      role: "Consultant",
      image: roderoImg,
      linkedin: "https://www.linkedin.com/in/ronald-odero-1a094883/",
      bio: "Ronald Odero is a seasoned Technical Advisor and Microbiologist at AMREF Health Africa in Nairobi, Kenya. With extensive experience in overseeing USG and Global Fund programs, he has been pivotal in integrating TB diagnostic tools into national health systems. Ronald has served as a consultant for AMREF, CDC, and the Global Fund, focusing on technical assistance and policy development in TB and HIV. He has held key advisory roles, contributing to national policy and strategic planning for TB control. Ronald's previous positions include Research Scientist at KEMRI-CDC and Assistant Research Officer at KEMRI/CGHR. He is currently pursuing a Master of Public Health.",
    },
    {
      name: "Victoria Muyanzi",
      role: "Director",
      image: muyanziImg,
      linkedin: "https://www.linkedin.com/in/victoria-wanyanga-2b6912115/",
      bio: "Over 8 years of experience in analytics and project management spanning various sectors including construction, hospitality, M&A, and banking. My key competencies include business analytics, performance management, project planning, stakeholder management etc. I am passionate about the use of data in the decision-making process and I am responsible for driving the data culture in my current role in liaison with financial officers as well as ICT personnel.",
    },
    {
      name: "Wanyanga Baraka",
      role: "Asst. Director",
      image: wanyangaImg,
      linkedin: "https://www.linkedin.com/in/baraka-wanyanga-a869311a1/",
      bio: "Wanyanga Baraka Abraham is a driven final-year LLB student at Uganda Christian University (UCU), with a passion for legal excellence and social impact. An award-winning meoter, he has represented UCU in prestigious global competitions, showcasing sharp advocacy skills. Currently, Wanyanga serves in corporate policy and compliance at a health-focused NGO, ensuring organizational integrity. He honed his legal expertise through an internship at a top-tier, globally ranked chambers firm. Fueled by a commitment to justice, Wanyanga balances rigorous academics with a pursuit of meaningful change.",
    },
  ];

  return (
    <section className="mt-16 border-t border-gray-200 pt-10 font-sans">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b-2 border-[#005A9C] pb-3 mb-10">
        <div>
          <span className="text-[11px] font-bold text-[#005A9C] uppercase tracking-widest block mb-1">
            Our Experts
          </span>
          <h3 className="text-2xl font-serif font-bold text-gray-900 tracking-tight">
            Leadership & Technical Advisors
          </h3>
        </div>
        <p className="text-xs text-gray-500 mt-2 md:mt-0">
          Click on any team member to view their complete profile
        </p>
      </div>

      {/* 4 Cards in 1 Row Layout (Desktop: grid-cols-4) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {teamMembers.map((member) => (
          <div
            key={member.name}
            className="bg-white border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 rounded-lg overflow-hidden flex flex-col justify-between group"
          >
            <div className="p-5 flex flex-col items-center text-center">
              {/* Profile Image Arch Container */}
              <div className="w-28 h-32 mb-4 overflow-hidden rounded-t-full rounded-b-2xl border-2 border-gray-100 shadow-inner bg-gray-50 relative group-hover:border-[#005A9C] transition-colors">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Name & Role */}
              <h4 className="text-base font-bold text-gray-900 group-hover:text-[#005A9C] transition-colors leading-tight">
                {member.name}
              </h4>
              <span className="inline-block px-2.5 py-0.5 mt-1.5 bg-blue-50 text-[#005A9C] text-[11px] font-semibold rounded-full border border-blue-100">
                {member.role}
              </span>

              {/* Truncated Bio Preview (3 lines) */}
              <p className="text-xs text-gray-600 mt-3 leading-relaxed line-clamp-3">
                {member.bio}
              </p>
            </div>

            {/* Card Footer Action Links */}
            <div className="px-5 py-3 bg-gray-50 border-t border-gray-100 flex items-center justify-between text-xs">
              <button
                onClick={() => setSelectedMember(member)}
                className="text-[#005A9C] font-bold hover:underline flex items-center gap-1 cursor-pointer"
              >
                Read More
                <svg
                  className="w-3 h-3"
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
              </button>

              <a
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-[#0A66C2] transition-colors p-1"
                title={`${member.name} LinkedIn`}
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Styled Bio Modal Backdrop */}
      {selectedMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
          <div
            className="bg-white rounded-xl shadow-2xl border border-gray-100 max-w-xl w-full overflow-hidden relative transform transition-all"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Accent Header */}
            <div className="bg-[#005A9C] h-24 w-full relative">
              <button
                onClick={() => setSelectedMember(null)}
                className="absolute top-3 right-3 bg-black/20 hover:bg-black/40 text-white rounded-full p-1.5 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {/* Modal Content */}
            <div className="px-6 pb-6 pt-0 relative">
              {/* Profile Image overlapping header */}
              <div className="flex justify-between items-end -mt-12 mb-4">
                <div className="w-24 h-28 overflow-hidden rounded-t-full rounded-b-xl border-4 border-white shadow-md bg-white">
                  <img
                    src={selectedMember.image}
                    alt={selectedMember.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <a
                  href={selectedMember.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#0A66C2] hover:bg-blue-700 text-white px-3.5 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-colors"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                  LinkedIn Profile
                </a>
              </div>

              {/* Header Info */}
              <h3 className="text-xl font-bold text-gray-900">
                {selectedMember.name}
              </h3>
              <p className="text-xs font-bold text-[#005A9C] uppercase tracking-wider mb-4">
                {selectedMember.role}
              </p>

              {/* Full Bio Scrollable Area */}
              <div className="max-h-60 overflow-y-auto pr-2 border-t border-gray-100 pt-3">
                <p className="text-xs text-gray-700 leading-relaxed space-y-2 whitespace-pre-line">
                  {selectedMember.bio}
                </p>
              </div>

              {/* Modal Bottom Action Button */}
              <div className="mt-6 pt-3 border-t border-gray-100 flex justify-end">
                <button
                  onClick={() => setSelectedMember(null)}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold rounded transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
