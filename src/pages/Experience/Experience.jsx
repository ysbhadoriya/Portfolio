import React from 'react';
import styles from "./Experience.module.css";

const Experience = () => {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.iconContainer}>
          <span className={styles.icon}>🏆</span>
        </div>
        <h1 className={styles.title}>Experience</h1>
        <p className={styles.subtitle}>Something amazing is in the works.</p>
        
        <div className={styles.badge}>
          <span className={styles.dot}></span>
          Coming Soon
        </div>
      </div>
    </div>
  );
};

export default Experience;