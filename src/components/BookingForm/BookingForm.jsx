import { useState, useRef, useMemo } from "react";
import emailjs from "@emailjs/browser";
import styles from "./BookingForm.module.css";
import {
  EMAILJS_SERVICE,
  EMAILJS_BOOKING_TEMPLATE,
  EMAILJS_KEY,
} from "../../config/emailConfig.js";

const SERVICES = [
  "House Cleaning",
  "Deep Cleaning",
  "Move-In / Move-Out Cleaning",
  "Office & Commercial Cleaning",
  "Post-Construction Cleaning",
  "Carpet Cleaning",
  "Other",
];
const SIZES = ["Studio/Apartment", "Small House", "Medium House", "Large House", "Office Space"];
const TIMES = ["Morning (8am–12pm)", "Afternoon (12pm–4pm)", "Evening (4pm–7pm)"];

const initial = {
  name: "",
  phone: "",
  email: "",
  serviceType: "",
  propertySize: "",
  preferredDate: "",
  preferredTime: "",
  specialInstructions: "",
};

export default function BookingForm() {
  const [formData, setFormData] = useState(initial);
  const [loading, setLoading] = useState(false);
  const [banner, setBanner] = useState(null); // { type: 'success'|'error', text }
  const formRef = useRef(null);

  const minDate = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split("T")[0];
  }, []);

  const onChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setBanner(null);

    // Date validation
    if (formData.preferredDate && formData.preferredDate < minDate) {
      setBanner({ type: "error", text: "Please choose a future date (tomorrow or later)." });
      return;
    }

    setLoading(true);
    try {
      const payload = {
        customer_name:        formData.name,
        customer_phone:       formData.phone,
        customer_email:       formData.email,
        service_type:         formData.serviceType,
        property_size:        formData.propertySize,
        preferred_date:       formData.preferredDate,
        preferred_time:       formData.preferredTime,
        special_instructions: formData.specialInstructions || "None provided",
        submission_time:      new Date().toLocaleString(),
      };

      await emailjs.send(EMAILJS_SERVICE, EMAILJS_BOOKING_TEMPLATE, payload, { publicKey: EMAILJS_KEY });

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
      <div className={styles.head}>
        <h2 className={styles.title}>📋 Book an Appointment</h2>
        <p className={styles.sub}>Free quote · No obligation</p>
      </div>

      {banner && (
        <div className={`${styles.banner} ${banner.type === "success" ? styles.success : styles.error}`}>
          {banner.text}
        </div>
      )}

      <form ref={formRef} onSubmit={onSubmit} className={styles.form} noValidate>
        <div className={styles.row}>
          <Field label="Full Name" required>
            <input type="text" name="name" value={formData.name} onChange={onChange} required placeholder="Jane Doe" />
          </Field>
          <Field label="Phone Number" required>
            <input type="tel" name="phone" value={formData.phone} onChange={onChange} required placeholder="(901) XXX-XXXX" />
          </Field>
        </div>

        <Field label="Email Address" required>
          <input type="email" name="email" value={formData.email} onChange={onChange} required placeholder="you@example.com" />
        </Field>

        <div className={styles.row}>
          <Field label="Service Type" required>
            <select name="serviceType" value={formData.serviceType} onChange={onChange} required>
              <option value="">Select a service…</option>
              {SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </Field>
          <Field label="Property Size">
            <select name="propertySize" value={formData.propertySize} onChange={onChange}>
              <option value="">Select size…</option>
              {SIZES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </Field>
        </div>

        <div className={styles.row}>
          <Field label="Preferred Date" required>
            <input
              type="date"
              name="preferredDate"
              value={formData.preferredDate}
              onChange={onChange}
              min={minDate}
              required
            />
          </Field>
          <Field label="Preferred Time">
            <select name="preferredTime" value={formData.preferredTime} onChange={onChange}>
              <option value="">Select time…</option>
              {TIMES.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </Field>
        </div>

        <Field label="Special Instructions">
          <textarea
            name="specialInstructions"
            value={formData.specialInstructions}
            onChange={onChange}
            rows={3}
            placeholder="Pets, focus areas, access details…"
          />
        </Field>

        <button type="submit" className={styles.submit} disabled={loading}>
          {loading ? (
            <><span className={styles.spinner} /> Sending…</>
          ) : (
            <>Request My Free Quote →</>
          )}
        </button>

        <p className={styles.privacy}>🔒 Your information is safe with us. No spam, ever.</p>
      </form>
    </div>
  );
}

function Field({ label, required, children }) {
  return (
    <label className={styles.field}>
      <span className={styles.label}>{label}{required && <span className={styles.req}>*</span>}</span>
      {children}
    </label>
  );
}
