import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ExternalLink, Layers } from "lucide-react";
import { GitHubIcon } from "../../components/Icons/BrandIcons";
import { projectsData } from "../../data/projects";
import MagneticButton from "../../components/MagneticButton/MagneticButton";
import { gsap, ScrollTrigger, MOTION_EASE, prefersReducedMotion } from "../../utils/motion";
import styles from "./ProjectsShowcase.module.css";

const GearSwapComposition = ({ project }) => (
  <div className={styles.placeholderStage} aria-label="GearSwap visual composition preview">
    <div className={styles.placeholderTop}>
      <span className={styles.placeholderBadge}>
        {project.placeholderMeta?.badge || "Visual Composition Preview"}
      </span>
      <span className={styles.placeholderIndex}>06 // CONCEPT UI</span>
    </div>

    <div className={styles.placeholderWireframe}>
      <div className={styles.wireHeader}>
        <span className={styles.wireDot} />
        <span className={styles.wireDot} />
        <span className={styles.wireBar} />
      </div>
      <div className={styles.wireBody}>
        <div className={styles.wireTitleBlock}>
          <span className={styles.wireTitle}>GEARSWAP</span>
          <span className={styles.wireSub}>Vehicle Marketplace Architecture</span>
        </div>
        <div className={styles.wireGrid}>
          {(project.placeholderMeta?.modules || []).map((mod) => (
            <div key={mod} className={styles.wireModule}>
              <Layers size={14} aria-hidden="true" />
              <span>{mod}</span>
            </div>
          ))}
        </div>
      </div>
    </div>

    <p className={styles.placeholderNote}>
      Architectural CSS composition — product screenshots &amp; links can be added in{" "}
      <code>src/data/projects.js</code>.
    </p>
  </div>
);

const ProjectsShowcase = () => {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const cards = gsap.utils.toArray(".project-story-card");
    if (!cards.length) return;

    const triggers = cards.map((card, index) =>
      ScrollTrigger.create({
        trigger: card,
        start: "top center",
        end: "bottom center",
        onEnter: () => setActiveIndex(index),
        onEnterBack: () => setActiveIndex(index),
      })
    );

    if (!prefersReducedMotion()) {
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: MOTION_EASE,
            scrollTrigger: {
              trigger: card,
              start: "top 82%",
              once: true,
            },
          }
        );
      });
    }

    return () => {
      triggers.forEach((t) => t.kill());
    };
  }, []);

  const activeProject = projectsData[activeIndex] || projectsData[0];

  return (
    <section id="projects" ref={sectionRef} className={styles.projects}>
      <div className="editorial-container">
        <div className={styles.header}>
          <span className="section-eyebrow">03 — Selected Projects</span>
          <div className={styles.headerRow}>
            <h2 className={styles.heading}>
              Practical products built from architecture to interface.
            </h2>
            <p className={styles.headerNote}>
              Six full-stack and frontend applications demonstrating real-world
              data flows, API design, and responsive UI craft.
            </p>
          </div>
        </div>

        <div className={styles.storyLayout}>
          {/* Sticky Visual Preview Stage (Desktop) */}
          <div className={styles.stickyColumn}>
            <div
              className={styles.previewStage}
              data-cursor="pointer"
              data-cursor-label="VIEW"
            >
              <div className={styles.stageTopBar}>
                <span className={styles.stageNumber}>
                  PROJECT {activeProject.number}
                </span>
                <span className={styles.stageTitle}>{activeProject.title}</span>
              </div>

              <div className={styles.stageMediaWrap}>
                {activeProject.isPlaceholder || !activeProject.previewImage ? (
                  <GearSwapComposition project={activeProject} />
                ) : (
                  <Link
                    to={activeProject.slug}
                    className={styles.stageImageLink}
                    aria-label={`View ${activeProject.title} case study`}
                  >
                    <img
                      key={activeProject.id}
                      src={activeProject.previewImage}
                      alt={`${activeProject.title} application preview`}
                      className={styles.stageImage}
                    />
                    <span className={styles.viewOverlay} aria-hidden="true">
                      <span className={styles.viewBadge}>
                        View <ArrowUpRight size={15} />
                      </span>
                    </span>
                  </Link>
                )}
              </div>

              <div className={styles.stageFooter}>
                <div className={styles.stageProgress}>
                  {projectsData.map((p, idx) => (
                    <span
                      key={p.id}
                      className={`${styles.progressPip} ${
                        idx === activeIndex ? styles.progressPipActive : ""
                      }`}
                    />
                  ))}
                </div>
                <span className={styles.stageCount}>
                  {activeProject.number} / 0{projectsData.length}
                </span>
              </div>
            </div>
          </div>

          {/* Scrolling Project Narratives */}
          <div className={styles.listColumn}>
            {projectsData.map((project, index) => (
              <article
                key={project.id}
                className={`${styles.projectCard} project-story-card ${
                  index === activeIndex ? styles.cardActive : ""
                }`}
              >
                {/* Mobile / Tablet inline preview */}
                <div className={styles.mobilePreview}>
                  {project.isPlaceholder || !project.previewImage ? (
                    <GearSwapComposition project={project} />
                  ) : (
                    <Link to={project.slug} className={styles.mobileImgWrap}>
                      <img
                        src={project.previewImage}
                        alt={`${project.title} preview`}
                        loading="lazy"
                        className={styles.mobileImg}
                      />
                      <span className={styles.viewOverlay} aria-hidden="true">
                        <span className={styles.viewBadge}>
                          View <ArrowUpRight size={15} />
                        </span>
                      </span>
                    </Link>
                  )}
                </div>

                <div className={styles.cardTop}>
                  <span className={styles.projectNumber}>{project.number}</span>
                  <div className={styles.titleBlock}>
                    <h3 className={styles.projectTitle}>{project.title}</h3>
                    <p className={styles.projectSubtitle}>{project.subtitle}</p>
                  </div>
                </div>

                <p className={styles.description}>{project.description}</p>

                <div className={styles.contributionBox}>
                  <span className={styles.metaLabel}>My Contribution</span>
                  <p className={styles.contributionText}>
                    {project.contribution}
                  </p>
                </div>

                {project.features && project.features.length > 0 && (
                  <div className={styles.featuresWrap}>
                    <span className={styles.metaLabel}>Key Capabilities</span>
                    <ul className={styles.featureList}>
                      {project.features.map((feat) => (
                        <li key={feat} className={styles.featureItem}>
                          {feat}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className={styles.techRow}>
                  {project.tech.map((item) => (
                    <span key={item} className={styles.techTag}>
                      {item}
                    </span>
                  ))}
                </div>

                <div className={styles.actions}>
                  {project.liveUrl && (
                    <MagneticButton
                      href={project.liveUrl}
                      external
                      variant="primary"
                    >
                      Live Demo
                      <ExternalLink size={15} aria-hidden="true" />
                    </MagneticButton>
                  )}

                  {project.githubUrl && (
                    <MagneticButton
                      href={project.githubUrl}
                      external
                      variant="ghost"
                      ariaLabel={`${project.title} GitHub repository`}
                    >
                      <GitHubIcon size={16} />
                      GitHub
                    </MagneticButton>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsShowcase;
