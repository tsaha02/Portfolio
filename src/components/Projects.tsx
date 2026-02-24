'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedSection from './AnimatedSection';
import SectionHeading from './SectionHeading';
import styles from './Projects.module.css';

const projects = [
  {
    title: 'FlowForge',
    tagline: 'Visual Workflow Orchestration Engine',
    description:
      'A full-stack workflow automation platform enabling users to visually design, execute, and monitor complex business workflows through a drag-and-drop DAG editor.',
    techStack: [
      'Next.js 14', 'Express.js', 'LangChain', 'OpenAI', 'React Flow',
      'PostgreSQL', 'Redis', 'BullMQ', 'WebSockets', 'Docker',
    ],
    features: [
      'Visual DAG canvas with drag-and-drop node placement, edge connections, conditional branching, parallel execution paths, minimap navigation, and full undo/redo history.',
      'DAG execution engine with topological sort-based dependency resolution, parallel branch execution, error handling with configurable retry policies, and timeout management.',
      'Distributed task processing using BullMQ job queues with Redis, supporting concurrent worker execution, dead-letter queues, and priority-based scheduling.',
      'Real-time execution monitoring via WebSocket channels with per-node log streaming, live status updates, and visual node state transitions.',
      'AI-powered workflow nodes using LangChain and OpenAI for intelligent data transformation, text classification, content summarization, and natural language-to-action conversion.',
      '10+ configurable node types including HTTP Request, Email, Database Query, AI/LLM, Delay/Timer, Conditional Branch, Webhook Trigger, and Data Transform.',
      'Cron-based scheduling, webhook trigger system with signature verification, and encrypted credential vault for secure API key management.',
      'Execution history & replay system storing full traces with ability to inspect, debug, and re-execute workflows from any failed node.',
      'PostgreSQL schema with multi-tenant isolation, RBAC permissions, and optimized indexing.',
    ],
    gradient: 'linear-gradient(135deg, #4f8aff 0%, #a855f7 100%)',
  },
  {
    title: 'Aladdin UI',
    tagline: 'Enterprise SaaS Platform',
    description:
      'A large-scale SaaS affiliate marketing platform with 1,300+ components, featuring page builders, analytics dashboards, forecasters, and paid traffic management.',
    techStack: [
      'React 18', 'TypeScript', 'Redux Toolkit', 'Material UI', 'Recharts',
      'Monaco Editor', 'Tiptap', 'Playwright', 'Vitest', 'Vite',
    ],
    features: [
      'Drag-and-drop Page Builder with custom rich text editor and live content preview.',
      'Business Leader Dashboard with 92 components, KPIs, and ad-hoc query builder.',
      'Performance Forecaster with editable financial models and 40% render reduction.',
      'Trends Analytics Engine with metric groupings and real-time performance tracking.',
      'Datastore Query Tool with Monaco-based SQL editor.',
      'Managed 40+ Redux Toolkit slices for centralized state management.',
    ],
    gradient: 'linear-gradient(135deg, #22d3ee 0%, #4f8aff 100%)',
  },
];

export default function Projects() {
  const [expandedProject, setExpandedProject] = useState<number | null>(null);

  return (
    <section className="section" id="projects">
      <div className="container">
        <SectionHeading
          title="Featured Projects"
          subtitle="Real-world applications showcasing full-stack expertise"
        />

        <div className={styles.projectsGrid}>
          {projects.map((project, i) => (
            <AnimatedSection key={project.title} delay={i * 0.15}>
              <div className={`glass-card ${styles.projectCard}`}>
                {/* Gradient accent bar */}
                <div
                  className={styles.accentBar}
                  style={{ background: project.gradient }}
                />

                <div className={styles.cardContent}>
                  <div className={styles.titleRow}>
                    <div>
                      <h3 className={styles.projectTitle}>{project.title}</h3>
                      <p className={styles.tagline}>{project.tagline}</p>
                    </div>
                  </div>

                  <p className={styles.description}>{project.description}</p>

                  {/* Tech stack pills */}
                  <div className={styles.techStack}>
                    {project.techStack.map((tech) => (
                      <span key={tech} className={styles.techPill}>
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Features */}
                  <div className={styles.features}>
                    <button
                      className={styles.toggleBtn}
                      onClick={() =>
                        setExpandedProject(expandedProject === i ? null : i)
                      }
                    >
                      <span>{expandedProject === i ? 'Hide' : 'Show'} Key Features</span>
                      <motion.svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        animate={{ rotate: expandedProject === i ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <path d="M6 9l6 6 6-6" />
                      </motion.svg>
                    </button>

                    <AnimatePresence>
                      {expandedProject === i && (
                        <motion.ul
                          className={styles.featureList}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        >
                          {project.features.map((feat, j) => (
                            <motion.li
                              key={j}
                              className={styles.featureItem}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: j * 0.05 }}
                            >
                              <span className={styles.featureBullet}>▹</span>
                              {feat}
                            </motion.li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
