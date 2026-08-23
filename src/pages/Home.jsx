import { useEffect } from "react";
import Hero from "../components/Hero/Hero.jsx";
import StatsCounter from "../components/StatsCounter/StatsCounter.jsx";
import BeforeAfter from "../components/BeforeAfter/BeforeAfter.jsx";
import Services from "../components/Services/Services.jsx";
import WhyChooseUs from "../components/WhyChooseUs/WhyChooseUs.jsx";
import Testimonials from "../components/Testimonials/Testimonials.jsx";
import HowItWorks from "../components/HowItWorks/HowItWorks.jsx";
import FAQ from "../components/FAQ/FAQ.jsx";

export default function Home() {
  useEffect(() => {
    document.title = "TeneClean — Professional Cleaning Services · Spotless, Guaranteed";
    setMeta("description", "TeneClean delivers eco-friendly, insured, and trusted cleaning services for homes and offices. Book your free quote in 60 seconds.");
    setMeta("og:title", "TeneClean — A Spotless Home, Guaranteed.", true);
    setMeta("og:description", "Professional, eco-friendly cleaning services. Trusted by 500+ families.", true);
  }, []);

  return (
    <>
      <Hero />
      <StatsCounter />
      <BeforeAfter />
      <Services />
      <WhyChooseUs />
      <Testimonials />
      <HowItWorks />
      <FAQ />
    </>
  );
}

function setMeta(name, content, isProperty = false) {
  const key = isProperty ? "property" : "name";
  let tag = document.querySelector(`meta[${key}="${name}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(key, name);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}
