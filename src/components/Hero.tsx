'use client';

import { motion } from 'framer-motion';
import styles from './Hero.module.css';

const floatingIcons = [
  { icon: '⚛️', x: '10%', y: '20%', delay: 0 },
  { icon: '🟦', x: '85%', y: '15%', delay: 0.3 },
  { icon: '🐍', x: '5%', y: '70%', delay: 0.6 },
  { icon: '🤖', x: '90%', y: '65%', delay: 0.9 },
  { icon: '🗄️', x: '75%', y: '80%', delay: 1.2 },
  { icon: '🔗', x: '20%', y: '85%', delay: 0.4 },
];

export default function Hero() {
  return (
    <section className={styles.hero} id="hero">
      {/* Animated gradient orbs */}
      <div className={styles.orb1} />
      <div className={styles.orb2} />
      <div className={styles.orb3} />

      {/* Floating tech icons */}
      {floatingIcons.map((item, i) => (
        <motion.span
          key={i}
          className={styles.floatingIcon}
          style={{ left: item.x, top: item.y }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 0.4, scale: 1 }}
          transition={{ duration: 0.8, delay: 1 + item.delay }}
        >
          <motion.span
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            {item.icon}
          </motion.span>
        </motion.span>
      ))}

      <div className={`container ${styles.content}`}>
        <motion.div
          className={styles.badge}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <span className={styles.badgeDot} />
          Available for opportunities
        </motion.div>

        <motion.h1
          className={styles.title}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          Hi, I&apos;m{' '}
          <span className="gradient-text">Tanmoy Saha</span>
        </motion.h1>

        <motion.p
          className={styles.subtitle}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
        >
          Full-Stack Developer crafting scalable web applications with{' '}
          <span className={styles.highlight}>React</span>,{' '}
          <span className={styles.highlight}>TypeScript</span>,{' '}
          <span className={styles.highlight}>Next.js</span> &{' '}
          <span className={styles.highlight}>AI/LLM</span> integrations
        </motion.p>

        <motion.div
          className={styles.ctas}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
        >
          <a href="#projects" className="btn btn-primary">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
              <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
            </svg>
            View My Work
          </a>
          <a href="#contact" className="btn btn-outline">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
            Get In Touch
          </a>
        </motion.div>

        <motion.div
          className={styles.scrollIndicator}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--text-muted)' }}>
              <path d="M12 5v14M19 12l-7 7-7-7" />
            </svg>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
