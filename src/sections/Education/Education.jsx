import { useEffect, useRef } from "react";
import { GraduationCap } from "lucide-react";
import { educationData } from "../../data/experience";
import { gsap, MOTION_EASE, prefersReducedMotion } from "../../utils/motion";
import styles from "./Education.module.css";

const EducationSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".edu-reveal",
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: MOTION_EASE,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="education" ref={sectionRef} className={styles.education}>
      <div className="editorial-container">
        <div className={styles.header}>
          <span className="section-eyebrow edu-reveal">
            05 — Education &amp; Learning
          </span>
          <h2 className={`${styles.heading} edu-reveal`}>
            Academic foundation &amp; continuous growth.
          </h2>
        </div>

        <div className={styles.grid}>
          {/* Education Block */}
          <div className={`${styles.panel} edu-reveal`}>
            <div className={styles.panelHeader}>
              <GraduationCap size={20} className={styles.icon} aria-hidden="true" />
              <span className={styles.panelLabel}>Education</span>
            </div>

            {educationData.map((edu) => (
              <div key={edu.id} className={styles.eduBody}>
                <h3 className={styles.degree}>{edu.degree}</h3>
                <p className={styles.institution}>{edu.institution}</p>
                <span className={styles.yearBadge}>{edu.graduationYear}</span>
                <p className={styles.details}>{edu.academicDetails}</p>

                {edu.relevantCoursework && edu.relevantCoursework.length > 0 && (
                  <div className={styles.coursework}>
                    <span className={styles.subLabel}>Relevant Coursework</span>
                    <div className={styles.courseList}>
                      {edu.relevantCoursework.map((course) => (
                        <span key={course} className={styles.courseTag}>
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
