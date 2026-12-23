import { useEffect, useRef } from "react";
import { ArrowDownRight, ArrowRight, Download, MapPin } from "lucide-react";
import { personalInfo } from "../../data/personalInfo";
import MagneticButton from "../../components/MagneticButton/MagneticButton";
import SplitText from "../../components/SplitText/SplitText";
import { gsap, MOTION_EASE, prefersReducedMotion } from "../../utils/motion";
import styles from "./Hero.module.css";

const STACK_NODES = [
  { label: "React.js / Next.js", layer: "UI Layer" },
  { label: "Node.js / Express", layer: "API Engine" },
  { label: "MongoDB / Redis", layer: "Data Store" },
  { label: "AWS / Docker", layer: "Cloud & Ops" },
];

const Hero = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: MOTION_EASE } });

      tl.fromTo(
        ".hero-meta",
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.95, stagger: 0.1 }
      )
        .fromTo(
          ".split-word",
          { yPercent: 120, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 1.15, stagger: 0.055 },
          "-=0.65"
        )
        .fromTo(
          ".hero-fade",
          { y: 36, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.05, stagger: 0.12 },
          "-=0.7"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" ref={sectionRef} className={styles.hero}>
      {/* Subtle architectural grid depth */}
      <div className={styles.gridBackdrop} aria-hidden="true" />
      <div className={styles.radialGlow} aria-hidden="true" />

      <div className={`editorial-container ${styles.container}`}>
        {/* Top Metadata Strip */}
        <div className={styles.topStrip}>
          <div className={`${styles.identityTag} hero-meta`}>
            <span className={styles.accentLine} aria-hidden="true" />
            <span>{personalInfo.name.toUpperCase()}</span>
            <span className={styles.sep}>/</span>
            <span className={styles.roleText}>
              {personalInfo.role.toUpperCase()}
            </span>
          </div>

          <div className={`${styles.locationTag} hero-meta`}>
            <MapPin size={14} aria-hidden="true" />
            <span>{personalInfo.location}</span>
          </div>
        </div>

        {/* Asymmetric Main Composition */}
        <div className={styles.mainGrid}>
          <div className={styles.leftCol}>
            <h1 className={styles.headline}>
              <SplitText text={personalInfo.headline} />
            </h1>

            <p className={`${styles.intro} hero-fade`}>{personalInfo.intro}</p>

            <div className={`${styles.ctaGroup} hero-fade`}>
              <MagneticButton
                variant="primary"
                onClick={() => scrollToSection("projects")}
              >
                Explore My Work
                <ArrowRight size={17} aria-hidden="true" />
              </MagneticButton>

              <MagneticButton
                variant="secondary"
                onClick={() => scrollToSection("contact")}
              >
                Let&apos;s Connect
                <ArrowDownRight size={17} aria-hidden="true" />
              </MagneticButton>

              {personalInfo.resumeUrl && (
                <MagneticButton
                  variant="ghost"
                  href={personalInfo.resumeUrl}
                  download
                >
                  Download Resume
                  <Download size={16} aria-hidden="true" />
                </MagneticButton>
              )}
            </div>
          </div>

          {/* Target slot for the traveling 3D Lanyard Card */}
          <div className={styles.rightCol}>
            <div id="hero-card-slot" className={styles.heroLanyardWrap} aria-hidden="true" />
          </div>
        </div>

        {/* Bottom Scroll Indicator */}
        <div className={`${styles.bottomBar} hero-fade`}>
          <button
            type="button"
            onClick={() => scrollToSection("about")}
            className={styles.scrollCue}
            aria-label="Scroll down to About section"
          >
            <span className={styles.scrollLine} aria-hidden="true" />
            <span>Scroll to explore</span>
          </button>

          <div className={styles.quickMetrics}>
            <span>06 Selected Projects</span>
            <span className={styles.sep}>·</span>
            <span>MERN &amp; Cloud Architecture</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
