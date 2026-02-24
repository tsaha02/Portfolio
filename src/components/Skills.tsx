'use client';

import AnimatedSection from './AnimatedSection';
import SectionHeading from './SectionHeading';
import styles from './Skills.module.css';

const skillCategories = [
  {
    title: 'Languages',
    icon: '💻',
    skills: ['JavaScript (ES6+)', 'TypeScript', 'Python', 'HTML5', 'CSS3', 'SQL'],
  },
  {
    title: 'Frontend',
    icon: '🎨',
    skills: [
      'React 18', 'Next.js 14', 'Redux Toolkit', 'Material UI', 'React Flow',
      'Styled Components', 'TailwindCSS', 'Vite', 'Tiptap Editor',
      'Monaco Editor', 'Recharts', 'Framer Motion', 'React Router',
    ],
  },
  {
    title: 'Backend',
    icon: '⚙️',
    skills: [
      'Node.js', 'Express.js', 'Python', 'Django', 'Django REST Framework',
      'RESTful APIs', 'WebSockets', 'BullMQ',
    ],
  },
  {
    title: 'AI / ML',
    icon: '🤖',
    skills: [
      'LangChain', 'OpenAI API', 'Prompt Engineering', 'RAG',
      'AI Agents', 'LLM Integration', 'Structured Output Parsing',
    ],
  },
  {
    title: 'Databases',
    icon: '🗄️',
    skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis'],
  },
  {
    title: 'DevOps & Tools',
    icon: '🔧',
    skills: ['Git', 'Docker', 'Bitbucket Pipelines', 'CI/CD', 'Sentry', 'Playwright', 'Vitest', 'Nginx'],
  },
  {
    title: 'Concepts',
    icon: '🧠',
    skills: [
      'Data Structures & Algorithms', 'System Design', 'Distributed Systems',
      'Event-Driven Architecture', 'Agile/Scrum', 'Performance Optimization',
      'Virtualization', 'SEO',
    ],
  },
];

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <SectionHeading
          title="Skills & Technologies"
          subtitle="A comprehensive toolkit for building modern web applications"
        />

        <div className={styles.grid}>
          {skillCategories.map((category, i) => (
            <AnimatedSection key={category.title} delay={i * 0.08}>
              <div className={`glass-card ${styles.card}`}>
                <div className={styles.cardHeader}>
                  <span className={styles.icon}>{category.icon}</span>
                  <h3 className={styles.categoryTitle}>{category.title}</h3>
                </div>
                <div className={styles.pills}>
                  {category.skills.map((skill) => (
                    <span key={skill} className={styles.pill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
