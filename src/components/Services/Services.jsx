import { Link } from "react-router-dom";
import styles from "./Services.module.css";

const SERVICES = [
  { icon: "🏠", name: "Regular House Cleaning", desc: "Weekly, bi-weekly, or monthly recurring cleans tailored to your schedule." },
  { icon: "🧹", name: "Deep Cleaning", desc: "Thorough top-to-bottom cleaning for neglected spaces that need extra love." },
  { icon: "📦", name: "Move-In / Move-Out", desc: "Leave your old home spotless and start fresh in your new one." },
  { icon: "🏢", name: "Office & Commercial", desc: "Keep your workplace clean, healthy, and professional every day." },
  { icon: "🔨", name: "Post-Construction", desc: "Remove all dust and debris after renovations or new builds." },
  { icon: "🌿", name: "Eco-Friendly Green Clean", desc: "Non-toxic, child- and pet-safe products only. Better for everyone." },
];

export default function Services() {
  return (
    <section className={`section ${styles.wrap}`} id="services">
      <div className="container">
        <div data-aos="fade-up">
          <span className="eyebrow" style={{ display: "block", textAlign: "center" }}>Services</span>
          <h2 className="section-title">Everything We Clean</h2>
          <p className="section-subtitle">From weekly touch-ups to full deep cleans — we handle every space with the same obsession for detail.</p>
        </div>
        <div className={styles.grid}>
          {SERVICES.map((s, i) => (
            <article key={s.name} className={styles.card} data-aos="fade-up" data-aos-delay={i * 60}>
              <div className={styles.icon}>{s.icon}</div>
              <h3 className={styles.name}>{s.name}</h3>
              <p className={styles.desc}>{s.desc}</p>
              <Link to="/book" className={styles.link}>Book This →</Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
