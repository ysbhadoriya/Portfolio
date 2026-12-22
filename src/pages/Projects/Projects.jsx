import React from 'react'
import styles from "./Projects.module.css"
import { assets } from '../../assets/assest'
import { useTheme } from '../../Context/ThemeContext'
import { NavLink } from 'react-router-dom'

const Projects = () => {
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <div className={styles.container}>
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

      {/* RIGHT MAIN SECTION */}
      <main className={styles.mainContent}>
        <div className={styles.projectList}>
          
          <div className={styles.projectCard}>
            <NavLink to="/doc-appointment" className={styles.projectLink}>
              <h2>Doctor Appointment System <span className={styles.badge}>Public</span></h2>
            </NavLink> 
            <p>A secure and scalable doctor appointment system built with the MERN stack. Features comprehensive user booking, doctor schedules, and an intuitive management dashboard.</p>
            <div className={styles.projectMeta}>
              <span><img src={assets.stack} alt="" /> MERN + Javascript</span>
              <span><a href="https://prescripto-ys.netlify.app/" target="_blank" rel="noreferrer">Live Demo</a></span>
              <span>
                <img src={isDark ? assets.githubWhite : assets.githubBlack || assets.githubWhite} alt="Github" /> 
                <a href="https://github.com/ysbhadoriya/DOCTORS-APPOINTMENT-CLONE" target="_blank" rel="noreferrer">Code</a>
              </span>
            </div>
          </div>

          <div className={styles.projectCard}>
            <NavLink to="/gym-management" className={styles.projectLink}>
              <h2>Gym Management System <span className={styles.badge}>Public</span></h2>
            </NavLink>
            <p>Track memberships, routines, and analytical gym progress over clean interfaces built via Recharts dashboards.</p>
            <div className={styles.projectMeta}>
              <span><img src={assets.stack} alt="" /> MERN + Javascript + Rechart</span>
              <span><a href="https://ys-gym-management-system.netlify.app" target="_blank" rel="noreferrer">Live Demo</a></span>
              <span>
                <img src={isDark ? assets.githubWhite : assets.githubBlack || assets.githubWhite} alt="Github" /> 
                <a href="https://github.com/ysbhadoriya/Gym-Management-System" target="_blank" rel="noreferrer">Code</a>
              </span>
            </div>
          </div>

          <div className={styles.projectCard}>
            <NavLink to="/forever" className={styles.projectLink}>
              <h2>Forever Store <span className={styles.badge}>Public</span></h2>
            </NavLink>
            <p>E-commerce platform integration with Razorpay seamless checkout systems, dynamic cart instances, and filtering options.</p>
            <div className={styles.projectMeta}>
              <span><img src={assets.stack} alt="" /> MERN + Javascript + Razorpay</span>
              <span><a href="https://forevershopapp.netlify.app/" target="_blank" rel="noreferrer">Live Demo</a></span>
              <span>
                <img src={isDark ? assets.githubWhite : assets.githubBlack || assets.githubWhite} alt="Github" /> 
                <a href="https://github.com/ysbhadoriya/Forever-Mart-" target="_blank" rel="noreferrer">Code</a>
              </span>
            </div>
          </div>

          <div className={styles.projectCard}>
            <NavLink to="/spotify" className={styles.projectLink}>
              <h2>Spotify Clone <span className={styles.badge}>Public</span></h2>
            </NavLink> 
            <p>A responsive media playback engine styled completely leveraging Tailwind CSS functionality mirroring key core application layouts.</p>
            <div className={styles.projectMeta}>
              <span><img src={assets.stack} alt="" /> React.js + Tailwind</span>
              <span><a href="https://spotify-clone-ys.netlify.app/" target="_blank" rel="noreferrer">Live Demo</a></span>
              <span>
                <img src={isDark ? assets.githubWhite : assets.githubBlack || assets.githubWhite} alt="Github" /> 
                <a href="https://github.com/ysbhadoriya/SPOTIFY-" target="_blank" rel="noreferrer">Code</a>
              </span>
            </div>
          </div>

          <div className={styles.projectCard}>
            <NavLink to="/gitfinder" className={styles.projectLink}>
              <h2>Github Profile Finder <span className={styles.badge}>Public</span></h2>
            </NavLink> 
            <p>Leverages GitHub's public API endpoints to parse user statistics, metadata, repository listings instantly within clean Tailwind cards.</p>
            <div className={styles.projectMeta}>
              <span><img src={assets.stack} alt="" /> React.js + Tailwind</span>
              <span><a href="https://gituserfinder1ysbhadoriya.netlify.app/" target="_blank" rel="noreferrer">Live Demo</a></span>
              <span>
                <img src={isDark ? assets.githubWhite : assets.githubBlack || assets.githubWhite} alt="Github" /> 
                <a href="https://github.com/ysbhadoriya/GitHubUserFinder" target="_blank" rel="noreferrer">Code</a>
              </span>
            </div>
          </div>

        </div>
      </main>
    </div>
  )
}

export default Projects