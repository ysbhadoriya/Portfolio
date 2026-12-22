import React, { useState } from 'react';
import styles from "./Contact.module.css";

const Contact = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormState({ name: '', email: '', message: '' });
  };

  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        
        {/* Left Side: Contact Information */}
        <section className={styles.infoSide}>
          <span className={styles.tagline}>Get In Touch</span>
          <h1 className={styles.title}>Let's connect.</h1>
          <p className={styles.description}>
            Have an idea, a question, or a project layout to discuss? Drop a message, and let's build something exceptional together.
          </p>

          <div className={styles.infoList}>
            <div className={styles.infoItem}>
              <span className={styles.infoIcon}>✉️</span>
              <div>
                <span className={styles.infoLabel}>Email us</span>
                <a href="mailto:hello@yourdomain.com" className={styles.infoLink}>yogesh8765singh@gmail.com</a>
              </div>
            </div>
            
            <div className={styles.infoItem}>
              <span className={styles.infoIcon}>📍</span>
              <div>
                <span className={styles.infoLabel}>Location</span>
                <span className={styles.infoValue}>Delhi , India</span>
              </div>
            </div>
          </div>

          <div className={styles.socials}>
            <a href="https://github.com/ysbhadoriya" className={styles.socialLink} target='_blank'>GitHub</a>
            <a href="https://www.linkedin.com/in/yogesh-singh-245a54321/ " target="_blank" className={styles.socialLink}>LinkedIn</a>
            <p className={styles.socialLink}>+91 7827874169</p>
          </div>
        </section>

        {/* Right Side: Interactive Form */}
        <section className={styles.formSide}>
          {submitted ? (
            <div className={styles.successMessage}>
              <span className={styles.successIcon}>⚡</span>
              <h3>Message Sent!</h3>
              <p>Thank you. We'll get back to you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.inputGroup}>
                <label htmlFor="name" className={styles.label}>Full Name</label>
                <input 
                  type="text" 
                  id="name" 
                  required 
                  value={formState.name}
                  onChange={(e) => setFormState({...formState, name: e.target.value})}
                  placeholder="John Doe" 
                  className={styles.input}
                />
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="email" className={styles.label}>Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  required 
                  value={formState.email}
                  onChange={(e) => setFormState({...formState, email: e.target.value})}
                  placeholder="john@example.com" 
                  className={styles.input}
                />
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="message" className={styles.label}>Your Message</label>
                <textarea 
                  id="message" 
                  rows="5" 
                  required 
                  value={formState.message}
                  onChange={(e) => setFormState({...formState, message: e.target.value})}
                  placeholder="Tell us about your project or goal..." 
                  className={styles.textarea}
                ></textarea>
              </div>

              <button type="submit" className={styles.submitBtn}>
                Send Message 
                <span className={styles.btnArrow}>→</span>
              </button>
            </form>
          )}
        </section>

      </div>
    </div>
  );
};

export default Contact;