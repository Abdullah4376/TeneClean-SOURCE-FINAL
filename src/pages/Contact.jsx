import { useEffect } from "react";
import ContactForm from "../components/ContactForm/ContactForm.jsx";
import styles from "./Contact.module.css";

export default function Contact() {
  useEffect(() => {
    document.title = "Contact Us — TeneClean";
    setMeta("description", "Get in touch with TeneClean. We'd love to hear from you.");
    setMeta("og:title", "Contact TeneClean", true);
    setMeta("og:description", "Questions, quotes, or feedback — reach out and we'll get back to you fast.", true);
  }, []);

  return (
    <section className={styles.page}>
      <div className="container">
        <div className={styles.header}>
          <span className="eyebrow">Contact</span>
          <h1>Let's Talk</h1>
          <p className={styles.sub}>Questions, quotes, or feedback — drop us a line and we'll get back to you shortly.</p>
        </div>

        <div className={styles.grid}>
          <div className={styles.infoCol}>
            <div className={styles.infoCard}>
              <div className={styles.icon}>📞</div>
              <div>
                <h3>Call us</h3>
                <a href="tel:+19012491366">(901) 249-1366</a>
              </div>
            </div>
            <div className={styles.infoCard}>
              <div className={styles.icon}>✉️</div>
              <div>
                <h3>Email</h3>
                <a href="mailto:qcbyabdullah@gmail.com">qcbyabdullah@gmail.com</a>
              </div>
            </div>
            <div className={styles.infoCard}>
              <div className={styles.icon}>💬</div>
              <div>
                <h3>WhatsApp</h3>
                <a href="https://wa.me/+19012491366" target="_blank" rel="noreferrer">Chat with us</a>
              </div>
            </div>
            <div className={styles.infoCard}>
              <div className={styles.icon}>🕐</div>
              <div>
                <h3>Hours</h3>
                <p>Mon–Sat · 8am – 7pm</p>
              </div>
            </div>
          </div>
          <div className={styles.formCol}>
            <ContactForm />
          </div>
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
