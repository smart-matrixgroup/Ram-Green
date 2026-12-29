import { useEffect, useRef } from "react";
import Loader from "./components/Loader.jsx";
import SideRail from "./components/SideRail.jsx";
import Hero from "./components/Hero.jsx";
import Trust from "./components/Trust.jsx";
import Solutions from "./components/Solutions.jsx";
import Services from "./components/Services.jsx";
import Calculator from "./components/Calculator.jsx";
import Projects from "./components/Projects.jsx";
import About from "./components/About.jsx";
import Pricing from "./components/Pricing.jsx";
import Reviews from "./components/Reviews.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import Overlays from "./components/Overlays.jsx";
import MobileTabBar from "./components/MobileTabBar.jsx";
import SolarCost from "./components/SolarCost.jsx";
import SeasonalEffects from "./components/SeasonalEffects.jsx";
import { initSite } from "./lib/site.js";
import { backClosesPanels } from "./lib/appMode.js";
import { previewing, startPreview } from "./lib/previewMode.js";

export default function App() {
  const started = useRef(false);

  // the page effects work on the rendered markup, so start them once after the first render
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    initSite();
    if (!previewing) backClosesPanels();
    startPreview();
  }, []);

  return (
    <>
      {!previewing && <Loader />}
      <div className="scroll-progress" aria-hidden="true"><span id="progress"></span></div>
      <SideRail />
      <main>
        <div className="pin-zone" id="pinZone">
          <Hero />
          <Trust />
          <Solutions />
        </div>
        <Services />
        <Calculator />
        <Projects />
        <About />
        <Pricing />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <Overlays />
      <MobileTabBar />
      <SolarCost />
      {!previewing && <SeasonalEffects />}
    </>
  );
}
