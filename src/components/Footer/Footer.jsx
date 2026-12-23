import { ArrowUpRight } from "lucide-react";
import { personalInfo } from "../../data/personalInfo";
import styles from "./Footer.module.css";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={`editorial-container ${styles.inner}`}>
        <div className={styles.left}>
          <p className={styles.name}>{personalInfo.name}</p>
          <p className={styles.meta}>
            {personalInfo.role} · {personalInfo.location}
          </p>
        </div>

        <div className={styles.links}>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            GitHub <ArrowUpRight size={14} />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            LinkedIn <ArrowUpRight size={14} />
          </a>
          {/* <a href={`mailto:${personalInfo.email}`} className={styles.link}>
            Email <ArrowUpRight size={14} />
          </a> */}
        </div>

        <p className={styles.copyright}>
          © {year} {personalInfo.name}. Crafted with intention.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
