import { Link } from "react-router-dom";
import BeforeAfterCard from "./BeforeAfterCard.jsx";
import styles from "./BeforeAfter.module.css";

const CARDS = [
  {
    label: "Kitchen Deep Clean",
    before: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=900&auto=format&fit=crop&q=70",
    after:  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&auto=format&fit=crop&q=70",
  },
  {
    label: "Bathroom Restoration",
    before: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=900&auto=format&fit=crop&q=70",
    after:  "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=900&auto=format&fit=crop&q=70&sat=-30&brightness=1.1",
  },
  {
    label: "Living Room Refresh",
    before: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=900&auto=format&fit=crop&q=70",
    after:  "https://images.unsplash.com/photo-1615873968403-89e068629265?w=900&auto=format&fit=crop&q=70",
  },
  {
    label: "Carpet Revival",
    before: "https://images.unsplash.com/photo-1558317374-067fb5f30001?w=900&auto=format&fit=crop&q=70",
    after:  "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=900&auto=format&fit=crop&q=70",
  },
];

export default function BeforeAfter() {
  return (
    <section className={`section ${styles.wrap}`} id="before-after">
      <div className="container">
        <div data-aos="fade-up">
          <span className="eyebrow" style={{ display: "block", textAlign: "center" }}>Results</span>
          <h2 className="section-title">See the TeneClean Difference</h2>
          <p className="section-subtitle">Real results from real cleans. Drag the slider to reveal the transformation.</p>
        </div>
        <div className={styles.grid}>
          {CARDS.map((c, i) => (
            <div key={c.label} data-aos="fade-up" data-aos-delay={i * 80}>
              <BeforeAfterCard {...c} />
            </div>
          ))}
        </div>

        <div className={styles.ctaBanner} data-aos="fade-up">
          <div>
            <h3 className={styles.ctaTitle}>Want results like these?</h3>
            <p className={styles.ctaSub}>Your home is next. Book in 60 seconds.</p>
          </div>
          <Link to="/book" className={styles.ctaBtn}>Book Now →</Link>
        </div>
      </div>
    </section>
  );
}
