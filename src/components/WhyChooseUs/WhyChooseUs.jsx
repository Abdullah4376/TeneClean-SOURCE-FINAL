import styles from "./WhyChooseUs.module.css";

const FEATURES = [
  { icon: "🔒", title: "Fully Insured & Bonded", text: "You're covered. Every single visit." },
  { icon: "✅", title: "Vetted Professionals Only", text: "Every cleaner is background-checked and trained." },

  { icon: "🌱", title: "Eco-Friendly Always", text: "Safe for your kids, pets, and the planet." },
  { icon: "🔄", title: "Free Re-Clean Guarantee", text: "Not satisfied? We'll come back at no charge." },
  { icon: "📱", title: "Easy Online Booking", text: "Book in 60 seconds — no phone calls needed." },
];

export default function WhyChooseUs() {
  return (
    <section className={`section ${styles.wrap}`}>
      <div className="container">
        <div data-aos="fade-up">
          <span className="eyebrow" style={{ display: "block", textAlign: "center" }}>Why Us</span>
          <h2 className="section-title">Why 500+ Families & Businesses Choose Us</h2>
          <p className="section-subtitle">We're not just cleaners — we're the reliable partner that gives you your weekends back.</p>
        </div>
        <div className={styles.grid}>
          {FEATURES.map((f, i) => (
            <div key={f.title} className={styles.item} data-aos="fade-up" data-aos-delay={i * 60}>
              <div className={styles.icon}>{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
