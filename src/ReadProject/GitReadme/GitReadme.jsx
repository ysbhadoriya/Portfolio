import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useTheme } from '../../Context/ThemeContext'
import { assets } from '../../assets/assest'
import styles from './GitReadme.module.css'

const GitReadme = () => {
    const { theme } = useTheme()
    const isDark = theme === "dark"

    const projectUrl = "https://gituserfinder1ysbhadoriya.netlify.app/"
    const shareMessage = `Hey! Check out this GitHub Profile Finder project I built: ${projectUrl}`
    const linkedinTitle = "Check out my GitHub Profile Finder built with React!"
    const linkedinSummary = "A sleek, responsive application that leverages the GitHub REST API to fetch and display real-time user metrics, repositories, and organization insights."

    const handleWhatsAppShare = () => {
        const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareMessage)}`
        window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
    }
    
    const handleLinkedInShare = () => {
        const linkedinUrl = `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(projectUrl)}&title=${encodeURIComponent(linkedinTitle)}&summary=${encodeURIComponent(linkedinSummary)}`
        window.open(linkedinUrl, '_blank', 'noopener,noreferrer')
    }

    const projectScreenshots = [
        { id: 1, src: assets.gitpic1, alt: "Home Page" },
        { id: 2, src: assets.gitpic2, alt: "GitHub Profiles Search View" },
    ];

    return (
        <div className={`${styles.container} ${isDark ? styles.darkTheme : styles.lightTheme}`}>
            {/* Top Navigation */}
            <div className={styles.topNav}>
                <NavLink to="/projects" className={styles.backBtn}>
                    <img src={isDark ? assets.arrowWhite : assets.arrowBlack || assets.arrowWhite} alt="Back" />
                    Back
                </NavLink>
            </div>

            {/* Header Section */}
            <div className={styles.header}>
                <div className={styles.titleArea}>
                    <img src={assets.profileImg} alt="Project Logo" className={styles.profileImg} />
                    <div>
                        <h1>GitHub Profile Finder</h1>
                        <span className={styles.badge}>Public</span>
                    </div>
                </div>
                <div className={styles.shareArea}>
                    <p>
                        Share :
                        <span onClick={handleWhatsAppShare} className={styles.shareIcon} title="Share on WhatsApp">
                            <img src={isDark ? assets.whatsappWhite : assets.whatsappBlack || assets.whatsappWhite} alt="Whatsapp" />
                        </span>
                        <span onClick={handleLinkedInShare} className={styles.shareIcon} title='Share on LinkedIn'>
                            <img src={isDark ? assets.linkedinWhite : assets.linkedinBlack || assets.linkedinWhite} alt="LinkedIn" />
                        </span>
                    </p>
                </div>
            </div>

            <hr className={styles.divider} />

            {/* Main Layout Grid */}
            <div className={styles.mainGrid}>

                {/* Left Section (Documentation & Previews) */}
                <div className={styles.leftSection}>
                    <div className={styles.actionButtons}>
                        <a href="https://gituserfinder1ysbhadoriya.netlify.app/" target="_blank" rel="noreferrer" className={styles.btnDemo}>
                            <img src={assets.link} alt="" /> View Demo
                        </a>
                        <a href="https://github.com/ysbhadoriya/GitHubUserFinder" target="_blank" rel="noreferrer" className={styles.btnCode}>
                            <img src={assets.code} alt="" /> Source code
                        </a>
                    </div>

                    {/* Previews Grid Area */}
                    <div className={styles.galleryContainer}>
                        <h3 className={styles.galleryHeading}>Application Previews </h3>
                        <div className={styles.screenshotGrid}>
                            {projectScreenshots.map((img) => (
                                <div key={img.id} className={styles.screenshotCard} >
                                    <img src={img.src} alt={img.alt} className={styles.screenshotImg} />
                                    <div className={styles.screenshotCaption}>{img.alt}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Documentation Content */}
                    <div className={styles.readmeContent}>
                        <h2 className={styles.readmeTitle}>
                            <img src={isDark ? assets.openBookWhite : assets.openBookBlack || assets.openBookWhite} alt="" />
                            Readme
                        </h2>

                        <h3>About the Project</h3>
                        <p>This GitHub Profile Finder is a sleek, single-page application built to discover and explore GitHub users instantly. By interfacing cleanly with the official GitHub REST API, it transforms raw data pools into beautiful, digestible user analytics summaries.</p>

                        <h3>Why I Built This</h3>
                        <p>I built this tool to hone my front-end integration skills and handle real-world asynchronous API data fetching. This project sharpened my understanding of data visualization parsing, handling API rate limits gracefully, and using complex query structures to filter user search targets dynamically without lag.</p>

                        <h3>Features</h3>
                        <ul className={styles.list}>
                            <li><strong>Instant Search:</strong> Real-time indexing and search execution across global GitHub accounts.</li>
                            <li><strong>Dynamic Profiles:</strong> Detailed cards showcasing bios, avatars, follower metrics, and account creation timelines.</li>
                            <li><strong>Repository Highlights:</strong> Interactive list sorting a user's top public repositories by stars, forks, or recency.</li>
                            <li><strong>Responsive Design:</strong> Fully scalable UI tailored perfectly for mobile, tablet, and desktop configurations.</li>
                            <li><strong>Error Fallbacks:</strong> Clean custom state handling for invalid handles or network drops.</li>
                        </ul>

                        <h3>API Overview</h3>
                        <ul className={styles.list}>
                            <li><code>GET https://api.github.com/users/&#123;username&#125;</code> - Fetches primary core profile data.</li>
                            <li><code>GET https://api.github.com/users/&#123;username&#125;/repos</code> - Fetches the user's public repository history.</li>
                        </ul>
                    </div>
                </div>

                {/* Right Section (Sidebar Summary) */}
                <div className={styles.rightSection}>
                    <div className={styles.sidebarCard}>
                        <h2>About</h2>
                        <p className={styles.aboutText}>A dynamic front-end utility app interacting with the official GitHub API to deliver instantaneous layout views of developer profiles and code metrics.</p>

                        <div className={styles.techTags}>
                            <span>React</span>
                            <span>Vite</span>
                            <span>GitHub API</span>
                            <span>TailwindCSS</span>
                            <span>JavaScript</span>
                        </div>

                        <div className={styles.statusCheck}>
                            <h3><img src={assets.check} alt="" /> Designed</h3>
                            <h3><img src={assets.check} alt="" /> Developed</h3>
                        </div>

                        <hr className={styles.cardDivider} />

                        <h2>Development Summary</h2>
                        <div className={styles.summaryGrid}>
                            <div className={styles.summaryItem}>
                                <h3><img src={assets.codeGreen || assets.code} alt="" /> Framework & Tooling</h3>
                                <p>React with Vite for streamlined production bundling</p>
                            </div>
                            <div className={styles.summaryItem}>
                                <h3><img src={assets.codeGreen || assets.code} alt="" /> Layout & Styling</h3>
                                <p>TailwindCSS utility classes for seamless responsive grids</p>
                            </div>
                            <div className={styles.summaryItem}>
                                <h3><img src={assets.codeGreen || assets.code} alt="" /> Data Source</h3>
                                <p>Direct third-party consumption of the GitHub REST API</p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default GitReadme