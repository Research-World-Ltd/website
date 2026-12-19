import React, { useState, useEffect } from "react";
import GlobalTopBar from "./components/GlobalTopBar";
import BrandHeader from "./components/BrandHeader";
import Navbar from "./components/Navbar";
import HeroSlider from "./components/HeroSlider";
import MainContent from "./components/MainContent";
import AboutUsPage from "./components/AboutUsPage";
import FiscalManagementPage from "./components/FiscalManagementPage";
import ScientificProgramsPage from "./components/ScientificProgramsPage";
import AgribusinessPage from "./components/AgribusinessPage";
import TechSolutionsPage from "./components/TechSolutionsPage";
import OurPortfolioPage from "./components/OurPortfolioPage";
import Footer from "./components/Footer";
import { aboutPages } from "./data/aboutUsData";
import { fiscalPages } from "./data/fiscalManagementData";
import { scientificPages } from "./data/scientificProgramsData";

const STANDALONE_SLUGS = ["agribusiness", "tech", "portfolio"];

export default function App() {
  const isValidSlug = (slug) =>
    Boolean(
      aboutPages[slug] ||
      fiscalPages[slug] ||
      scientificPages[slug] ||
      STANDALONE_SLUGS.includes(slug),
    );

  const getInitialSlug = () => {
    const hash = window.location.hash.replace("#", "");
    return isValidSlug(hash) ? hash : "home";
  };

  const [activePage, setActivePage] = useState(getInitialSlug);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace("#", "");
      if (isValidSlug(hash)) {
        setActivePage(hash);
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (hash === "home" || hash === "") {
        setActivePage("home");
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const handleSelectPage = (slug) => {
    if (slug === "about") {
      slug = "overview";
    }
    window.location.hash = slug;
    setActivePage(slug);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderPage = () => {
    if (aboutPages[activePage]) {
      return (
        <AboutUsPage activeSlug={activePage} onSelectPage={handleSelectPage} />
      );
    }
    if (fiscalPages[activePage]) {
      return (
        <FiscalManagementPage
          activeSlug={activePage}
          onSelectPage={handleSelectPage}
        />
      );
    }
    if (scientificPages[activePage]) {
      return (
        <ScientificProgramsPage
          activeSlug={activePage}
          onSelectPage={handleSelectPage}
        />
      );
    }
    if (activePage === "agribusiness") {
      return <AgribusinessPage />;
    }
    if (activePage === "tech") {
      return <TechSolutionsPage />;
    }
    if (activePage === "portfolio") {
      return <OurPortfolioPage />;
    }
    return (
      <>
        <HeroSlider onSelectPage={handleSelectPage} />
        <MainContent />
      </>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      <GlobalTopBar />
      <BrandHeader />
      <Navbar onSelectPage={handleSelectPage} />
      {renderPage()}
      <Footer />
    </div>
  );
}
