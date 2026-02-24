'use client';

import AnimatedSection from './AnimatedSection';
import SectionHeading from './SectionHeading';
import styles from './About.module.css';

const stats = [
  { value: '1,300+', label: 'Components Built' },
  { value: '40+', label: 'Redux Slices' },
  { value: '92', label: 'Dashboard Components' },
  { value: '40%', label: 'Render Reduction' },
];

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <SectionHeading
          title="About Me"
          subtitle="Turning complex problems into elegant, scalable solutions"
        />

        <AnimatedSection>
          <div className={styles.grid}>
            <div className={styles.textCol}>
              <p className={styles.paragraph}>
                I&apos;m a <strong>Full-Stack Developer</strong> with hands-on experience building
                large-scale SaaS applications. I specialize in <strong>React, TypeScript,
                Next.js, and Python/Django</strong>, with a strong focus on building performant,
                scalable web applications.
              </p>
              <p className={styles.paragraph}>
                Currently, I&apos;m working on a <strong>1,300+ component SaaS platform</strong> for
                affiliate marketing, where I&apos;ve architected features like drag-and-drop page builders,
                real-time analytics dashboards, workflow orchestration engines, and AI-integrated systems.
              </p>
              <p className={styles.paragraph}>
                I&apos;m passionate about <strong>AI/LLM integrations</strong> using LangChain and OpenAI,
                and I bring a strong foundation in <strong>data structures, algorithms</strong>, and
                distributed system design to every project I work on.
              </p>
            </div>

            <div className={styles.statsGrid}>
              {stats.map((stat, i) => (
                <AnimatedSection key={stat.label} delay={i * 0.1}>
                  <div className={`glass-card ${styles.statCard}`}>
                    <span className={`gradient-text ${styles.statValue}`}>{stat.value}</span>
                    <span className={styles.statLabel}>{stat.label}</span>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
