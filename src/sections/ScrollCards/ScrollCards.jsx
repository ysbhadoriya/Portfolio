import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowUpRight, ExternalLink, Layers } from "lucide-react";
import { projectsData } from "../../data/projects";
import { GitHubIcon } from "../../components/Icons/BrandIcons";
import MagneticButton from "../../components/MagneticButton/MagneticButton";
import { gsap, MOTION_EASE, prefersReducedMotion } from "../../utils/motion";
import styles from "./ScrollCards.module.css";

const SPLASH_PALETTES = [
  ["#C8F135", "#22C55E"], // 01 FitZone
  ["#38BDF8", "#6366F1"], // 02 Doctor Appointment
  ["#F59E0B", "#EF4444"], // 03 Forever Mart
  ["#10B981", "#C8F135"], // 04 Spotify Clone
  ["#818CF8", "#C084FC"], // 05 GitHub Finder
  ["#C8F135", "#14B8A6"], // 06 GearSwap
];

const cardVariants = {
  offscreen: {
    y: 240,
    rotate: 0,
    opacity: 0.4,
  },
  onscreen: {
    y: 24,
    rotate: -3.5,
    opacity: 1,
    transition: {
      type: "spring",
      bounce: 0.36,
      duration: 0.85,
      delay: 0.1,
    },
  },
};

function GearSwapComposition({ project }) {
  return (
    <div
      className={styles.placeholderStage}
      aria-label="GearSwap visual composition preview"
    >
      <div className={styles.placeholderTop}>
        <span className={styles.placeholderBadge}>
          {project.placeholderMeta?.badge || "Visual Composition Preview"}
        </span>
        <span className={styles.placeholderIndex}>06 // CONCEPT UI</span>
      </div>

      <div className={styles.wireGrid}>
        {(project.placeholderMeta?.modules || []).map((mod) => (
          <div key={mod} className={styles.wireModule}>
            <Layers size={14} aria-hidden="true" />
            <span>{mod}</span>
          </div>
        ))}
      </div>

      <p className={styles.placeholderNote}>
        Architectural CSS composition — screenshots &amp; links editable in{" "}
        <code>src/data/projects.js</code>.
      </p>
    </div>
  );
}

function ProjectSpringCard({ project, index }) {
  const [colorA, colorB] = SPLASH_PALETTES[index % SPLASH_PALETTES.length];
  const gradId = `project-splash-${project.id}`;
  const reduced = prefersReducedMotion();

  return (
    <motion.div
      className={styles.cardContainer}
      initial={reduced ? "onscreen" : "offscreen"}
      whileInView="onscreen"
      viewport={{ amount: 0.18 }}
    >
      {/* Responsive tilted SVG splash */}
      <svg
        className={styles.splash}
        viewBox="0 0 500 450"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={colorA} stopOpacity="0.85" />
            <stop offset="100%" stopColor={colorB} stopOpacity="0.85" />
          </linearGradient>
        </defs>
        <path
          d="M 0 303.5 C 0 292.454 8.995 285.101 20 283.5 L 460 219.5 C 470.085 218.033 480 228.454 480 239.5 L 500 430 C 500 441.046 491.046 450 480 450 L 20 450 C 8.954 450 0 441.046 0 430 Z"
          fill={`url(#${gradId})`}
        />
      </svg>

      <motion.article
        className={styles.card}
        variants={cardVariants}
        whileHover={reduced ? undefined : { rotate: 0, y: 12 }}
      >
        {/* Preview Image or CSS Composition */}
        <div className={styles.mediaWrap}>
          {project.isPlaceholder || !project.previewImage ? (
            <Link
              to={project.slug}
              className={styles.imageLink}
              aria-label={`View ${project.title} details`}
            >
              <GearSwapComposition project={project} />
              <span className={styles.viewOverlay} aria-hidden="true">
                <span className={styles.viewBadge}>
                  View <ArrowUpRight size={15} />
                </span>
              </span>
            </Link>
          ) : (
            <Link
              to={project.slug}
              className={styles.imageLink}
              aria-label={`View ${project.title} case study`}
            >
              <img
                src={project.previewImage}
                alt={`${project.title} application preview`}
                loading="lazy"
                className={styles.previewImg}
              />
              <span className={styles.viewOverlay} aria-hidden="true">
                <span className={styles.viewBadge}>
                  View <ArrowUpRight size={15} />
                </span>
              </span>
            </Link>
          )}
        </div>

        {/* Project Details */}
        <div className={styles.cardBody}>
          <div className={styles.cardHeader}>
            <span className={styles.projectNumber}>{project.number}</span>
            <div className={styles.titleBlock}>
              <h3 className={styles.projectTitle}>{project.title}</h3>
              <p className={styles.projectSubtitle}>{project.subtitle}</p>
            </div>
          </div>

          <p className={styles.description}>{project.description}</p>

          <div className={styles.contributionBox}>
            <span className={styles.metaLabel}>My Contribution</span>
            <p className={styles.contributionText}>{project.contribution}</p>
          </div>

          <div className={styles.techRow}>
            {project.tech.map((item) => (
              <span key={item} className={styles.techTag}>
                {item}
              </span>
            ))}
          </div>

          <div className={styles.actions}>
            {project.liveUrl && (
              <MagneticButton href={project.liveUrl} external variant="primary">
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
        </div>
      </motion.article>
    </motion.div>
  );
}

const ScrollCards = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".scrollcards-reveal",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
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
    <section id="projects" ref={sectionRef} className={styles.section}>
      <div className="editorial-container">
        <div className={styles.header}>
          <span className="section-eyebrow scrollcards-reveal">
            03 — Selected Projects
          </span>
          <div className={styles.headerRow}>
            <h2 className={`${styles.heading} scrollcards-reveal`}>
              Practical products built from architecture to interface.
            </h2>
            <p className={`${styles.headerNote} scrollcards-reveal`}>
              Six full-stack and frontend applications presented through
              spring-driven scroll choreography. Hover any preview to inspect
              details.
            </p>
          </div>
        </div>

        <div className={styles.stackContainer}>
          {projectsData.map((project, i) => (
            <ProjectSpringCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ScrollCards;
