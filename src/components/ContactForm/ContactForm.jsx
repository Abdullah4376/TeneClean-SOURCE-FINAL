import { useState } from "react";
import emailjs from "@emailjs/browser";
import styles from "./ContactForm.module.css";
import {
  EMAILJS_SERVICE,
  EMAILJS_CONTACT_TEMPLATE,
  EMAILJS_KEY,
} from "../../config/emailConfig.js";

const initial = { name: "", email: "", phone: "", subject: "", message: "" };

export default function ContactForm() {
  const [formData, setFormData] = useState(initial);
  const [loading, setLoading] = useState(false);
  const [banner, setBanner] = useState(null);

  const onChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setBanner(null);
    setLoading(true);
    try {
      const payload = {
        contact_name:    formData.name,
        contact_email:   formData.email,
        contact_phone:   formData.phone || "Not provided",
        contact_subject: formData.subject,
        contact_message: formData.message,
        submission_time: new Date().toLocaleString(),
      };

      await emailjs.send(EMAILJS_SERVICE, EMAILJS_CONTACT_TEMPLATE, payload, { publicKey: EMAILJS_KEY });

      setBanner({ type: "success", text: "Thank you! We'll be in touch soon. 🎉" });
      setFormData(initial);
    } catch (err) {
      console.error(err);
      setBanner({ type: "error", text: "Something went wrong. Please try again or call us directly." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.card}>
      <h2 className={styles.title}>Send us a message</h2>
      <p className={styles.sub}>We'll get back to you as soon as possible.</p>

      {banner && (
        <div className={`${styles.banner} ${banner.type === "success" ? styles.success : styles.error}`}>
          {banner.text}
        </div>
      )}

      <form onSubmit={onSubmit} className={styles.form} noValidate>
        <div className={styles.row}>
          <label className={styles.field}>
            <span className={styles.label}>Your Name <span className={styles.req}>*</span></span>
            <input type="text" name="name" value={formData.name} onChange={onChange} required placeholder="Jane Doe" />
          </label>
          <label className={styles.field}>
            <span className={styles.label}>Email <span className={styles.req}>*</span></span>
            <input type="email" name="email" value={formData.email} onChange={onChange} required placeholder="you@example.com" />
          </label>
        </div>

        <div className={styles.row}>
          <label className={styles.field}>
            <span className={styles.label}>Phone (optional)</span>
            <input type="tel" name="phone" value={formData.phone} onChange={onChange} placeholder="(901) XXX-XXXX" />
          </label>
          <label className={styles.field}>
            <span className={styles.label}>Subject <span className={styles.req}>*</span></span>
            <input type="text" name="subject" value={formData.subject} onChange={onChange} required placeholder="Quote inquiry" />
          </label>
        </div>

        <label className={styles.field}>
          <span className={styles.label}>Message <span className={styles.req}>*</span></span>
          <textarea name="message" value={formData.message} onChange={onChange} required rows={5} placeholder="How can we help?" />
        </label>

        <button type="submit" className={styles.submit} disabled={loading}>
          {loading ? (
            <><span className={styles.spinner} /> Sending…</>
          ) : (
            <>Send Message →</>
          )}
        </button>
      </form>
    </div>
  );
}
