import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useTheme } from '../../Context/ThemeContext'
import { assets } from '../../assets/assest'
import styles from './GymPro.module.css'

const GymPro = () => {
    const { theme } = useTheme()
    const isDark = theme === "dark"

    const projectUrl = "https://ys-gym-management-system.netlify.app"
    const shareMessage = `Hey! Check out this Gym Management System project I built: ${projectUrl}`
    const linkedinTitle = "Check out my Gym Management System built with the MERN stack!"
    const linkedinSummary = "A full-featured fitness facility platform with dedicated panels for members, trainers, and administrators. Powered by React, Node.js, Express, and MongoDB."

    const handleWhatsAppShare = () => {
        const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareMessage)}`
        window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
    }
    const handleLinkedInShare = () => {
        const linkedinUrl = `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(projectUrl)}&title=${encodeURIComponent(linkedinTitle)}&summary=${encodeURIComponent(linkedinSummary)}`
        window.open(linkedinUrl, '_blank', 'noopener,noreferrer')
    }

    const projectScreenshots = [
        { id: 1, src: assets.gympic1, alt: "Home Page" },
        { id: 2, src: assets.gympic2, alt: "Member Page" },
        { id: 3, src: assets.gympic3, alt: "Trainer Page" },
        { id: 4, src: assets.gympic4, alt: "Income Section" }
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
                        <h1>Gym Management System</h1>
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
                        <a href={projectUrl} target="_blank" rel="noreferrer" className={styles.btnDemo}>
                            <img src={assets.link} alt="" /> View Demo
                        </a>
                        <a href="https://github.com/ysbhadoriya/Gym-Management-System" target="_blank" rel="noreferrer" className={styles.btnCode}>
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

                    <div className={styles.credentialsCard} style={{ 
                        padding: '1.5rem', 
                        borderRadius: '8px', 
                        backgroundColor: isDark ? '#1e293b' : '#f1f5f9', 
                        border: `1px solid ${isDark ? '#334155' : '#cbd5e1'}`,
                        marginBottom: '2rem'
                    }}>
                        <h3 style={{ margin: '0 0 0.75rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            🔑 Demo Access Credentials
                        </h3>
                        <p style={{ margin: '0 0 0.5rem 0' }}>Use the following credentials to log in and test out the live features:</p>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem' }}>
                            <p style={{ margin: 0 }}><strong>Email:</strong> <code style={{ padding: '0.2rem 0.4rem', backgroundColor: isDark ? '#0f172a' : '#e2e8f0', borderRadius: '4px' }}>yogesh8765singh@gmail.com</code></p>
                            <p style={{ margin: 0 }}><strong>Password:</strong> <code style={{ padding: '0.2rem 0.4rem', backgroundColor: isDark ? '#0f172a' : '#e2e8f0', borderRadius: '4px' }}>qwertyui</code></p>
                        </div>
                    </div>

                    {/* Documentation Content */}
                    <div className={styles.readmeContent}>
                        <h2 className={styles.readmeTitle}>
                            <img src={isDark ? assets.openBookWhite : assets.openBookBlack || assets.openBookWhite} alt="" />
                            Readme
                        </h2>

                        <h3>About the Project</h3>
                        <p>This Gym Management System is a full-featured fitness and facility orchestration platform built to streamline membership tracks, financial workflows, and staff coordination. Following a scalable MERN architecture, it enables gym members to monitor plans, while allowing trainers and admins to efficiently manage gym floors, financial transactions, and client registers.</p>

                        <h3>Why I Built This</h3>
                        <p>I built this system to tackle real-world operational friction in administrative fitness spaces while sharpening my full-stack engineering skills. This project deepened my knowledge of structuring database tracking for multi-tier memberships, secure multi-role authorization architectures (Member, Trainer, Admin), and rendering data-driven layout grids for dynamic financial sections.</p>

                        <h3>Features</h3>
                        <ul className={styles.list}>
                            <li><strong>Multi-Role Access:</strong> Separate custom portals tailored for Members, Trainers, and System Administrators.</li>
                            <li><strong>Financial Tracking:</strong> Specialized income sections and modules to evaluate business transactions seamlessly.</li>
                            <li><strong>Membership Management:</strong> Organized directories tracking individual profiles, active plan durations, and logs.</li>
                            <li><strong>Admin Dashboard:</strong> Comprehensive panel to configure structural metrics, register staff, and examine metrics.</li>
                            <li><strong>Responsive Engineering:</strong> Clean viewport adaptation enabling management access smoothly on desktop, tablet, or mobile.</li>
                        </ul>
                    </div>
                </div>

                {/* Right Section (Sidebar Summary) */}
                <div className={styles.rightSection}>
                    <div className={styles.sidebarCard}>
                        <h2>About</h2>
                        <p className={styles.aboutText}>A comprehensive MERN-stack fitness platform facilitating operations tracking, membership pipelines, and administrative controls under a single web solution.</p>

                        <div className={styles.techTags}>
                            <span>React</span>
                            <span>Node.js</span>
                            <span>Express</span>
                            <span>MongoDB</span>
                            <span>TailwindCSS</span>
                            <span>Rechart</span>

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
                                <p>TailwindCSS, responsive flex/grid spacing</p>
                            </div>
                            <div className={styles.summaryItem}>
                                <h3><img src={assets.codeGreen || assets.code} alt="" /> Backend & DB</h3>
                                <p>MongoDB Atlas cloud database, Cloudinary CDN storage</p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default GymPro