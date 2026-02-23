import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import TopNavbar from "./components/TopNavbar.jsx";
import HeroWithForm from "./components/HeroWithForm.jsx";
import Footer from "./components/Footer.jsx";
import ConsultingLeverage from "./components/ConsultingLeverage.jsx";
import Cards from "./components/Cards.jsx";
import OpenSource from "./components/OpenSource.jsx";
import FlexiPack from "./components/FlexiPack.jsx";
import Smallpage from "./components/Smallpage.jsx";
import GetPricing from "./components/GetPricingModal.jsx";
import TechnicalServices from "./TechnicalServices.jsx";
// import TechnicalServicesDetail from "./TechnicalServicesDetail.jsx";

 // ✅ NEW IMPORT

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-root">
        <TopNavbar />

        <Routes>
          {/* HOME PAGE */}
          <Route
            path="/"
            element={
              <main>
                <HeroWithForm />
                <ConsultingLeverage />
                <Cards />
                <OpenSource />
                <FlexiPack />
                <Smallpage />
                <TechnicalServices/>
                {/* <TechnicalServicesDetail/> */}
              </main>
            }
          />

          {/* GET PRICING PAGE */}
          <Route path="/get-pricing" element={<GetPricing/>} />
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  );
}
