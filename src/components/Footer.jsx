import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 text-xs py-12 mt-12 border-t-4 border-blue-700">
      <div className="max-w-7xl mx-auto px-4 md:px-12 grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
        <div>
          <h5 className="text-white font-bold mb-3 uppercase tracking-wider text-[11px]">
            Resources
          </h5>
          <ul className="space-y-2">
            <li>
              <a href="#index" className="hover:text-white">
                A-Z Site Index
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-white">
                Contact Directory
              </a>
            </li>
            <li>
              <a href="#faq" className="hover:text-white">
                Frequently Asked Questions
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h5 className="text-white font-bold mb-3 uppercase tracking-wider text-[11px]">
            Transparency
          </h5>
          <ul className="space-y-2">
            <li>
              <a href="#fraud" className="hover:text-white">
                Fraud Alert Notice
              </a>
            </li>
            <li>
              <a href="#privacy" className="hover:text-white">
                Privacy Statement
              </a>
            </li>
            <li>
              <a href="#terms" className="hover:text-white">
                Terms of Operational Use
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h5 className="text-white font-bold mb-3 uppercase tracking-wider text-[11px]">
            Main Office
          </h5>
          <p className="leading-relaxed">
            Research World Ltd Headquarters
            <br />
            Nairobi, Kenya
            <br />
            info@researchworld-ltd.org
          </p>
        </div>
        <div className="flex flex-col justify-between items-start md:items-end">
          <button className="bg-blue-700 text-white font-bold px-4 py-2 rounded hover:bg-blue-600 transition-colors">
            Contact Support
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-12 pt-6 border-t border-gray-800 text-center md:text-left flex flex-col md:flex-row justify-between text-gray-500">
        <p>© 2026 Research World Limited. All rights reserved.</p>
        <p className="mt-2 md:mt-0">
          Designed in adherence to international agency transparency frameworks.
        </p>
      </div>
    </footer>
  );
}
