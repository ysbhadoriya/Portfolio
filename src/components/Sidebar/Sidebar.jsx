import React from 'react'
import styles from "./Sidebar.module.css" 
import { assets } from '../../assets/assest'
import { NavLink } from "react-router-dom" 
import { useTheme } from '../../Context/ThemeContext.jsx'

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <>
      {/* Main Sidebar Wrapper Container with state matching CSS classes */}
      <aside className={`${styles.sidebarContainer} ${isOpen ? styles.open : styles.closed}`}>

        <button className={styles.closeBtn} onClick={toggleSidebar} aria-label="Close Sidebar">
          <img 
            src={isDark ? (assets.crossWhite || assets.closeWhite) : (assets.crossBlack || assets.closeBlack || assets.crossWhite)} 
            alt="Close" 
          />
        </button>
        
        {/* User Profile Summary Header */}
        <div className={styles.profileHeader}>
          <div className={styles.avatarWrapper}>
            <img src={assets.profileImg} alt="profileImg" />
          </div>
          <div className={styles.profileText}>
            <h2>Yogesh Singh</h2>
            <p>Full Stack Developer</p>
          </div>
        </div>

        {/* Short Bio Info Box */}
        <div className={styles.bioSection}>
          <p>Full-stack developer with a deep passion for computer science. Currently working on cool web projects.</p>
        </div>

        {/* Status Indicator Card Element */}
        <div className={styles.statusSection}>
          <p className={styles.statusTitle}>🌏 <span>Currently Working On </span></p>
          <p className={styles.statusDetail}>Exploring Node.js & Preparing for interviews</p>
        </div>

        {/* Clean Application Settings Wrapper (Theme control) */}
        <div className={styles.settingsSection}>
          <h3>Settings</h3>
          <div className={styles.themeToggleRow}>
            <span>☀️ Light</span>
            <button className={`${styles.toggleSwitch} ${isDark ? styles.activeSwitch : ''}`} onClick={toggleTheme}>
              <span className={styles.switchSlider}></span>
            </button>
            <span>🌙 Dark</span>
          </div>
        </div>

        {/* Navigation Core Panel links */}
        <div className={styles.exploreSection}>
          <h3>Explore</h3>
          <nav className={styles.subNavbar}>
            <NavLink to="/" className={({ isActive }) => isActive ? `${styles.navItem} ${styles.active}` : styles.navItem}>
              <img src={isDark ? assets.openBookWhite : assets.openBookBlack || assets.openBookWhite} alt="" />
              <span>Overview</span>
            </NavLink>

            <NavLink to="/projects" className={({ isActive }) => isActive ? `${styles.navItem} ${styles.active}` : styles.navItem}>
              <img src={isDark ? assets.projectWhite : assets.projectBlack || assets.projectWhite} alt="" />
              <span>Projects</span>
            </NavLink>

            <NavLink to="/achievements" className={({ isActive }) => isActive ? `${styles.navItem} ${styles.active}` : styles.navItem}>
              <img src={isDark ? assets.awardWhite : assets.awardBlack || assets.awardWhite} alt="" />
              <span>Achievements</span>
            </NavLink>

            <NavLink to="/experience" className={({ isActive }) => isActive ? `${styles.navItem} ${styles.active}` : styles.navItem}>
              <img src={isDark ? assets.badgeWhite : assets.badgeBlack || assets.badgeWhite} alt="" />
              <span>Experience</span>
            </NavLink>

            <NavLink to="/blogs" className={({ isActive }) => isActive ? `${styles.navItem} ${styles.active}` : styles.navItem}>
              <img src={isDark ? assets.postWhite : assets.postBlack || assets.postWhite} alt="" />
              <span>Blogs</span>
            </NavLink>

            <NavLink to="/consistency" className={({ isActive }) => isActive ? `${styles.navItem} ${styles.active}` : styles.navItem}>
              <img src={isDark ? assets.hourglassWhite : assets.hourglassBlack || assets.hourglassWhite} alt="" />
              <span>Consistency</span>
            </NavLink>

            <NavLink to="/contact" className={({ isActive }) => isActive ? `${styles.navItem} ${styles.active}` : styles.navItem}>
              <img src={isDark ? assets.contactWhite : assets.contactBlack || assets.contactWhite} alt="" />
              <span>Contact</span>
            </NavLink>
          </nav>
        </div>

        {/* Skills Tag Cloud section */}
        <div className={styles.skillsSection}>
          <h3>Skills</h3>
          <div className={styles.skillsGrid}>
            <span>React.js</span>
            <span>MongoDB</span>
            <span>JavaScript</span>
            <span>Node.js</span>
            <span>TailwindCSS</span>
            <span>Express.js</span>
            <span>AWS</span>
          </div>
        </div>

        {/* Social Link items wrapper */}
        <div className={styles.connectSection}>
          <h3>Connect with me</h3>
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
        </div>
      </aside>
    </>
  )
}

export default Sidebar