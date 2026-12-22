import React from 'react'
import styles from "./Overview.module.css" 
import { assets } from '../../assets/assest.js'
import { useTheme } from '../../Context/ThemeContext.jsx'
import Typewriter from '../../components/WordLoop/WordLoop.jsx'
import { Link } from 'react-router-dom'


const pinnedProjects = [
  {
    id: 1,
    title: "Doctor Appointment Booking System",
    path: "/projects/doctor-booking", // Route path for React Router
    summary: "A comprehensive healthcare management application enabling patients to securely book appointments and view real-time physician schedules.",
    tech: "MERN + JavaScript"
  },
  {
    id: 2,
    title: "Gym Management System",
    path: "/gym-management",
    summary: "This Gym Management System is a full-featured fitness and facility orchestration platform built to streamline membership tracks, financial workflows, and staff coordination.",
    tech: "MERN + Cloudinary "
  },
  {
    id: 3,
    title: "Forever Mart",
    path: "/forever",
    summary: "Forever Mart is a full-featured e-commerce platform built to deliver a seamless online shopping experience. Adopting a scalable MERN architecture",
    tech: "Node.js + Express + Razorpay"
  },
  {
    id: 4,
    title: "Github Profile Finder",
    path: "/gitfinder",
    summary: "This GitHub Profile Finder is a sleek, single-page application built to discover and explore GitHub users instantly. ",
    tech: "React + Tailwind CSS "
  }
];

