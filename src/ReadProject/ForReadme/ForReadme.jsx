import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useTheme } from '../../Context/ThemeContext'
import { assets } from '../../assets/assest'
import styles from './ForReadme.module.css'

const ForReadme = () => {
    const { theme } = useTheme()
    const isDark = theme === "dark"
    
    const projectUrl = "https://forevershopapp.netlify.app/"
    const shareMessage = `Hey! Check out this Forever Mart E-commerce project I built: ${projectUrl}`
    const linkedinTitle = "Check out my Forever Mart E-commerce Platform built with the MERN stack!"
    const linkedinSummary = "A full-featured online marketplace with comprehensive product filtering, shopping cart functionality, and an intensive admin management portal. Powered by React, Node.js, Express, and MongoDB."

    const handleWhatsAppShare = () => {
        const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareMessage)}`
        window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
    }
    
    const handleLinkedInShare = () => {
        const linkedinUrl = `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(projectUrl)}&title=${encodeURIComponent(linkedinTitle)}&summary=${encodeURIComponent(linkedinSummary)}`
        window.open(linkedinUrl, '_blank', 'noopener,noreferrer')
    }

    const projectScreenshots = [
        { id: 1, src: assets.forpic1 , alt: "Home Page" },
        { id: 2, src: assets.forpic2, alt: "Product Page" },
        { id: 3, src: assets.forpic3, alt: "Order Cart" },
        { id: 4, src: assets.forpic4, alt: "About Page" }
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
                        <h1>Forever Mart</h1>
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
                        <a href="https://forevershopapp.netlify.app/" target="_blank" rel="noreferrer" className={styles.btnDemo}>
                            <img src={assets.link} alt="" /> View Demo
                        </a>
                        <a href="https://github.com/ysbhadoriya/Forever-Mart-" target="_blank" rel="noreferrer" className={styles.btnCode}>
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
                        <p>Forever Mart is a full-featured e-commerce platform built to deliver a seamless online shopping experience. Adopting a scalable MERN architecture, it enables users to seamlessly discover products, manage virtual shopping carts, and place orders while offering a comprehensive back-office panel for administrators to handle inventory and track metrics.</p>

                        <h3>Why I Built This</h3>
                        <p>I built this system to tackle the foundational complexities of digital retail architectures while strengthening my full-stack engineering skills. This project deepened my understanding of managing persistent client-side state syncs for shopping carts, optimizing multi-attribute product search filters, implementing multi-role access layers, and crafting responsive user flows.</p>

                        <h3>Features</h3>
                        <ul className={styles.list}>
                            <li><strong>Multi-Role Access:</strong> Secure, distinct workflows optimized for general Customers and Store Administrators.</li>
                            <li><strong>Dynamic Product Catalog:</strong> Highly filterable product directories sorted dynamically by categories, sizes, and price tiers.</li>
                            <li><strong>Persistent Cart & Checkout:</strong> Stateful shopping cart management synced across sessions for authenticated users.</li>
                            <li><strong>Admin Dashboard:</strong> A unified admin panel equipped to seamlessly add products, update item quantities, and track orders.</li>
                            <li><strong>Payment Gateway Ready Integration:</strong> Configured checkout sequences supporting robust and secure transaction processing.</li>
                            <li><strong>Media Content Delivery:</strong> High-performance media serving utilizing automated asset hosting and optimizations via Cloudinary.</li>
                        </ul>

                        <h3>API Overview</h3>
                        <ul className={styles.list}>
                            <li><code>POST /api/user/login</code> - Secure token-based user session handling and authorization.</li>
                            <li><code>GET /api/product/list</code> - Fetches all retail listings with integrated query parameters for precise filtering.</li>
                            <li><code>POST /api/cart/add</code> - Modifies and updates items stored inside the user's shopping cart collection.</li>
                            <li><code>GET /api/orders/user-orders</code> - Tracks and returns the full transaction and shipping history for the authenticated user.</li>
                            <li><code>POST /api/admin/add-product</code> - Admin restricted endpoint utilized to push new catalog items to the ecosystem.</li>
                            <li><code>PUT /api/product/update-stock</code> - Allows automated or manual modification of available store inventory.</li>
                        </ul>
                    </div>
                </div>

                {/* Right Section (Sidebar Summary) */}
                <div className={styles.rightSection}>
                    <div className={styles.sidebarCard}>
                        <h2>About</h2>
                        <p className={styles.aboutText}>A comprehensive MERN-stack retail platform facilitating swift catalog searching, robust stateful cart management, and seamless end-to-end purchasing pipelines.</p>

                        <div className={styles.techTags}>
                            <span>React</span>
                            <span>Node.js</span>
                            <span>Express</span>
                            <span>MongoDB</span>
                            <span>TailwindCSS</span>
                            <span>Razorpay</span>
                            <span>Admin Panel</span>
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

export default ForReadme