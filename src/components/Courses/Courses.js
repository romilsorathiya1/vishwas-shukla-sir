'use client';
import { motion } from 'framer-motion';
import { Clock, BookOpen, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { courses } from '@/data/courses';
import styles from './Courses.module.css';

const colorMap = {
    teal: { bg: 'rgba(0,180,216,0.1)', border: 'rgba(0,180,216,0.25)', text: '#00B4D8' },
    gold: { bg: 'rgba(244,200,66,0.1)', border: 'rgba(244,200,66,0.25)', text: '#F4C842' },
    purple: { bg: 'rgba(165,85,255,0.1)', border: 'rgba(165,85,255,0.25)', text: '#a855ff' },
    green: { bg: 'rgba(34,197,94,0.1)', border: 'rgba(34,197,94,0.25)', text: '#22c55e' },
};

const fadeUp = (i) => ({
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.5, delay: i * 0.08 },
});

export default function Courses() {
    return (
        <section id="courses" className={`section ${styles.courses}`}>
            <div className="container">
                <p className="section-label">Teaching Portfolio</p>
                <h2 className="section-title">
                    Courses <span>Taught</span>
                </h2>
                <div className="divider" />
                <p className="section-desc" style={{ marginBottom: '56px' }}>
                    Currently teaching courses across undergraduate and postgraduate programs — each designed to bridge theory with hands-on practice.
                </p>

                <div className={styles.grid}>
                    {courses.map((c, i) => {
                        const col = colorMap[c.color];
                        return (
                            <motion.div key={c.slug} {...fadeUp(i)} className={`card ${styles.courseCard}`}>
                                <div className={styles.top}>
                                    <span
                                        className={styles.badge}
                                        style={{ background: col.bg, color: col.text, border: `1px solid ${col.border}` }}
                                    >
                                        {c.className}
                                    </span>
                                </div>

                                <h3 className={styles.title}>{c.title}</h3>
                                <p className={styles.desc}>{c.desc}</p>

                                <div className={styles.meta}>
                                    <span className={styles.metaItem}>
                                        <Clock size={14} /> {c.duration}
                                    </span>
                                    <span className={styles.metaItem}>
                                        <BookOpen size={14} /> {c.className}
                                    </span>
                                </div>

                                <Link href={`/courses/${c.slug}`} className={styles.moreBtn}>
                                    View Course <ChevronRight size={15} />
                                </Link>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
