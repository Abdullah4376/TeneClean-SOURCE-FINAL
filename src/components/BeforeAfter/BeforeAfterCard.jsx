import { useRef, useState, useEffect, useCallback } from "react";
import styles from "./BeforeAfterCard.module.css";

export default function BeforeAfterCard({ before, after, label }) {
  const [pct, setPct] = useState(50);
  const [dragging, setDragging] = useState(false);
  const wrapRef = useRef(null);

  const updateFromEvent = useCallback((clientX) => {
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = clientX - rect.left;
    const p = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setPct(p);
  }, []);

  useEffect(() => {
    if (!dragging) return;
    const onMove = (e) => {
      const cx = e.touches ? e.touches[0].clientX : e.clientX;
      updateFromEvent(cx);
    };
    const onUp = () => setDragging(false);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("touchmove", onMove, { passive: true });
    window.addEventListener("touchend", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("touchmove", onMove);
      window.removeEventListener("touchend", onUp);
    };
  }, [dragging, updateFromEvent]);

  const onKeyDown = (e) => {
    if (e.key === "ArrowLeft") setPct((p) => Math.max(0, p - 4));
    if (e.key === "ArrowRight") setPct((p) => Math.min(100, p + 4));
  };

  const start = (e) => {
    setDragging(true);
    const cx = e.touches ? e.touches[0].clientX : e.clientX;
    updateFromEvent(cx);
  };

  return (
    <figure className={styles.card}>
      <div
        ref={wrapRef}
        className={styles.imgWrap}
        onPointerDown={start}
        onTouchStart={start}
      >
        <img src={before} alt={`Before — ${label}`} className={styles.img} loading="lazy" draggable={false} />
        <div className={styles.after} style={{ clipPath: `inset(0 0 0 ${pct}%)` }}>
          <img src={after} alt={`After — ${label}`} className={styles.img} loading="lazy" draggable={false} />
        </div>

        <span className={`${styles.badge} ${styles.badgeBefore}`}>Before</span>
        <span className={`${styles.badge} ${styles.badgeAfter}`}>After</span>

        <button
          className={styles.handle}
          style={{ left: `${pct}%` }}
          aria-label={`Slider at ${Math.round(pct)}%`}
          role="slider"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pct)}
          onKeyDown={onKeyDown}
          onPointerDown={(e) => { e.stopPropagation(); setDragging(true); }}
          type="button"
        >
          <span className={styles.handleIcon}>‹ ›</span>
        </button>
      </div>
      <figcaption className={styles.caption}>{label}</figcaption>
    </figure>
  );
}
