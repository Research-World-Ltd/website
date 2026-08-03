import React, { useState } from "react";

export default function Navbar() {
  const [activeMenu, setActiveMenu] = useState(null);

  const menus = {
    "About Us": ["Who We Are", "Director's Message", "Our Board", "FAQs"],
    "Our Work": [
      "Consultancy Services",
      "Data Analytics",
      "Capacity Building",
      "Project Map",
    ],
    Publications: ["Research Papers", "Policy Briefs", "Annual Reports"],
    "News & Events": ["Latest News", "Upcoming Webinars", "Press Releases"],
    "Get Involved": ["Careers", "Internships", "Tenders"],
  };

  return (
    <nav className="bg-white border-b border-gray-200 px-4 md:px-12 w-full sticky top-0 z-40">
      {/* Aligned left strictly to 1200px container bounds */}
      <div className="max-w-[1200px] mx-auto flex items-center justify-start">
        {Object.keys(menus).map((menuName) => (
          <div
            key={menuName}
            className="relative"
            onMouseEnter={() => setActiveMenu(menuName)}
            onMouseLeave={() => setActiveMenu(null)}
          >
            <button className="px-4 py-3.5 text-[13px] font-bold text-gray-700 hover:text-[#005A9C] hover:bg-gray-50 transition-colors flex items-center gap-1 cursor-pointer border-b-2 border-transparent hover:border-[#005A9C]">
              {menuName}
              <svg
                className="w-2.5 h-2.5 opacity-40 mt-0.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            {activeMenu === menuName && (
              <div className="absolute left-0 w-60 bg-white text-gray-800 shadow-lg border border-gray-200 py-1.5 z-50">
                {menus[menuName].map((item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                    className="block px-5 py-2 text-xs font-semibold text-gray-600 hover:bg-blue-50 hover:text-[#005A9C] transition-colors"
                  >
                    {item}
                  </a>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </nav>
  );
}
