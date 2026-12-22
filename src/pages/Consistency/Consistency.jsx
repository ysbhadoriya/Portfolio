import React from 'react';
import styles from "./Consistency.module.css";

const Consistency = () => {
  // Mock data for individual day consistency blocks (last 12 weeks / 84 days)
  // 0 = missed, 1 = partial, 2 = fully completed
  const activityData = Array.from({ length: 84 }, (_, i) => {
    if (i % 7 === 0 || i % 11 === 0) return 0;
    if (i % 5 === 0 || i % 9 === 0) return 1;
    return 2;
  });

  const habits = [
    { name: "Daily Code Commit", streak: "18 days", progress: 85 },
    { name: "Technical Reading", streak: "5 days", progress: 60 },
    { name: "LeetCode Problem", streak: "0 days", progress: 30 }
  ];

  return (
    <div className={styles.container}>
      {/* Header Summary */}
      <header className={styles.header}>
        <span className={styles.tagline}>Performance Tracker</span>
        <h1 className={styles.title}>Your Consistency</h1>
        <p className={styles.description}>
          Success isn't always about greatness. It's about consistency. Consistent hard work leads to success.
        </p>
      </header>

      {/* Overview Analytics Cards */}
      <section className={styles.metricsGrid}>
        <div className={styles.metricCard}>
          <span className={styles.metricLabel}>Current Streak</span>
          <div className={styles.metricValueContainer}>
            <span className={styles.metricValue}>18</span>
            <span className={styles.metricUnit}>Days 🔥</span>
          </div>
        </div>
        <div className={styles.metricCard}>
          <span className={styles.metricLabel}>Completion Rate</span>
          <div className={styles.metricValueContainer}>
            <span className={styles.metricValue}>92</span>
            <span className={styles.metricUnit}>% 📈</span>
          </div>
        </div>
        <div className={styles.metricCard}>
          <span className={styles.metricLabel}>Total Sessions</span>
          <div className={styles.metricValueContainer}>
            <span className={styles.metricValue}>144</span>
            <span className={styles.metricUnit}>Done ✅</span>
          </div>
        </div>
      </section>

      {/* Visual Heatmap Section */}
      <section className={styles.heatmapCard}>
        <h3 className={styles.cardHeading}>Recent Activity Map</h3>
        <div className={styles.heatmapWrapper}>
          <div className={styles.heatmapGrid}>
            {activityData.map((status, index) => (
              <div 
                key={index} 
                className={`${styles.block} ${
                  status === 2 ? styles.completed : status === 1 ? styles.partial : styles.missed
                }`}
                title={`Day ${index + 1}: ${status === 2 ? 'Completed' : status === 1 ? 'Partial' : 'Missed'}`}
              />
            ))}
          </div>
        </div>
        <div className={styles.legend}>
          <span>Less</span>
          <div className={`${styles.block} ${styles.missed}`}></div>
          <div className={`${styles.block} ${styles.partial}`}></div>
          <div className={`${styles.block} ${styles.completed}`}></div>
          <span>More</span>
        </div>
      </section>

      {/* Target Habits Checklist */}
      <section className={styles.habitsSection}>
        <h3 className={styles.cardHeading}>Active Pipelines</h3>
        <div className={styles.habitsList}>
          {habits.map((habit, index) => (
            <div key={index} className={styles.habitRow}>
              <div className={styles.habitMeta}>
                <span className={styles.habitName}>{habit.name}</span>
                <span className={styles.habitStreak}>{habit.streak}</span>
              </div>
              <div className={styles.progressTrack}>
                <div 
                  className={styles.progressBar} 
                  style={{ width: `${habit.progress}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Consistency;