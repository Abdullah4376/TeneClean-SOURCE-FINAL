import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import styles from "./FAQ.module.css";

const FAQS = [
  { q: "Do I need to be home during the cleaning?", a: "Not at all — most of our clients aren't home. Just let us know how you'd like us to access your space (keyless code, spare key, doorman), and we'll take it from there. Everything stays exactly as you left it, only cleaner." },
  { q: "What cleaning products do you use?", a: "We use professional-grade, eco-friendly products by default — safe for children, pets, and sensitive skin. If you have preferred products you'd like us to use instead, we're happy to accommodate." },
  { q: "Are your cleaners insured and background-checked?", a: "Yes — every single one. We're fully insured and bonded, and every team member passes a background check and hands-on training before their first solo clean." },
  { q: "How long does a typical cleaning take?", a: "It depends on your space and service type. A regular clean of a 2-bedroom apartment usually takes 2–3 hours; a deep clean of a larger home can run 4–6 hours. We'll give you a clear estimate with your quote." },
  { q: "Do you bring your own supplies and equipment?", a: "Absolutely. Our team arrives fully equipped with all the products, tools, and equipment needed to leave your space spotless — nothing required from you." },
  { q: "How do I reschedule or cancel a booking?", a: "Life happens — we get it. Just give us at least 24 hours' notice and we'll reschedule or cancel free of charge. Same-day changes may carry a small fee to cover our team's time." },
  { q: "What if I'm not satisfied with the results?", a: "That's what our Free Re-Clean Guarantee is for. Let us know within 24 hours and we'll come back and make it right — no charge, no questions." },
  { q: "Do you offer recurring cleaning discounts?", a: "Yes! We offer 10% off bi-weekly and 15% off weekly recurring cleans. Recurring clients also get priority scheduling and their preferred cleaning team when possible." },
];

export default function FAQ() {
  const [open, setOpen] = useState(-1);

  return (
    <section className={`section ${styles.wrap}`} id="faq">
      <div className="container">
        <div data-aos="fade-up">
          <span className="eyebrow" style={{ display: "block", textAlign: "center" }}>FAQ</span>
          <h2 className="section-title">Got Questions? We've Got Answers.</h2>
          <p className="section-subtitle">Everything you need to know before your first clean.</p>
        </div>

        <div className={styles.list} data-aos="fade-up">
          {FAQS.map((f, i) => (
            <Item
              key={i}
              q={f.q}
              a={f.a}
              isOpen={open === i}
              onToggle={() => setOpen(open === i ? -1 : i)}
              idx={i}
            />
          ))}
        </div>

        <div className={styles.ctas} data-aos="fade-up">
          <Link to="/book" className="btn btn-primary">Book Now</Link>
          <Link to="/contact" className="btn btn-outline">Contact Us</Link>
        </div>
      </div>
    </section>
  );
}

function Item({ q, a, isOpen, onToggle, idx }) {
  const panelRef = useRef(null);
  const [maxH, setMaxH] = useState(0);
  const panelId = `faq-panel-${idx}`;
  const buttonId = `faq-btn-${idx}`;

  useEffect(() => {
    if (isOpen && panelRef.current) {
      setMaxH(panelRef.current.scrollHeight);
    } else {
      setMaxH(0);
    }
  }, [isOpen, a]);

  return (
    <div className={`${styles.item} ${isOpen ? styles.itemOpen : ""}`}>
      <button
        id={buttonId}
        className={styles.q}
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={panelId}
        type="button"
      >
        <span>{q}</span>
        <span className={styles.chevron} aria-hidden="true">+</span>
      </button>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className={styles.panel}
        ref={panelRef}
        style={{ maxHeight: maxH ? `${maxH}px` : "0" }}
      >
        <div className={styles.a}>{a}</div>
      </div>
    </div>
  );
}
