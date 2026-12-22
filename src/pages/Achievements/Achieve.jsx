import React from 'react';
import styles from "./Achieve.module.css";

const Achieve = () => {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.iconContainer}>
          <span className={styles.icon}>🏆</span>
        </div>
        <h1 className={styles.title}>Achievements</h1>
        <p className={styles.subtitle}>Something amazing is in the works.</p>
        
        <div className={styles.badge}>
          <span className={styles.dot}></span>
          Coming Soon
        </div>
      </div>
    </div>
  );
};

export default Achieve;