const Overview = () => {
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  

  return (
    <div className={styles.overviewContainer}>
      
      {/* LEFT SECTION (Profile Sidebar) */}
      <aside className={styles.sidebar}>
        <div className={styles.profileImageWrapper}>
          <img src={assets.profileImg} alt="Yogesh Singh" className={styles.profileImg} />
        </div>
        
        <div className={styles.profileDetails}>
          <h1 className={styles.name}>Yogesh Singh</h1>
          <p className={styles.title}>Full Stack Developer</p>
          <p className={styles.bio}>
            🌱 Learning, building, and growing — one project at a time.
          </p>
          
          <hr className={styles.divider} />
          
          <div className={styles.socialLinks}>
            <p className={styles.linkItem}>
              <img src={isDark ? assets.locationWhite : assets.locationBlack || assets.locationWhite} alt="location" />
              <span>Delhi, India</span>
            </p>
            <p className={styles.linkItem}>
              <img src={isDark ? assets.emailWhite : assets.emailBlack || assets.emailWhite} alt="Email" />
              <a href="mailto:yogesh8765singh@gmail.com"><span>yogesh8765singh@gmail.com</span></a>
            </p>
            <p className={styles.linkItem}>
              <img src={isDark ? assets.githubWhite : assets.githubBlack || assets.githubWhite} alt="Github" />
              <a href="https://github.com/ysbhadoriya" target="_blank" rel="noreferrer"><span>YSbhadoriya.Git</span></a>
            </p>
            <p className={styles.linkItem}>
              <img src={isDark ? assets.linkedinWhite : assets.linkedinBlack || assets.linkedinWhite} alt="Linkedin" />
              <a href="https://www.linkedin.com/in/yogesh-singh-245a54321/" target="_blank" rel="noreferrer">in/YogeshSingh</a>
            </p>
            <p className={styles.linkItem}>
              <img src={isDark ? assets.instagramWhite : assets.instagramBlack || assets.instagramWhite} alt="instagram" />
              <a href="https://www.instagram.com/ys_bhadoriya/" target="_blank" rel="noreferrer">ys_bhadoriya.dev</a>
            </p>
            <p className={styles.linkItem}>
              <img src={isDark ? assets.discordWhite : assets.discordBlack || assets.discordWhite} alt="discord" />
              <a href="https://discord.com/channels/@me" target="_blank" rel="noreferrer">YS_Bhadoriya</a>
            </p>
          </div>
          
          <hr className={styles.divider} />
        </div>
      </aside>

      {/* RIGHT SECTION (Markdown Dashboard Content) */}
      <main className={styles.mainContent}>
        
        {/* Readme Card Layout */}
        <section className={styles.readmeCard}>
          <div className={styles.readmeHeader}>
            <h3>YogeshSingh / Overview.md</h3>
          </div>
          
          <div className={styles.readmeBody}>
            <div className={styles.typewriterContainer}>
              <Typewriter />
            </div>
            
            <h2 className={styles.MainHeading}>Welcome To My Digital Space</h2>
            <p className={styles.description}>
              Hey there! I'm Yogesh Singh, a passionate Full-Stack Developer and BCA student from Delhi, India.
              This portfolio is a reflection of my journey in crafting impactful, scalable, and user-centric web applications using modern technologies.
            </p>
            <p className={styles.subDescription}>
              I believe in <em>learning by building </em> — every project here represents my dedication to solving real-world problems through clean code and thoughtful design.
            </p>

            <h2 className={styles.sectionHeading}>💻 Tech Stack</h2>
            <div className={styles.techStackGrid}>
              <div className={styles.techCard}>
                <h3>Frontend</h3>
                <img src="https://dzdw2zccyu2wu.cloudfront.net/overview/Frontend.svg" alt="frontend" />
              </div>
              <div className={styles.techCard}>
                <h3>Backend</h3>
                <img src="https://dzdw2zccyu2wu.cloudfront.net/overview/Backend.svg" alt="backend" />
              </div>
              <div className={styles.techCard}>
                <h3>Tools & DevOps</h3>
                <img src="https://dzdw2zccyu2wu.cloudfront.net/overview/Tools&DevOps.svg" alt="tools" />
              </div>
              <div className={styles.techCard}>
                <h3>Cloud & Integrations</h3>
                <img src="https://dzdw2zccyu2wu.cloudfront.net/overview/Cloud&Integration.svg" alt="cloud" />
              </div>
            </div>
            <p className={styles.subtext}>Continuously exploring new tools, frameworks, and best practices to improve scalability, maintainability, and developer experience.</p>

            <h2 className={styles.sectionHeading}>🌟 Current Focus</h2>
            <p className={styles.description}>I'm currently exploring Node.js to deepen my understanding of backend development, DevOps practices, and scalable software architecture.</p>

            <p className={styles.description}>At the same time, I'm preparing for software engineering interviews by strengthening my knowledge of Data Structures & Algorithms (DSA), system design fundamentals, core computer science concepts, and full-stack development through consistent learning and real-world projects.</p>

            <h2 className={styles.sectionHeading}>🧭 About Me</h2>
            <ul className={styles.aboutList}>
              <li>Pursuing BCA from Rajdhani College (IGNOU)</li>
              <li>Strong foundation in MERN stack development with hands-on project experience</li>
              <li>Focused on writing clean, maintainable, and scalable code</li>
              <li>Passionate about problem-solving, system design, and developer experience</li>
              <li>Open to collaborations, internships, and open-source contributions</li>
              <li>Constantly learning and applying modern web technologies through practical projects</li>
            </ul>
            <p className={styles.description}>I enjoy building projects that solve meaningful problems — combining technical precision with thoughtful design.</p>

            <h2 className={styles.sectionHeading}>🛞 Let's Connect</h2>
            <table className={styles.connectTable}>
              <tbody>
                <tr>
                  <td>
                    <a href="mailto:yogesh8765singh@gmail.com" target='_blank' rel="noreferrer">
                      <img src="https://dzdw2zccyu2wu.cloudfront.net/overview/gmail.png" alt="Gmail" /><br />
                      <sub><b>Email</b></sub>
                    </a>
                  </td>
                  <td>
                    <a href="https://www.linkedin.com/in/yogesh-singh-245a54321/" target='_blank' rel="noreferrer">
                      <img src="https://dzdw2zccyu2wu.cloudfront.net/overview/linkedin.png" alt="LinkedIn" /><br />
                      <sub><b>LinkedIn</b></sub>
                    </a>
                  </td>
                  <td>
                    <a href="https://github.com/ysbhadoriya" target='_blank' rel="noreferrer">
                      <img src="https://dzdw2zccyu2wu.cloudfront.net/overview/github.png" alt="Github" /><br />
                      <sub><b>Github</b></sub>
                    </a>
                  </td>
                </tr>
              </tbody>
            </table>

            <div className={styles.footerQuote}>
              <p className={styles.quote}>"The best way to predict the future is to build it." – Alan Kay</p>
              <p className={styles.footerNote}>Built with passion and purpose in Delhi, India</p>
            </div>
          </div>
        </section>

        {/* Pinned Items Grid Section */}
      <section className={styles.pinnedSection}>
          <h3 className={styles.pinnedTitle}>Pinned Projects & Blogs</h3>
          <div className={styles.pinnedGrid}>
            {pinnedProjects.map((project) => (
              <div key={project.id} className={styles.projectCard}>
                <div className={styles.cardHeader}>
                  {/* React Router uses 'to' instead of 'href' */}
                  <Link to={project.path} className={styles.projectLink}>
                    {project.title}
                  </Link>
                  <span className={styles.badge}>Public</span>
                </div>
                <p className={styles.cardSummary}>{project.summary}</p>
                <div className={styles.cardFooter}>
                  <span className={styles.techLanguageColor}></span>
                  <p>{project.tech}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>
    </div>
  )
}

export default Overview