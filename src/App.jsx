
import { useEffect } from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import { Helmet, HelmetProvider } from "react-helmet-async";

import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import TopBar from "./components/TopBar/TopBar/TopBar";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Category from "./components/Category/Category";
import Discover from "./components/Discover/Discover";
import EMIBanner from "./components/EMIBanner/EMIBanner";
import Trending from "./components/Trending/Trending";
import EMI from "./components/EMI/EMI";
import TrustBenefits from "./components/TrustBenefits/TrustBenefits";
import Services from "./components/Services/Services";
import Legacy from "./components/Legacy/Legacy";
import Testimonials from "./components/Testimonials/Testimonials";
import ContactInfo from "./components/ContactInfo/ContactInfo";
import Footer from "./components/Footer/Footer";
import Copyright from "./components/Copyright/Copyright";

import "./App.css";

gsap.registerPlugin(ScrollTrigger);

/* =========================================
   HOME PAGE
========================================= */

function Home() {
  return (
    <>
      <Helmet>
        <title>Aradhya Jewellers | Timeless Elegance</title>

        <meta
          name="description"
          content="Discover exquisite jewellery and timeless craftsmanship at Aradhya Jewellers."
        />

        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0"
        />
      </Helmet>

      <main className="home-page">
        {/* Floating Jewellery Navbar */}
        <TopBar />
        <Navbar />

        {/* Hero Section */}
        <Hero />

        {/* Category Section */}
        <Category />
        <Discover />
        <EMIBanner />
        <Trending />
        <EMI />
        <TrustBenefits />
        <Services />
        <Legacy />
        <Testimonials />
        <ContactInfo />
        <Footer />
        <Copyright />
      </main>
    </>
  );
}

/* =========================================
   APP COMPONENT
========================================= */

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
      smoothTouch: false,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
      infinite: false,
    });

    // Update ScrollTrigger whenever Lenis scrolls.
    lenis.on("scroll", ScrollTrigger.update);

    // Keep Lenis and GSAP synchronized.
    const updateScroll = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateScroll);

    // Avoid conflicting animation clocks.
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateScroll);
      lenis.destroy();
    };
  }, []);

  return (
    <HelmetProvider>
      <BrowserRouter>
        <div className="app-shell">
          <Routes>
            {/* Home Page */}
            <Route path="/" element={<Home />} />

            {/* Future Jewellery Routes */}
            <Route
              path="*"
              element={<Navigate to="/" replace />}
            />
          </Routes>
        </div>
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;
