'use client';

import AnimatedSection from './AnimatedSection';
import SectionHeading from './SectionHeading';
import styles from './Experience.module.css';

const experiences = [
  {
    role: 'Software Developer',
    company: 'Soliva Technologies',
    client: 'Optival Ltd — Aladdin UI (SaaS Affiliate Marketing Platform)',
    period: 'Dec 2024 – Present',
    highlights: [
      'Developed and maintained a large-scale SaaS platform (1,300+ components) enabling site owners to manage their complete affiliate marketing business.',
      'Architected a drag-and-drop Page Builder with custom Tiptap rich text editor featuring shortcode engine, date formatting, widget rendering, and live content preview.',
      'Built an interactive Business Leader Dashboard (92 components) with high-level KPIs, run-rate tracking, and a custom ad-hoc query builder — fully optimized with a dedicated mobile-responsive layout.',
      'Engineered a Performance Forecaster module with editable financial models, cell-level interactive highlighting, and useMemo optimizations reducing unnecessary re-renders by 40%.',
      'Developed a Trends Analytics Engine (80 components) with metric groupings, drill-down breakdowns, configurable filters, and data visualization using Recharts.',
      'Created a Datastore Query Tool with Monaco-based SQL editor, query execution interface, and tabular results visualization.',
      'Implemented Paid Traffic Management modules for advertising account management across multiple ad platforms.',
      'Managed 40+ Redux Toolkit slices for centralized state management ensuring predictable data flow.',
      'Implemented list virtualization (react-window) and code splitting for performance optimization on large datasets.',
      'Wrote end-to-end tests using Playwright and unit tests with Vitest.',
    ],
  },
];

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <SectionHeading
          title="Experience"
          subtitle="Building enterprise-grade applications at scale"
        />

        <div className={styles.timeline}>
          {experiences.map((exp, i) => (
            <AnimatedSection key={i}>
              <div className={styles.timelineItem}>
                <div className={styles.timelineDot} />
                <div className={`glass-card ${styles.card}`}>
                  <div className={styles.header}>
                    <div>
                      <h3 className={styles.role}>{exp.role}</h3>
                      <p className={styles.company}>
                        {exp.company}
                        <span className={styles.client}> · {exp.client}</span>
                      </p>
                    </div>
                    <span className={styles.period}>{exp.period}</span>
                  </div>
                  <ul className={styles.highlights}>
                    {exp.highlights.map((item, j) => (
                      <AnimatedSection key={j} delay={j * 0.05}>
                        <li className={styles.highlightItem}>
                          <span className={styles.bullet}>▹</span>
                          {item}
                        </li>
                      </AnimatedSection>
                    ))}
                  </ul>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
