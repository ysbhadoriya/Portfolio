import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ExternalLink, Layers } from "lucide-react";
import { GitHubIcon } from "../../components/Icons/BrandIcons";
import { projectsData } from "../../data/projects";
import MagneticButton from "../../components/MagneticButton/MagneticButton";
import styles from "./ProjectDetail.module.css";

const ProjectDetail = ({ projectId }) => {
  const project = projectsData.find((p) => p.id === projectId);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [projectId]);

  if (!project) {
    return (
      <main className={styles.page}>
        <div className="editorial-container">
          <h1>Project not found</h1>
          <Link to="/" className={styles.backLink}>
            <ArrowLeft size={16} /> Back to portfolio
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main id="main-content" className={styles.page}>
      <div className="editorial-container">
        <div className={styles.topNav}>
          <Link to="/" state={{ scrollTo: "projects" }} className={styles.backLink}>
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Selected Projects</span>
          </Link>
          <span className={styles.projectIndex}>PROJECT {project.number}</span>
        </div>

        <header className={styles.header}>
          <span className={styles.subtitle}>{project.subtitle}</span>
          <h1 className={styles.title}>{project.title}</h1>
          <p className={styles.description}>{project.description}</p>

          <div className={styles.actions}>
            {project.liveUrl && (
              <MagneticButton href={project.liveUrl} external variant="primary">
                Live Demo
                <ExternalLink size={16} aria-hidden="true" />
              </MagneticButton>
            )}
            {project.githubUrl && (
              <MagneticButton href={project.githubUrl} external variant="secondary">
                <GitHubIcon size={16} />
                View Source
              </MagneticButton>
            )}
          </div>
        </header>

        <section className={styles.metaGrid}>
          <div className={styles.metaCard}>
            <h2 className={styles.metaTitle}>My Contribution</h2>
            <p className={styles.metaBody}>{project.contribution}</p>
          </div>

          <div className={styles.metaCard}>
            <h2 className={styles.metaTitle}>Technology Stack</h2>
            <div className={styles.tags}>
              {project.tech.map((t) => (
                <span key={t} className={styles.tag}>
                  {t}
                </span>
              ))}
            </div>
          </div>

          {project.features && project.features.length > 0 && (
            <div className={styles.metaCard}>
              <h2 className={styles.metaTitle}>Implemented Features</h2>
              <ul className={styles.features}>
                {project.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
          )}
        </section>

        <section className={styles.gallerySection}>
          <h2 className={styles.galleryHeading}>
            {project.isPlaceholder ? "Visual Composition Preview" : "Application Previews"}
          </h2>

          {project.gallery && project.gallery.length > 0 ? (
            <div className={styles.galleryGrid}>
              {project.gallery.map((item, idx) => (
                <figure key={idx} className={styles.galleryCard}>
                  <img
                    src={item.src}
                    alt={`${project.title} — ${item.label}`}
                    loading="lazy"
                    className={styles.galleryImg}
                  />
                  <figcaption className={styles.caption}>{item.label}</figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <div className={styles.placeholderBox}>
              <Layers size={24} className={styles.placeholderIcon} aria-hidden="true" />
              <p>
                Product screenshots and deployment URLs for {project.title} are not yet
                attached. You can add them in <code>src/data/projects.js</code>.
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
};

export default ProjectDetail;
