import { useRef } from "react";
import { Link } from "react-router-dom";
import styles from "./MagneticButton.module.css";
import { prefersReducedMotion } from "../../utils/motion";

const MagneticButton = ({
  children,
  href,
  to,
  onClick,
  variant = "primary",
  className = "",
  external = false,
  download = false,
  type = "button",
  disabled = false,
  ariaLabel,
  ...rest
}) => {
  const ref = useRef(null);

  const handleMouseMove = (e) => {
    if (prefersReducedMotion() || disabled) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.24;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.24;
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const handleMouseLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "translate3d(0, 0, 0)";
  };

  const combinedClass = `${styles.btn} ${styles[variant] || ""} ${className}`;

  if (to) {
    return (
      <Link
        ref={ref}
        to={to}
        className={combinedClass}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        aria-label={ariaLabel}
        {...rest}
      >
        <span className={styles.inner}>{children}</span>
      </Link>
    );
  }

  if (href) {
    return (
      <a
        ref={ref}
        href={href}
        className={combinedClass}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        download={download || undefined}
        aria-label={ariaLabel}
        {...rest}
      >
        <span className={styles.inner}>{children}</span>
      </a>
    );
  }

  return (
    <button
      ref={ref}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={combinedClass}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label={ariaLabel}
      {...rest}
    >
      <span className={styles.inner}>{children}</span>
    </button>
  );
};

export default MagneticButton;
