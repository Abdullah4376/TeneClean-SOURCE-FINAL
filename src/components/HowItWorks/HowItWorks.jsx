import { Link } from "react-router-dom";
import styles from "./HowItWorks.module.css";

const STEPS = [
  { icon: "📋", num: "01", title: "Fill Out the Form", text: "Tell us about your space and what you need. Takes 60 seconds." },
  { icon: "📞", num: "02", title: "We Confirm & Schedule", text: "Our team will reach out to finalize details." },
  { icon: "✨", num: "03", title: "Sit Back & Relax", text: "We arrive on time and leave your space absolutely spotless." },
];

export default function HowItWorks() {
  return (
    <section className={`section ${styles.wrap}`}>
      <div className="container">
        <div data-aos="fade-up">
          <span className="eyebrow" style={{ display: "block", textAlign: "center" }}>Process</span>
          <h2 className="section-title">3 Simple Steps to a Cleaner Space</h2>
          <p className="section-subtitle">Booking with TeneClean is refreshingly easy — no phone tag, no hassle.</p>
        </div>

        <div className={styles.steps}>
          {STEPS.map((s, i) => (
            <div key={s.num} className={styles.step} data-aos="fade-up" data-aos-delay={i * 120}>
              <div className={styles.icon}>{s.icon}</div>
              <div className={styles.num}>Step {s.num}</div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>

        <div className={styles.ctaWrap} data-aos="fade-up">
          <Link to="/book" className="btn btn-primary">Start Now →</Link>
        </div>
      </div>
    </section>
  );
}
