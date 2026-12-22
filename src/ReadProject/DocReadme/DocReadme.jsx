import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useTheme } from '../../Context/ThemeContext'
import { assets } from '../../assets/assest'
import styles from './DocReadme.module.css'

const DocReadme = () => {
    const { theme } = useTheme()
    const isDark = theme === "dark"
    
    

    const projectUrl = "https://prescripto-ys.netlify.app/"
    const shareMessage = `Hey! Check out this Doctor Appointment System project I built: ${projectUrl}`
    const linkedinTitle = "Check out my Doctor Appointment System built with the MERN stack!"
    const linkedinSummary = "A full-featured medical scheduling platform with dedicated portals for patients, doctors, and admins. Powered by React, Node.js, Express, and MongoDB."

    const handleWhatsAppShare = () => {
        const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareMessage)}`
        window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
    }
    const handleLinkedInShare = () => {
        
        const linkedinUrl = `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(projectUrl)}&title=${encodeURIComponent(linkedinTitle)}&summary=${encodeURIComponent(linkedinSummary)}`
        window.open(linkedinUrl, '_blank', 'noopener,noreferrer')
    }

    const projectScreenshots = [
        { id: 1, src: assets.docpic1 , alt: "Home Page" },
        { id: 2, src: assets.docpic2, alt: "Doctor Profiles" },
        { id: 3, src: assets.docpic3, alt: "Slot Booking" },
        { id: 4, src: assets.docpic4, alt: "Doctor Panel" }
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
                        <h1>Doctor Appointment System</h1>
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
                        <a href="https://prescripto-ys.netlify.app/" target="_blank" rel="noreferrer" className={styles.btnDemo}>
                            <img src={assets.link} alt="" /> View Demo
                        </a>
                        <a href="https://github.com/ysbhadoriya/DOCTORS-APPOINTMENT-CLONE" target="_blank" rel="noreferrer" className={styles.btnCode}>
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
                        <p>This Doctor Appointment System is a full-featured health-tech platform built to streamline medical consultations. Following a scalable MERN architecture, it enables patients to browse specialists, book appointments dynamically, and allows doctors or admins to manage schedules effectively through a dedicated management system.</p>

                        <h3>Why I Built This</h3>
                        <p>I built this system to solve real-world scheduling friction while sharpening my full-stack engineering skills. This project deepened my knowledge of handling complex date/time slot allocations in databases, managing secure multi-role authentication (Patient, Doctor, Admin), and optimizing responsive user dashboards for both mobile and desktop views.</p>

                        <h3>Features</h3>
                        <ul className={styles.list}>
                            <li><strong>Multi-Role Access:</strong> Separate specialized portals for Patients, Doctors, and Administrators.</li>
                            <li><strong>Dynamic Slot Booking:</strong> Live appointment scheduling with automated time-slot updates.</li>
                            <li><strong>Doctor Profiles:</strong> Detailed directory filterable by specialty, experience, and fees.</li>
                            <li><strong>Admin Dashboard:</strong> Comprehensive panel to add/manage doctors and view system metrics.</li>
                            <li><strong>Patient Panel:</strong> Easy tracking of upcoming visits, payment status, and historical logs.</li>
                            <li><strong>Image Uploads:</strong> Secured, cloud-based storage for doctor avatars and clinical images via Cloudinary.</li>
                        </ul>

                        <h3>API Overview</h3>
                        <ul className={styles.list}>
                            <li><code>POST /api/user/register-login</code> - Secure token-based user authentication.</li>
                            <li><code>GET /api/doctor/list</code> - Fetches all available doctors with specialty filters.</li>
                            <li><code>POST /api/user/book-appointment</code> - Books an appointment and reserves the selected slot.</li>
                            <li><code>GET /api/user/appointments</code> - Retrieves upcoming bookings for the logged-in patient.</li>
                            <li><code>POST /api/admin/add-doctor</code> - Admin restricted route for adding a new profile.</li>
                            <li><code>PUT /api/doctor/change-availability</code> - Doctor toggles their open calendar slots.</li>
                        </ul>
                    </div>
                </div>

                {/* Right Section (Sidebar Summary) */}
                <div className={styles.rightSection}>
                    <div className={styles.sidebarCard}>
                        <h2>About</h2>
                        <p className={styles.aboutText}>A comprehensive MERN-stack medical booking application facilitating direct interaction and seamless scheduling between patients and healthcare professionals.</p>

                        <div className={styles.techTags}>
                            <span>React</span>
                            <span>Node.js</span>
                            <span>Express</span>
                            <span>MongoDB</span>
                            <span>TailwindCSS</span>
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

export default DocReadme