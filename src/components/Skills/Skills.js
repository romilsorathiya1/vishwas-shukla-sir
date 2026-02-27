'use client';
import { motion } from 'framer-motion';
import styles from './Skills.module.css';

const categories = [
    {
        title: 'Teaching & Pedagogy',
        icon: '🎓',
        skills: [
            { name: 'Curriculum Design', level: 95 },
            { name: 'Lecture Delivery', level: 98 },
            { name: 'Student Assessment', level: 90 },
            { name: 'Blended Learning', level: 85 },
        ],
    },
    {
        title: 'Research Competencies',
        icon: '🔬',
        skills: [
            { name: 'Qualitative Research', level: 92 },
            { name: 'Academic Writing', level: 96 },
            { name: 'Data Analysis', level: 80 },
            { name: 'Grant Proposal Writing', level: 82 },
        ],
    },
    {
        title: 'Leadership & Mentoring',
        icon: '🤝',
        skills: [
            { name: 'Faculty Mentoring', level: 90 },
            { name: 'Department Coordination', level: 88 },
            { name: 'Workshop Facilitation', level: 93 },
            { name: 'Community Outreach', level: 78 },
        ],
    },
    {
        title: 'Technology & Tools',
        icon: '💻',
        skills: [
            { name: 'LMS Platforms (Moodle)', level: 85 },
            { name: 'Presentation Software', level: 95 },
            { name: 'SPSS / Research Tools', level: 75 },
            { name: 'Video Lectures / MOOC', level: 80 },
        ],
    },
];

const softSkills = [
    'Critical Thinking', 'Empathy', 'Communication', 'Time Management',
    'Leadership', 'Adaptability', 'Problem Solving', 'Collaboration',
    'Creativity', 'Cross-cultural Awareness',
];

const fadeUp = (i) => ({
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.55, delay: i * 0.1 },
});

export default function Skills() {
    return (
        <section id="skills" className={`section ${styles.skills}`}>
            <div className="container">
                <p className="section-label">Expertise</p>
                <h2 className="section-title">
                    Skills & <span>Competencies</span>
                </h2>
                <div className="divider" />

                {/* Skill bars */}
                <div className={styles.grid}>
                    {categories.map((cat, i) => (
                        <motion.div key={cat.title} {...fadeUp(i)} className={`card ${styles.catCard}`}>
                            <div className={styles.catHeader}>
                                <span className={styles.catEmoji}>{cat.icon}</span>
                                <h3 className={styles.catTitle}>{cat.title}</h3>
                            </div>
                            <div className={styles.bars}>
                                {cat.skills.map((s, j) => (
                                    <div key={s.name} className={styles.barItem}>
                                        <div className={styles.barLabel}>
                                            <span>{s.name}</span>
                                            <span className={styles.barPct}>{s.level}%</span>
                                        </div>
                                        <div className={styles.barTrack}>
                                            <motion.div
                                                className={styles.barFill}
                                                initial={{ width: 0 }}
                                                whileInView={{ width: `${s.level}%` }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 1.0, delay: i * 0.1 + j * 0.05, ease: 'easeOut' }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Soft skills */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className={styles.softWrap}
                >
                    <h3 className={styles.softTitle}>Soft Skills</h3>
                    <div className={styles.softGrid}>
                        {softSkills.map((s) => (
                            <span key={s} className={`tag ${styles.softTag}`}>{s}</span>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
