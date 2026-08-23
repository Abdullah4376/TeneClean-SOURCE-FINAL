import { useEffect, useRef, useState } from "react";
import styles from "./StatsCounter.module.css";

const STATS = [
  { icon: "🏠", value: 2000, suffix: "+", label: "Homes Cleaned" },
  { icon: "⭐", value: 4.9, suffix: "/5", label: "Average Rating", decimals: 1 },
  { icon: "👥", value: 500, suffix: "+", label: "Happy Clients" },
  { icon: "📅", value: 5, suffix: "+", label: "Years of Experience" },
];

export default function StatsCounter() {
  const ref = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) { setStarted(true); obs.disconnect(); }
        });
      },
      { threshold: 0.3 }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section className={styles.strip} ref={ref}>
      <div className={`container ${styles.grid}`}>
        {STATS.map((s, i) => (
          <StatItem key={i} {...s} start={started} />
        ))}
      </div>
    </section>
  );
}

function StatItem({ icon, value, suffix, label, decimals = 0, start }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf; const startT = performance.now(); const dur = 1400;
    const tick = (t) => {
      const p = Math.min(1, (t - startT) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(value * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, value]);

  return (
    <div className={styles.item}>
      <div className={styles.icon}>{icon}</div>
      <div className={styles.value}>
        {decimals ? n.toFixed(decimals) : Math.round(n).toLocaleString()}
        <span className={styles.suffix}>{suffix}</span>
      </div>
      <div className={styles.label}>{label}</div>
    </div>
  );
}
