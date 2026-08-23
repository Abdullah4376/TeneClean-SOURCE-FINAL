import { useEffect, useRef, useState } from "react";
import styles from "./Testimonials.module.css";

const REVIEWS = [
  {
    text: "TeneClean transformed my apartment before my lease ended. The team was on time, professional, and incredibly thorough. I got my full deposit back!",
    name: "Sarah M.",
    role: "Tenant",
  },
  {
    text: "I've tried 3 cleaning companies. TeneClean is the only one I've kept. Consistent quality every single time. Highly recommend.",
    name: "James K.",
    role: "Homeowner",
  },
  {
    text: "We use TeneClean for our office every week. The team is trustworthy, fast, and our workspace has never looked better. Worth every penny.",
    name: "Layla R.",
    role: "Office Manager",
  },
];

export default function Testimonials() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    if (paused) return;
    timerRef.current = setInterval(() => {
      setIdx((i) => (i + 1) % REVIEWS.length);
    }, 4500);
    return () => clearInterval(timerRef.current);
  }, [paused]);

  const prev = () => setIdx((i) => (i - 1 + REVIEWS.length) % REVIEWS.length);
  const next = () => setIdx((i) => (i + 1) % REVIEWS.length);

  return (
    <section className={`section ${styles.wrap}`} id="reviews">
      <div className="container">
        <div data-aos="fade-up">
          <span className="eyebrow" style={{ display: "block", textAlign: "center" }}>Reviews</span>
          <h2 className="section-title">Don't Take Our Word for It</h2>
          <div className={styles.rating}>
            <span className={styles.stars}>★★★★★</span>
            <span>4.9 / 5 — Based on 120+ Reviews</span>
          </div>
        </div>

        <div
          className={styles.carousel}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          data-aos="fade-up"
        >
          <button className={`${styles.arrow} ${styles.arrowLeft}`} onClick={prev} aria-label="Previous review">‹</button>

          <div className={styles.track}>
            {REVIEWS.map((r, i) => (
              <article
                key={i}
                className={`${styles.card} ${i === idx ? styles.active : ""}`}
                aria-hidden={i !== idx}
              >
                <div className={styles.stars}>★★★★★</div>
                <blockquote className={styles.quote}>"{r.text}"</blockquote>
                <div className={styles.author}>
                  <div className={styles.avatar}>{r.name[0]}</div>
                  <div>
                    <div className={styles.name}>{r.name}</div>
                    <div className={styles.role}>{r.role}</div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <button className={`${styles.arrow} ${styles.arrowRight}`} onClick={next} aria-label="Next review">›</button>
        </div>

        <div className={styles.dots}>
          {REVIEWS.map((_, i) => (
            <button
              key={i}
              className={`${styles.dot} ${i === idx ? styles.dotActive : ""}`}
              onClick={() => setIdx(i)}
              aria-label={`Go to review ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
