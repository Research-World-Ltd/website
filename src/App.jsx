import React from "react";
import GlobalTopBar from "./components/GlobalTopBar";
import BrandHeader from "./components/BrandHeader";
import Navbar from "./components/Navbar";
import HeroSlider from "./components/HeroSlider";
import MainContent from "./components/MainContent";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      <GlobalTopBar />
      <BrandHeader />
      <Navbar />
      <HeroSlider />
      <MainContent />
      <Footer />
    </div>
  );
}
