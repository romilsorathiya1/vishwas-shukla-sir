'use client';
import { motion } from 'framer-motion';
import { Code2, Database, Wrench, Lightbulb } from 'lucide-react';
import styles from './Skills.module.css';

const categories = [
    {
        title: 'Languages',
        icon: <Code2 size={24} />,
        skills: [
            'Python',
            'SQL',
            'Java',
            'C',
        ],
    },
    {
        title: 'Libraries & Frameworks',
        icon: <Database size={24} />,
        skills: [
            'NumPy',
            'Pandas',
            'Flask',
            'Django',
            'OpenCV',
            'Matplotlib',
            'NLTK',
        ],
    },
    {
        title: 'Tools',
        icon: <Wrench size={24} />,
        skills: [
            'Git',
            'Docker',
            'Power BI',
        ],
    },
    {
        title: 'Interests',
        icon: <Lightbulb size={24} />,
        skills: [
            'Gen AI',
            'Machine Learning',
            'Federated Learning',
            'Deep Learning',
            'NLP',
            'Blockchain',
            'Web Dev',
            'Finance',
        ],
    },
];

const softSkills = [
];

const fadeUp = (i) => ({
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6, delay: i * 0.1 },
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

                <div className={styles.grid}>
                    {categories.map((cat, i) => (
                        <motion.div key={cat.title} {...fadeUp(i)} className={styles.catCard}>
                            <div className={styles.catHeader}>
                                <div className={styles.iconWrap}>
                                    {cat.icon}
                                </div>
                                <h3 className={styles.catTitle}>{cat.title}</h3>
                            </div>

                            <div className={styles.skillWrap}>
                                {cat.skills.map((s, j) => (
                                    <motion.div
                                        key={s}
                                        className={styles.skillTag}
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.3, delay: i * 0.1 + j * 0.05 }}
                                    >
                                        {s}
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}
