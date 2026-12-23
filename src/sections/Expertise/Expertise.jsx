import { useEffect, useRef, useState } from "react";
import {
  Cloud,
  Code2,
  Database,
  Server,
  Terminal,
} from "lucide-react";
import { skillCategories } from "../../data/skills";
import { gsap, MOTION_EASE, prefersReducedMotion } from "../../utils/motion";
import styles from "./Expertise.module.css";

const CATEGORY_ICONS = {
  frontend: Code2,
  backend: Server,
  databases: Database,
  tools: Terminal,
  cloud: Cloud,
};

const Expertise = () => {
  const sectionRef = useRef(null);
  const [activeId, setActiveId] = useState("all");

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".expertise-row",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.09,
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

  const visibleCategories =
    activeId === "all"
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeId);

  return (
    <section id="expertise" ref={sectionRef} className={styles.expertise}>
      <div className="editorial-container">
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <span className="section-eyebrow">02 — Technical Expertise</span>
            <h2 className={styles.heading}>
              A focused stack for modern full-stack products.
            </h2>
          </div>

          <div
            className={styles.filterBar}
            role="tablist"
            aria-label="Filter technical expertise by category"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeId === "all"}
              className={`${styles.filterBtn} ${
                activeId === "all" ? styles.filterActive : ""
              }`}
              onClick={() => setActiveId("all")}
            >
              All Stacks
            </button>
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeId === cat.id}
                className={`${styles.filterBtn} ${
                  activeId === cat.id ? styles.filterActive : ""
                }`}
                onClick={() => setActiveId(cat.id)}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.categoryList}>
          {visibleCategories.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;
            return (
              <div key={category.id} className={`${styles.categoryRow} expertise-row`}>
                <div className={styles.categoryMeta}>
                  <span className={styles.categoryIndex}>{category.index}</span>
                  <div className={styles.categoryTitleWrap}>
                    <div className={styles.categoryTitleRow}>
                      <Icon size={18} className={styles.catIcon} aria-hidden="true" />
                      <h3 className={styles.categoryTitle}>{category.title}</h3>
                    </div>
                    <p className={styles.categorySummary}>{category.summary}</p>
                  </div>
                </div>

                <div className={styles.skillCluster}>
                  {category.items.map((item) => (
                    <div key={item.name} className={styles.skillPill}>
                      <span className={styles.skillName}>{item.name}</span>
                      <span className={styles.skillTag}>{item.tag}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Expertise;
