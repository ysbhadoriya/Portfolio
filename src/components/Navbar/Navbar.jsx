import React from 'react'
import styles from "./Navbar.module.css"
import { assets } from '../../assets/assest.js' 
import { useTheme } from '../../Context/ThemeContext.jsx' 
import { NavLink } from 'react-router-dom'

const Navbar = ({ toggleSidebar, isOpen }) => {
  const { theme, toggleTheme } = useTheme()

  const currentLogo = theme === "dark" ? assets.logo : assets.logoBlack
  const isDark = theme === "dark"

  return (
    <>
      {/* Primary Top Header */}
      <nav className={styles.navbarContainer}>
        <div className={styles.navLeft}>
          <img src={currentLogo} alt="Logo" className={styles.logoImg} />
          <span className={styles.brandName}>Yogesh Singh</span>
        </div>
        
        <div className={styles.navRight}>
          {/* Search Box (Hidden on Mobile) */}
          <div className={styles.searchBox}>
            <input 
              type="text" 
              placeholder="Search..." 
              className={styles.searchInput} 
            />
            <img src={isDark ? assets.searchWhite : assets.searchBlack || assets.searchWhite} alt="Search" className={styles.searchIcon} />
          </div>
          
          {/* Theme Toggle */}
          <div className={styles.themeToggle}>
            <button onClick={toggleTheme} className={styles.toggleBtn}>
              {theme === 'light' ? <img src={assets.darkMode} alt="Dark Mode" /> : <img src={assets.lightMode} alt='Light Mode'/>}
            </button>
          </div>
          
          {/* Menu Hamburger Toggle Switch Icon */}
          <div 
            className={styles.menuIcon} 
            onClick={toggleSidebar} 
            style={{ cursor: 'pointer' }}
          >
            <img src={isDark ? assets.menuWhite : assets.menuBlack || assets.menuWhite} alt="Menu" />
          </div>
        </div>
      </nav>

      {/* Secondary Links/Tabs Bar */}
      <nav className={styles.subNavbar}>
        <NavLink to="/" className={({ isActive }) => isActive ? `${styles.navItem} ${styles.active}` : styles.navItem}>
          <img src={isDark ? assets.openBookWhite : assets.openBookBlack || assets.openBookWhite} alt="" />
          <span>Overview</span>
        </NavLink>

        <NavLink to="/projects" className={({ isActive }) => isActive ? `${styles.navItem} ${styles.active}` : styles.navItem}>
          <img src={isDark ? assets.projectWhite : assets.projectBlack || assets.projectWhite} alt="" />
          <span>Projects</span>
        </NavLink>

        <NavLink to="/achieve" className={({ isActive }) => isActive ? `${styles.navItem} ${styles.active}` : styles.navItem}>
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
    </>
  )
}

export default Navbar