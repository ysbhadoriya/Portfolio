import React from 'react';
import styles from "./Blog.module.css";

const Blog = () => {
  // Mock data for your blog posts
  const posts = [
    {
      id: 1,
      category: "Technology",
      title: "The Future of Web Development in 2026",
      excerpt: "Explore the shift towards edge computing, AI-driven components, and why native performance is making a massive comeback.",
      date: "July 2, 2026",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 2,
      category: "Design",
      title: "Mastering Glassmorphism & Micro-animations",
      excerpt: "How sublte layers and interface animations can transform a standard web layout into an addictive tactile experience.",
      date: "June 28, 2026",
      readTime: "4 min read",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 3,
      category: "Productivity",
      title: "Building Consistent Coding Habits",
      excerpt: "Practical strategies for developers to maintain focus, combat creative burnout, and manage cognitive load.",
      date: "June 15, 2026",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=600&q=80"
    } ,{
      id: 4,
      category: "Security",
      title: "Zero-Trust Architecture for Frontend Apps",
      excerpt: "Modern authentication patterns and runtime protection strategies for client-side applications in a cloud-native world.",
      date: "June 10, 2026",
      readTime: "7 min read",
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 5,
      category: "Database",
      title: "Choosing Between SQL and Vector DBs",
      excerpt: "When should you stick to reliable relational systems, and when does your application genuinely need a high-dimensional vector setup?",
      date: "June 03, 2026",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 6,
      category: "DevOps",
      title: "Optimizing CI/CD Pipelines for Speed",
      excerpt: "A look at intelligent caching, parallel runners, and dependency tuning to bring your build times down under two minutes.",
      date: "May 25, 2026",
      readTime: "4 min read",
      image: "https://media.istockphoto.com/id/2283730359/photo/cloud-operations-dashboard-with-devops-automation-and-infrastructure-management-interface.jpg?s=2048x2048&w=is&k=20&c=zy1nMkKrz0qD358Wi-Q_wxRVSW9YKisp8d9ijd4jhxQ="
    }
  ];

  return (
    <div className={styles.blogContainer}>
      {/* Header Section */}
      <header className={styles.header}>
        <span className={styles.tagline}>Insights & Thoughts</span>
        <h1 className={styles.mainTitle}>Our Latest Stories</h1>
        <p className={styles.description}>
          Deep dives into modern engineering, interface design, and development workflows.
        </p>
      </header>

      {/* Grid Layout */}
      <main className={styles.grid}>
        {posts.map((post) => (
          <article key={post.id} className={styles.card}>
            <div className={styles.imageWrapper}>
              <img src={post.image} alt={post.title} className={styles.cardImage} />
              <span className={styles.category}>{post.category}</span>
            </div>
            
            <div className={styles.cardContent}>
              <div className={styles.meta}>
                <span>{post.date}</span>
                <span className={styles.separator}>•</span>
                <span>{post.readTime}</span>
              </div>
              
              <h2 className={styles.cardTitle}>{post.title}</h2>
              <p className={styles.cardExcerpt}>{post.excerpt}</p>
              
              <a href="" className={styles.readMore}>
                Read Article 
                <span className={styles.arrow}>→</span>
              </a>
            </div>
          </article>
        ))}
      </main>
    </div>
  );
};

export default Blog;