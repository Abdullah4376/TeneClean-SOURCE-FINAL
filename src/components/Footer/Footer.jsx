import { Link } from "react-router-dom";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div>
          <div className={styles.logo}>
            <span className={styles.logoTene}>Tene</span><span className={styles.logoClean}>Clean</span> ✨
          </div>
          <p className={styles.tag}>Making Spaces Shine, Every Time.</p>
          <div className={styles.socials}>
            <a href="#" aria-label="Facebook">📘</a>
            <a href="#" aria-label="Instagram">📷</a>
            <a href="https://wa.me/+19012491366" aria-label="WhatsApp">💬</a>
          </div>
        </div>

        <div>
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/book">Book Now</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><a href="/#services">Services</a></li>
            <li><a href="/#faq">FAQ</a></li>
          </ul>
        </div>

        <div>
          <h4>Services</h4>
          <ul>
            <li>House Cleaning</li>
            <li>Deep Cleaning</li>
            <li>Move-In / Move-Out</li>
            <li>Office & Commercial</li>
            <li>Post-Construction</li>
          </ul>
        </div>

        <div>
          <h4>Contact</h4>
          <ul>
            <li>📞 <a href="tel:+19012491366">(901) 249-1366</a></li>
            <li>✉️ <a href="mailto:qcbyabdullah@gmail.com">qcbyabdullah@gmail.com</a></li>
            <li>📍 Serving your area</li>
          </ul>
        </div>
      </div>
      <div className={styles.bottom}>
        <div className="container">© {new Date().getFullYear()} TeneClean. All Rights Reserved.</div>
      </div>
    </footer>
  );
}
