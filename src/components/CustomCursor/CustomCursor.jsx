import React, { useEffect, useRef, useState } from "react";
import styles from "./CustomCursor.module.css";
import { prefersReducedMotion } from "../../utils/motion";

const CustomCursor = () => {
  const cursorRef = useRef(null);
  const [label, setLabel] = useState("");
  const [variant, setVariant] = useState("default");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch || prefersReducedMotion()) return;

    const cursor = cursorRef.current;
    if (!cursor) return;

    let mouseX = -100;
    let mouseY = -100;
    let currentX = -100;
    let currentY = -100;
    let rafId = null;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) setVisible(true);

      const target = e.target.closest("[data-cursor]");
      if (target) {
        setVariant(target.getAttribute("data-cursor") || "pointer");
        setLabel(target.getAttribute("data-cursor-label") || "");
      } else if (e.target.closest("a, button, [role='button']")) {
        setVariant("pointer");
        setLabel("");
      } else {
        setVariant("default");
        setLabel("");
      }
    };

    const onMouseLeave = () => setVisible(false);

    const render = () => {
      currentX += (mouseX - currentX) * 0.18;
      currentY += (mouseY - currentY) * 0.18;
      cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      rafId = requestAnimationFrame(render);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    rafId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [visible]);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`${styles.cursor} ${styles[variant] || ""} ${
        visible ? styles.visible : ""
      } ${label ? styles.hasLabel : ""}`}
    >
      {label && <span className={styles.label}>{label}</span>}
    </div>
  );
};

export default CustomCursor;
