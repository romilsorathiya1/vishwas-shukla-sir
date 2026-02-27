'use client';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';
import styles from './Education.module.css';

const timeline = [
    {
        degree: 'Doctor of Philosophy (Ph.D.)',
        field: 'Education / Subject Specialisation',
        institution: 'University of Excellence, India',
        year: '2008 – 2012',
        location: 'India',
        type: 'Doctoral',
        desc: 'Thesis focused on innovative pedagogical frameworks for higher-education classrooms in India. Awarded with distinction.',
    },
    {
        degree: 'Master of Arts (M.A.)',
        field: 'Specialisation Subject',
        institution: 'Prestigious State University',
        year: '2004 – 2006',
        location: 'India',
        type: 'Postgraduate',
        desc: 'Graduated with first-class honours. Research project on comparative analytical approaches.',
    },
    {
        degree: 'Bachelor of Arts (B.A.)',
        field: 'Core Subject',
        institution: 'Leading Government College',
        year: '2001 – 2004',
        location: 'India',
        type: 'Undergraduate',
        desc: 'University topper. Active participant in academic seminars and inter-college debates.',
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
