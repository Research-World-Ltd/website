import React from "react";
import brianImg from "../assets/profiles/brian.jpeg";

const SOLUTIONS = [
  {
    title: "Custom Software Development",
    desc: "Tailored solutions designed to meet your organization's unique needs, from government tax systems to enterprise resource planning (ERP) platforms.",
  },
  {
    title: "Cloud Infrastructure Services",
    desc: "Secure and scalable cloud computing solutions to support digital transformation, ensuring agility and business continuity.",
  },
  {
    title: "Cybersecurity Solutions",
    desc: "Protect your data and systems with comprehensive security frameworks, including firewalls, encryption, and secure access protocols.",
  },
  {
    title: "Bot Development & Automation",
    items: [
      "Customer Support Automation: Intelligent 24/7 chatbots for handling inquiries and resolving issues.",
      "Workflow Automation: Streamlining repetitive tasks from data entry to scheduling.",
      "Data Collection & Analysis: Bots that gather real-time insights for informed decision-making.",
    ],
  },
  {
    title: "Interactive Dashboards",
    items: [
      "Customizable Interfaces: Tailored dashboards keeping relevant KPIs at your fingertips.",
      "Real-Time Data Updates: Enabling swift responses to changing operational environments.",
      "User-Friendly Design: Intuitive interfaces for effortless team navigation.",
    ],
  },
  {
    title: "Data Management & Advanced Analytics",
    items: [
      "Data Integration, Security & Governance: Ensuring consistency, compliance, and integrity across sources.",
      "Predictive Analytics & Machine Learning: Forecasting trends, identifying opportunities, and mitigating risks.",
      "Business Intelligence: Transforming raw data into strategic, decision-ready assets.",
    ],
  },
];

export default function TechSolutionsPage() {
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
              Tech Solutions
            </h1>
            <p className="text-sm text-blue-100 mt-2 max-w-2xl">
              Robust, scalable software engineering, cloud infrastructure,
              interactive dashboards, and data analytics across Africa.
            </p>
          </div>
          <div className="text-xs text-blue-100 flex items-center gap-2 shrink-0">
            <a href="#home" className="hover:text-white hover:underline">
              Home
            </a>
            <span className="opacity-50">/</span>
            <span className="font-semibold text-white">Tech Solutions</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-[1200px] mx-auto px-4 md:px-12 py-10 space-y-12">
        <p className="text-[15px] text-gray-700 leading-relaxed max-w-4xl">
          We are a trusted provider of cutting-edge technological solutions,
          specializing in delivering robust and scalable services for
          governments, corporations, and institutions across Sierra Leone,
          Kenya, and Rwanda. Our expertise in IT infrastructure and digital
          transformation streamlines operations, enhances productivity, and
          drives innovation.
        </p>

        {/* Solutions Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SOLUTIONS.map((sol) => (
            <div
              key={sol.title}
              className="bg-slate-50 border border-gray-200 border-t-4 border-t-[#005A9C] p-6 space-y-3"
            >
              <h3 className="text-base font-serif font-bold text-gray-900">
                {sol.title}
              </h3>
              {sol.desc && (
                <p className="text-xs text-gray-600 leading-relaxed">
                  {sol.desc}
                </p>
              )}
              {sol.items && (
                <ul className="space-y-2 text-xs text-gray-600 list-disc pl-4 leading-relaxed">
                  {sol.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </section>

        {/* Supporting Technologies & CTA */}
        <section className="bg-[#005A9C] text-white p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-xl font-serif font-bold">
              Supporting Technologies & Why Choose Us
            </h2>
            <p className="text-xs text-blue-100 leading-relaxed">
              Backed by Cloud Computing, IoT Integration, and Cybersecurity
              frameworks, we partner closely with you to understand your unique
              requirements and deliver solutions built for real-world impact.
            </p>
          </div>
          <a
            href="mailto:rw@researchworld-ltd.org"
            className="bg-white text-[#005A9C] hover:bg-blue-50 font-bold text-xs px-6 py-3 rounded-xs shrink-0 text-center transition-colors"
          >
            Contact Our Tech Team
          </a>
        </section>

        {/* Tech Team */}
        <section className="space-y-6">
          <h2 className="text-2xl font-serif font-bold text-gray-900 border-b-2 border-[#005A9C] pb-2">
            Tech Team
          </h2>
          <div className="max-w-sm bg-white border border-gray-200 shadow-xs p-6 text-center space-y-3">
            <div className="w-28 h-28 mx-auto rounded-full overflow-hidden border-2 border-[#005A9C] shadow-xs">
              <img
                src={brianImg}
                alt="Brian Otieno"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div>
              <h3 className="text-lg font-serif font-bold text-gray-900">
                Brian Otieno
              </h3>
              <p className="text-xs font-semibold text-[#005A9C] mt-0.5">
                Lead, Tech Solutions
              </p>
              <p className="text-xs text-gray-600 mt-2 leading-relaxed">
                Leading software architecture, cloud infrastructure, data
                engineering, and digital transformation initiatives for Research
                World Limited.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
