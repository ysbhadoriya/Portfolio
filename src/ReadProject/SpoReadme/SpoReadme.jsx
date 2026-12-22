import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useTheme } from '../../Context/ThemeContext'
import { assets } from '../../assets/assest'
import styles from './SpoReadme.module.css'

const SpoReadme = () => {
    const { theme } = useTheme()
    const isDark = theme === "dark"

    const projectUrl = "https://spotify-clone-ys.netlify.app/"
    const shareMessage = `Hey! Check out this Spotify Clone project I built: ${projectUrl}`
    const linkedinTitle = "Check out my Spotify Clone built with the MERN stack!"
    const linkedinSummary = "A full-featured music streaming web application with dynamic audio playback, playlist management, and custom dashboards. Powered by React, Node.js, Express, and MongoDB."

    const handleWhatsAppShare = () => {
        const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareMessage)}`
        window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
    }
    const handleLinkedInShare = () => {
        const linkedinUrl = `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(projectUrl)}&title=${encodeURIComponent(linkedinTitle)}&summary=${encodeURIComponent(linkedinSummary)}`
        window.open(linkedinUrl, '_blank', 'noopener,noreferrer')
    }

    const projectScreenshots = [
        { id: 1, src: assets.spopic1, alt: "Home Dashboard" },
        { id: 2, src: assets.spopic2, alt: "Music Player View" },
        { id: 3, src: assets.spopic3, alt: "Playlist Manager" },
        { id: 4, src: assets.spopic4, alt: "Admin Track Upload" }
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
                        <h1>Spotify Clone</h1>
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
                        <a href="https://spotify-clone-ys.netlify.app/" target="_blank" rel="noreferrer" className={styles.btnDemo}>
                            <img src={assets.link} alt="" /> View Demo
                        </a>
                        <a href="" target="_blank" rel="noreferrer" className={styles.btnCode}>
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
                        <p>This Spotify Clone is a full-featured music streaming platform designed to provide a rich, interactive audio experience. Built following a scalable MERN architecture, it enables users to seamlessly stream tracks, organize favorite albums, and create personalized playlists while giving admins a control dashboard to manage the audio library.</p>

                        <h3>Why I Built This</h3>
                        <p>I built this system to tackle the challenges of media streaming and real-time frontend states while sharpening my full-stack engineering skills. This project deepened my knowledge of handling continuous audio contexts across page navigation, managing large media file assets via CDNs, and building responsive, sleek interfaces that emulate modern premium streaming applications.</p>

                        <h3>Features</h3>
                        <ul className={styles.list}>
                            <li><strong>Dynamic Audio Player:</strong> Full playback controls including play, pause, skip, seek bar tracking, and volume adjustment.</li>
                            <li><strong>Playlist & Album Curation:</strong> Live data fetching to display global song directories, trending albums, and custom user groupings.</li>
                            <li><strong>Admin Dashboard Panel:</strong> Restricted access panel allowing creators to add new songs, register albums, and remove items from the catalog.</li>
                            <li><strong>Responsive UI Experience:</strong> Sleek dark-and-light-adapted theme architecture designed to adapt perfectly to mobile, tablet, and desktop viewports.</li>
                            <li><strong>Cloud Audio & Image Processing:</strong> Secured media handling where song files (.mp3) and cover artwork are hosted on Cloudinary CDN for instant loading.</li>
                        </ul>

                        <h3>API Overview</h3>
                        <ul className={styles.list}>
                            <li><code>POST /api/song/add</code> - Admin restricted endpoint to upload and register new audio tracks.</li>
                            <li><code>GET /api/song/list</code> - Fetches all registered tracks currently available in the system.</li>
                            <li><code>POST /api/album/add</code> - Creates and registers a new album category with custom artwork.</li>
                            <li><code>GET /api/album/list</code> - Pulls down all active albums to populate the navigation sidebar.</li>
                            <li><code>DELETE /api/song/remove</code> - Removes a specific song from the database and asset manager.</li>
                        </ul>
                    </div>
                </div>

                {/* Right Section (Sidebar Summary) */}
                <div className={styles.rightSection}>
                    <div className={styles.sidebarCard}>
                        <h2>About</h2>
                        <p className={styles.aboutText}>A comprehensive MERN-stack audio streaming web application facilitating real-time music playback, custom playlist structures, and specialized content management portals.</p>

                        <div className={styles.techTags}>
                            <span>React</span>
                            <span>Node.js</span>
                            <span>Express</span>
                            <span>MongoDB</span>
                            <span>TailwindCSS</span>
                            <span>Context API</span>
                        </div>

                        <div className={styles.statusCheck}>
                            <h3><img src={assets.check} alt="" /> Designed</h3>
                            <h3><img src={assets.check} alt="" /> Developed</h3>
                        </div>

                        <hr className={styles.cardDivider} />

                        <h2>Development Summary</h2>
                        <div className={styles.summaryGrid}>
                            <div className={styles.summaryItem}>
                                <h3><img src={assets.codeGreen || assets.code} alt="" /> Framework & Library</h3>
                                <p>React, Vite frontend; Node.js, Express backend</p>
                            </div>
                            <div className={styles.summaryItem}>
                                <h3><img src={assets.codeGreen || assets.code} alt="" /> Styling & UI</h3>
                                <p>TailwindCSS, responsive flex/grid layouts with dual-theme toggles</p>
                            </div>
                            <div className={styles.summaryItem}>
                                <h3><img src={assets.codeGreen || assets.code} alt="" /> Backend & DB</h3>
                                <p>MongoDB Atlas database, Cloudinary media storage for music and images</p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default SpoReadme