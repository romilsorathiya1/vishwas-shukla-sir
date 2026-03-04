'use client';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';
import styles from './Education.module.css';

const timeline = [
    {
        degree: 'PhD.',
        field: 'Artificial Intelligence and Machine Learning',
        institution: 'FCAIT, GLS University',
        year: 'Pursuing from 2026',
        location: '',
        type: 'Doctoral',
        desc: '',
    },
    {
        degree: 'M.S.',
        field: 'Artificial Intelligence and Machine Learning',
        institution: 'SESTECH, Gujarat University',
        year: '2025',
        location: 'CGPA: 7.7',
        type: 'Postgraduate',
        desc: 'Graduated with a CGPA of 7.7.',
    },
    {
        degree: 'B.S.',
        field: 'Artificial Intelligence and Machine Learning',
        institution: 'SESTECH, Gujarat University',
        year: '2023',
        location: 'CGPA: 7.4',
        type: 'Undergraduate',
        desc: 'Graduated with a CGPA of 7.4.',
    },
    {
        degree: '12th Commerce',
        field: 'Commerce',
        institution: 'Divine Life School, Gujarat Board',
        year: '2020',
        location: '74%',
        type: 'Higher Secondary',
        desc: 'Passed with 74%.',
    },
    {
        degree: '10th',
        field: 'General',
        institution: 'Divine Life School, Gujarat Board',
        year: '2018',
        location: '78%',
        type: 'Secondary',
        desc: 'Passed with 78%.',
    },
];

const fadeUp = (i) => ({
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6, delay: i * 0.12 },
});

export default function Education() {
    return (
        <section id="education" className={`section ${styles.education}`}>
            <div className="container">
                <p className="section-label">Academic Background</p>
                <h2 className="section-title">
                    Educational <span>Journey</span>
                </h2>
                <div className="divider" />

                <div className={styles.timeline}>
                    {timeline.map((item, i) => (
                        <motion.div key={item.degree} {...fadeUp(i)} className={styles.item}>
                            {/* Left: line + dot */}
                            <div className={styles.lineBlock}>
                                <div className={styles.dot} />
                                {i < timeline.length - 1 && <div className={styles.line} />}
                            </div>

                            {/* Right: card */}
                            <div className={`card ${styles.card}`}>
                                <div className={styles.header}>
                                    <div className={styles.iconWrap}>
                                        <GraduationCap size={22} />
                                    </div>
                                    <div>
                                        <span className="tag-gold tag" style={{ marginBottom: '8px' }}>{item.type}</span>
                                        <h3 className={styles.degree}>{item.degree}</h3>
                                        <p className={styles.field}>{item.field}</p>
                                    </div>
                                </div>

                                <p className={styles.desc}>{item.desc}</p>

                                <div className={styles.meta}>
                                    <span className={styles.metaItem}>
                                        <MapPin size={13} /> {item.institution}
                                    </span>
                                    <span className={styles.metaItem}>
                                        <Calendar size={13} /> {item.year}
                                    </span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
