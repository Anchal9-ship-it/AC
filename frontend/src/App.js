import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";

import Navbar from "./components/Navbar";
import SnowParticles from "./components/SnowParticles";
import HeroSlider from "./components/HeroSlider";
import ProductsSection from "./components/ProductsSection";
import ServicesSection from "./components/ServicesSection";
import ShopSection from "./components/ShopSection";
import HowItWorksSection from "./components/HowItWorksSection";
import WhyChooseUsSection from "./components/WhyChooseUsSection";
import GlobeSection from "./components/GlobeSection";
import TestimonialsSection from "./components/TestimonialsSection";
import CTASection from "./components/CTASection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import MobileBottomBar from "./components/MobileBottomBar";
import siteConfig from "./config/siteConfig";

const Home = () => {
  return (
    <div className="relative ir-frost-bg min-h-screen">
      {siteConfig.featureToggles.snowParticles && <SnowParticles count={36} />}
      <div className="relative z-10">
        <Navbar />
        <main>
          <HeroSlider />
          <ProductsSection />
          <ServicesSection />
          <ShopSection />
          <HowItWorksSection />
          <WhyChooseUsSection />
          <GlobeSection />
          <TestimonialsSection />
          <CTASection />
          <ContactSection />
        </main>
        <Footer />
        {siteConfig.featureToggles.stickyMobileBar && <MobileBottomBar />}
      </div>
    </div>
  );
};

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
      <Toaster position="top-right" richColors />
    </>
  );
}

export default App;
