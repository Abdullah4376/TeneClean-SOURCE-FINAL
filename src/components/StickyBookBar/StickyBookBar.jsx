import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import styles from "./StickyBookBar.module.css";

export default function StickyBookBar() {
  const [visible, setVisible] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    if (pathname !== "/") { setVisible(false); return; }
    const onScroll = () => setVisible(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  if (pathname !== "/") return null;

  return (
    <div className={`${styles.bar} ${visible ? styles.visible : ""}`}>
      <div className={`container ${styles.inner}`}>
        <span className={styles.text}>Ready for a spotless space? Get your free quote in 60 seconds.</span>
        <Link to="/book" className={styles.btn}>Book Now →</Link>
      </div>
    </div>
  );
}
