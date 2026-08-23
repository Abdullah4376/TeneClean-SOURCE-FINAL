import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import styles from "./Navbar.module.css";
import { scrollToId } from "../../lib/scrollToId.js";

const NAV_LINKS = [
  { label: "Home", href: "#top" },
  { label: "Services", href: "#services" },
  { label: "Before & After", href: "#before-after" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  const handleLink = (e, href) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const id = href.slice(1);
      if (id === "top") {
        if (pathname !== "/") { navigate("/"); return; }
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      if (pathname !== "/") {
        navigate("/");
        setTimeout(() => scrollToId(id), 100);
      } else {
        scrollToId(id);
      }
      setOpen(false);
    }
  };

  return (
    <header className={`${styles.nav} ${scrolled ? styles.scrolled : ""}`}>
      <div className={`container ${styles.inner}`}>
        <Link to="/" className={styles.logo} aria-label="TeneClean home">
          <span className={styles.logoNavy}>Tene</span><span className={styles.logoTeal}>Clean</span> <span className={styles.sparkle}>✨</span>
        </Link>

        <nav className={`${styles.links} ${open ? styles.linksOpen : ""}`} aria-label="Main navigation">
          {NAV_LINKS.map((l) =>
            l.href.startsWith("/") ? (
              <Link key={l.label} to={l.href} className={styles.link} onClick={() => setOpen(false)}>{l.label}</Link>
            ) : (
              <a key={l.label} href={l.href} className={styles.link} onClick={(e) => handleLink(e, l.href)}>{l.label}</a>
            )
          )}
          <Link to="/book" className={`${styles.bookBtn} ${styles.mobileBook}`} onClick={() => setOpen(false)}>Book Now</Link>
        </nav>

        <Link to="/book" className={styles.bookBtn}>Book Now</Link>

        <button
          className={`${styles.hamburger} ${open ? styles.hamburgerOpen : ""}`}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span></span><span></span><span></span>
        </button>
      </div>
    </header>
  );
}
