import React from "react";
import TransformBusinessPage from "./pages/TransformBusinessPage";
import WhatGetPage from "./pages/WhatGetPage";
import FrequentyAskedPage from "./pages/FrequentyAskedPage";
import Footer from "./components/Footer";
import TestimonialsSection from "./pages/TestimonialsSection";
import ConsultationSlotSection from "./pages/ConsultationSlotSection";
import NavbarPage from "./components/Navbar";
import HeroPage from "./pages/HeroPage";
import WhatDatrixPage from "./pages/WhatDatrixPage";
import SoundFamilarPage from "./pages/SoundFamilarPage";
import PillarPage from "./pages/PillarPage";
import HowWorksPage from "./pages/HowWorkPage";
import MeetYourExpertAdvisor from "./pages/MeetAdvisorPage";
import WhyDatrixSection from "./pages/DatrixDifferentPage";
import FormPage from "./pages/FormPage";

function App() {
  return (
    <div>
      <NavbarPage />
      <HeroPage />
      <SoundFamilarPage />
      <WhatDatrixPage />
      <PillarPage />
      <div id="how-it-works">
        <HowWorksPage />
      </div>
      <WhatGetPage />
      <TransformBusinessPage />
      <MeetYourExpertAdvisor />
      <WhyDatrixSection />
      <TestimonialsSection />
      <ConsultationSlotSection />
      <FrequentyAskedPage />
      <div id="form-section">
        <FormPage />
      </div>
      <Footer />
    </div>
  );
}

export default App;