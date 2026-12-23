import { ArrowLeft } from "lucide-react";
import MagneticButton from "../../components/MagneticButton/MagneticButton";
import styles from "./NotFound.module.css";

const NotFound = () => {
  return (
    <main id="main-content" className={styles.page}>
      <div className={`editorial-container ${styles.inner}`}>
        <span className={styles.code}>404</span>
        <h1 className={styles.title}>Page not found.</h1>
        <p className={styles.text}>
          The route you requested doesn&apos;t exist or has been moved.
        </p>
        <MagneticButton to="/" variant="primary">
          <ArrowLeft size={16} aria-hidden="true" />
          Return Home
        </MagneticButton>
      </div>
    </main>
  );
};

export default NotFound;
