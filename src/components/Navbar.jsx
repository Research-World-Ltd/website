import React, { useState } from "react";

export default function Navbar({ onSelectPage }) {
  const [activeMenu, setActiveMenu] = useState(null);
  const [activeSubMenu, setActiveSubMenu] = useState(null);

  const closeMenus = () => {
    setActiveMenu(null);
    setActiveSubMenu(null);
  };

  const handleLinkClick = (e, href) => {
    const slug = href.replace("#", "");
    if (onSelectPage) {
      e.preventDefault();
      onSelectPage(slug);
    }
    closeMenus();
  };

  const navData = [
    { name: "Home", href: "#home", hasDropdown: false },
    {
      name: "About Us",
      href: "#about",
      hasDropdown: true,
      items: [
        { label: "Overview", href: "#overview" },
        { label: "Principles Of Management", href: "#principles" },
        { label: "Previous Collaborations", href: "#collaborations" },
        { label: "Available Resources", href: "#resources" },
        { label: "Contact Us", href: "#contact" },
      ],
    },
    {
      name: "Services",
      href: "#services",
      hasDropdown: true,
      items: [
        {
          label: "Fiscal Management",
          href: "#fiscal-management",
          hasSub: true,
          subItems: [
            { label: "Grants Management", href: "#grants-management" },
            { label: "Procurement Services", href: "#procurement-services" },
            {
              label: "Human Resources Management",
              href: "#human-resources-management",
            },
            { label: "Logistics", href: "#logistics" },
            { label: "Cash Transfers", href: "#cash-transfers" },
          ],
        },
        {
          label: "Scientific Programs",
          href: "#scientific-programs",
          hasSub: true,
          subItems: [
            {
              label: "Quality Management Systems",
              href: "#quality-management-systems",
            },
            {
              label: "Lab & Clinical Supplies",
              href: "#lab-clinical-supplies",
            },
            { label: "Laboratory Testing", href: "#laboratory-testing" },
            { label: "Research Systems", href: "#research-systems" },
            {
              label: "Cholera Rapid Test Trial",
              href: "#cholera-rapid-test-trial",
            },
            { label: "HIV Drug Resistance", href: "#hiv-drug-resistance" },
            { label: "Vector Surveillance", href: "#vector-surveillance" },
            { label: "HIV Kits Validation", href: "#hiv-kits-validation" },
            {
              label: "Spatial Repellent Trial",
              href: "#spatial-repellent-trial",
            },
            {
              label: "NopixGlobal Evaluation",
              href: "#nopixglobal-evaluation",
            },
          ],
        },
        {
          label: "Agricultural Research & Agribusiness Linkages",
          href: "#agribusiness",
        },
        { label: "Tech Solutions", href: "#tech" },
        { label: "Top Notch Support", href: "#support" },
      ],
    },
    { name: "Our Portfolio", href: "#portfolio", hasDropdown: false },
    { name: "Blog", href: "#blog", hasDropdown: false },
  ];

  return (
    <nav className="bg-white border-b border-gray-200 px-4 md:px-12 w-full sticky top-0 z-40">
      <div className="max-w-[1200px] mx-auto flex items-center justify-between">
        {/* Navigation Items */}
        <div className="flex items-center gap-6">
          {navData.map((menu) => {
            const isActive = activeMenu === menu.name;

            return (
              <div
                key={menu.name}
                className="relative"
                onMouseEnter={() =>
                  menu.hasDropdown && setActiveMenu(menu.name)
                }
                onMouseLeave={closeMenus}
              >
                {menu.hasDropdown ? (
                  <button
                    className={`px-3 py-3.5 text-[13.5px] transition-colors flex items-center gap-1 cursor-pointer border-b-2 border-transparent hover:bg-gray-50 ${
                      isActive
                        ? "font-extrabold text-[#005A9C] border-[#005A9C] underline underline-offset-8 decoration-2"
                        : "font-bold text-gray-700 hover:text-[#005A9C] hover:border-[#005A9C]"
                    }`}
                  >
                    {menu.name}
                    <svg
                      className={`w-2.5 h-2.5 mt-0.5 transition-transform ${
                        isActive
                          ? "text-[#005A9C] opacity-100 rotate-180"
                          : "opacity-40"
                      }`}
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
                ) : (
                  <a
                    href={menu.href}
                    onClick={(e) => handleLinkClick(e, menu.href)}
                    className="px-3 py-3.5 text-[13.5px] font-bold text-gray-700 hover:text-[#005A9C] hover:border-[#005A9C] hover:bg-gray-50 transition-colors flex items-center border-b-2 border-transparent"
                  >
                    {menu.name}
                  </a>
                )}

                {/* Primary Dropdown */}
                {menu.hasDropdown && isActive && (
                  <div className="absolute left-0 w-72 bg-white text-gray-800 shadow-xl border border-gray-200 py-1 z-50 rounded-xs">
                    {menu.items.map((item, idx) => (
                      <div
                        key={item.label}
                        className="relative"
                        onMouseEnter={() =>
                          item.subItems && setActiveSubMenu(item.label)
                        }
                        onMouseLeave={() =>
                          item.subItems && setActiveSubMenu(null)
                        }
                      >
                        <a
                          href={item.href}
                          onClick={(e) => handleLinkClick(e, item.href)}
                          className={`flex items-center justify-between px-5 py-2.5 text-xs font-semibold text-gray-700 hover:bg-blue-50 hover:text-[#005A9C] transition-colors ${
                            idx !== menu.items.length - 1
                              ? "border-b border-gray-100"
                              : ""
                          }`}
                        >
                          <span>{item.label}</span>
                          {item.hasSub && (
                            <svg
                              className="w-2.5 h-2.5 text-gray-600 shrink-0 ml-2"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="3.5"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M9 5l7 7-7 7"
                              />
                            </svg>
                          )}
                        </a>

                        {/* Nested Flyout Submenu (Fiscal Management & Scientific Programs) */}
                        {item.subItems && activeSubMenu === item.label && (
                          <div className="absolute left-full top-0 w-64 bg-white text-gray-800 shadow-xl border border-gray-200 py-1 z-50 rounded-xs">
                            {item.subItems.map((sub, sIdx) => (
                              <a
                                key={sub.label}
                                href={sub.href}
                                onClick={(e) => handleLinkClick(e, sub.href)}
                                className={`block px-5 py-2.5 text-xs font-semibold text-gray-700 hover:bg-blue-50 hover:text-[#005A9C] transition-colors ${
                                  sIdx !== item.subItems.length - 1
                                    ? "border-b border-gray-100"
                                    : ""
                                }`}
                              >
                                {sub.label}
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Search Icon */}
        <button
          className="text-[#005A9C] hover:text-blue-900 transition-colors cursor-pointer p-1"
          aria-label="Search"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </button>
      </div>
    </nav>
  );
}