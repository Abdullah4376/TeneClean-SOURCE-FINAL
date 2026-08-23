import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import "./styles/global.css";

import Navbar from "./components/Navbar/Navbar.jsx";
import Footer from "./components/Footer/Footer.jsx";
import WhatsAppButton from "./components/WhatsAppButton/WhatsAppButton.jsx";
import StickyBookBar from "./components/StickyBookBar/StickyBookBar.jsx";
import ScrollProgressBar from "./components/ScrollProgressBar/ScrollProgressBar.jsx";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop.jsx";

import Home from "./pages/Home.jsx";
import Book from "./pages/Book.jsx";
import Contact from "./pages/Contact.jsx";

export default function App() {
  useEffect(() => {
    AOS.init({
      duration: 700,
      once: true,
      easing: "ease-out-cubic",
      offset: 60,
    });
  }, []);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <ScrollProgressBar />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/book" element={<Book />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
      <StickyBookBar />
      <WhatsAppButton />
    </BrowserRouter>
  );
}
