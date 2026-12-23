import { useEffect, useRef } from "react";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { experienceData } from "../../data/experience";
import { gsap, MOTION_EASE, prefersReducedMotion } from "../../utils/motion";
import styles from "./Experience.module.css";

const ExperienceSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".exp-reveal",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: MOTION_EASE,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={sectionRef} className={styles.experience}>
      <div className="editorial-container">
        <div className={styles.header}>
          <span className="section-eyebrow exp-reveal">04 — Experience</span>
          <h2 className={`${styles.heading} exp-reveal`}>
            Practical industry experience.
          </h2>
        </div>

        <div className={styles.timeline}>
          {experienceData.map((item) => (
            <article key={item.id} className={`${styles.entry} exp-reveal`}>
              <div className={styles.entryLeft}>
                <span className={styles.roleTag}>
                  <Briefcase size={14} aria-hidden="true" />
                  {item.employmentType}
                </span>
                <h3 className={styles.role}>{item.role}</h3>
                <p className={styles.company}>{item.company}</p>

                <div className={styles.metaList}>
                  <span className={styles.metaItem}>
                    <Calendar size={14} aria-hidden="true" />
                    {item.startDate} — {item.endDate}
                  </span>
                  <span className={styles.metaItem}>
                    <MapPin size={14} aria-hidden="true" />
                    {item.location}
                  </span>
                </div>
              </div>

              <div className={styles.entryRight}>
                <span className={styles.respLabel}>Key Responsibilities</span>
                <ul className={styles.respList}>
                  {item.responsibilities.map((resp, idx) => (
                    <li key={idx} className={styles.respItem}>
                      <span className={styles.bullet} aria-hidden="true" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
