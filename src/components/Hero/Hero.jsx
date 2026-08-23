import { Link } from "react-router-dom";
import styles from "./Hero.module.css";
import { scrollToId } from "../../lib/scrollToId.js";

export default function Hero() {
  return (
    <section className={styles.hero} id="top">
      <div className={styles.decorTop} aria-hidden="true" />
      <div className={styles.decorBottom} aria-hidden="true" />
      <div className={`container ${styles.grid}`}>
        <div className={styles.left} data-aos="fade-right">
          <span className={styles.badge}>⭐ Rated #1 Cleaning Service</span>
          <h1 className={styles.title}>
            A Spotless Home,<br />
            <span className={styles.accent}>Guaranteed.</span>
          </h1>
          <p className={styles.sub}>
            Professional, eco-friendly cleaning services that save you time and leave your space sparkling.
            Trusted by <strong>500+ families</strong>.
          </p>

          <ul className={styles.trust}>
            <li><span>✅</span> Fully Insured & Bonded</li>
            <li><span>🔍</span> Background-Checked Staff</li>
            <li><span>🌿</span> Eco-Friendly Products</li>
            <li><span>💯</span> Satisfaction Guaranteed</li>
          </ul>

          <div className={styles.ctas}>
            <Link to="/book" className="btn btn-primary">Book an Appointment</Link>
            <button className="btn btn-outline" onClick={() => scrollToId("before-after")}>See Our Work ↓</button>
          </div>

          <div className={styles.socialProof}>
            <div className={styles.avatars}>
              <img src="https://i.pravatar.cc/40?img=32" alt="" width="36" height="36" />
              <img src="https://i.pravatar.cc/40?img=45" alt="" width="36" height="36" />
              <img src="https://i.pravatar.cc/40?img=68" alt="" width="36" height="36" />
              <img src="https://i.pravatar.cc/40?img=12" alt="" width="36" height="36" />
            </div>
            <div>
              <div className={styles.stars}>★★★★★</div>
              <div className={styles.reviewText}>500+ happy customers · 4.9/5</div>
            </div>
          </div>
        </div>

        <div className={styles.right} data-aos="fade-left" data-aos-delay="150">
          <div className={styles.imgWrap}>
            <img
              src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=900&auto=format&fit=crop&q=80"
              alt="Professional cleaner brightening a modern living room"
              width="900"
              height="1100"
              loading="eager"
              fetchPriority="high"
            />

            <div className={styles.floatCardTwo} data-aos="fade-up" data-aos-delay="700">
              <div className={styles.floatIcon}>🌿</div>
              <div>
                <div className={styles.floatTitle}>Eco-Friendly</div>
                <div className={styles.floatSub}>Safe for kids & pets</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
