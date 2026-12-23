import { useEffect, useRef } from "react";
import { personalInfo } from "../../data/personalInfo";
import { assets } from "../../assets/assest";
import { gsap, MOTION_EASE, prefersReducedMotion } from "../../utils/motion";
import styles from "./About.module.css";

const About = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-reveal",
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.12,
          ease: MOTION_EASE,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className={styles.about}>
      <div className={`editorial-container ${styles.grid}`}>
        {/* Sticky Left Column */}
        <div className={styles.leftCol}>
          <span className="section-eyebrow about-reveal">01 — About Me</span>
          <h2 className={`${styles.heading} about-reveal`}>
            Thoughtful design meets reliable engineering.
          </h2>

          <div className={`${styles.portraitFrame} about-reveal`}>
            <div id="about-card-slot" className={styles.portraitSlot}>
              <img
                src={assets.profileImg}
                alt="Yogesh Singh — Full Stack Developer"
                loading="lazy"
                className={styles.portrait}
              />
            </div>
            <div className={styles.portraitCaption}>
              <span>{personalInfo.name}</span>
              <span>{personalInfo.location}</span>
            </div>
          </div>
        </div>

        {/* Right Editorial Narrative Column */}
        <div className={styles.rightCol}>
          <div className={styles.paragraphs}>
            {personalInfo.about.paragraphs.map((text, index) => (
              <p
                key={index}
                className={`${styles.paragraph} ${
                  index === 0 ? styles.leadParagraph : ""
                } about-reveal`}
              >
                {text}
              </p>
            ))}
          </div>

          <div className={`${styles.pillarsBlock} about-reveal`}>
            <h3 className={styles.pillarsTitle}>Core Focus Areas</h3>
            <ul className={styles.pillarsList}>
              {personalInfo.about.pillars.map((pillar, i) => (
                <li key={pillar} className={styles.pillarItem}>
                  <span className={styles.pillarNum}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.pillarName}>{pillar}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
