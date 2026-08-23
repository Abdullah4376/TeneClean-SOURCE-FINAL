import { useEffect } from "react";
import BookingForm from "../components/BookingForm/BookingForm.jsx";
import styles from "./Book.module.css";

export default function Book() {
  useEffect(() => {
    document.title = "Book an Appointment — TeneClean";
    setMeta("description", "Book your professional cleaning in 60 seconds. Free, no-obligation quote.");
    setMeta("og:title", "Book an Appointment — TeneClean", true);
    setMeta("og:description", "Free quote · No obligation. Book your cleaning now.", true);
  }, []);

  return (
    <section className={styles.page}>
      <div className="container">
        <div className={styles.header}>
          <span className="eyebrow">Book Now</span>
          <h1>Book an Appointment</h1>
          <p className={styles.sub}>Free quote · No obligation. Tell us about your space and we'll reach out with a tailored plan.</p>
        </div>

        <div className={styles.grid}>
          <div className={styles.formCol}>
            <BookingForm />
          </div>
          <aside className={styles.sideCol}>
            <div className={styles.trustCard}>
              <h3>Why book with TeneClean?</h3>
              <ul>
                <li>✅ Fully Insured & Bonded</li>
                <li>🔍 Background-Checked Staff</li>
                <li>🌿 Eco-Friendly Products</li>
                <li>💯 Satisfaction Guaranteed</li>

              </ul>
            </div>
            <div className={styles.trustCard}>
              <h3>Need help?</h3>
              <p>Prefer to talk first? Reach out any time.</p>
              <p>📞 <a href="tel:+19012491366">(901) 249-1366</a></p>
              <p>✉️ <a href="mailto:qcbyabdullah@gmail.com">qcbyabdullah@gmail.com</a></p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

function setMeta(name, content, isProperty = false) {
  const key = isProperty ? "property" : "name";
  let tag = document.querySelector(`meta[${key}="${name}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(key, name);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}
