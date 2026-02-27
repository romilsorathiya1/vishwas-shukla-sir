'use client';
import { motion } from 'framer-motion';
import { Clock, Users, Star, ChevronRight } from 'lucide-react';
import styles from './Courses.module.css';

const courses = [
    {
        code: 'EDU 301',
        title: 'Foundations of Educational Philosophy',
        level: 'Undergraduate',
        hours: 48,
        students: 120,
        rating: 4.9,
        color: 'teal',
        desc: 'Explore the philosophical traditions that underpin modern education — from Socrates to Dewey and beyond.',
    },
    {
        code: 'EDU 501',
        title: 'Advanced Curriculum Design',
        level: 'Postgraduate',
        hours: 60,
        students: 45,
        rating: 4.8,
        color: 'gold',
        desc: 'A graduate seminar on constructing rigorous, learner-centered curricula that meet 21st-century demands.',
    },
    {
        code: 'EDU 402',
        title: 'Research Methodology in Education',
        level: 'Undergraduate / PG',
        hours: 56,
        students: 80,
        rating: 4.7,
        color: 'purple',
        desc: 'Qualitative and quantitative research design tailored for educational inquiry and academic writing.',
    },
    {
        code: 'EDU 610',
        title: 'Technology-Enhanced Teaching',
        level: 'Postgraduate',
        hours: 40,
        students: 55,
        rating: 4.9,
        color: 'green',
        desc: 'Practical strategies for integrating EdTech tools — LMS, AI tutors, and blended models — into the classroom.',
    },
    {
        code: 'EDU 211',
        title: 'Classroom Communication & Ethics',
        level: 'Undergraduate',
        hours: 36,
        students: 150,
        rating: 4.6,
        color: 'teal',
        desc: 'Developing effective, ethical communication skills for educators in culturally diverse learning environments.',
    },
    {
        code: 'EDU 702',
        title: 'Doctoral Seminar: Education Policy',
        level: 'Doctoral',
        hours: 72,
        students: 18,
        rating: 5.0,
        color: 'gold',
        desc: 'Critical analysis of national and international education policies and their impact on academic institutions.',
    },
];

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
                    A curated set of courses taught at undergraduate, postgraduate, and doctoral levels —
                    each reflecting my commitment to depth, rigor, and relevance.
                </p>

                <div className={styles.grid}>
                    {courses.map((c, i) => {
                        const col = colorMap[c.color];
                        return (
                            <motion.div key={c.code} {...fadeUp(i)} className={`card ${styles.courseCard}`}>
                                <div className={styles.top}>
                                    <span
                                        className={styles.code}
                                        style={{ background: col.bg, color: col.text, border: `1px solid ${col.border}` }}
                                    >
                                        {c.code}
                                    </span>
                                    <span className={styles.level}>{c.level}</span>
                                </div>

                                <h3 className={styles.title}>{c.title}</h3>
                                <p className={styles.desc}>{c.desc}</p>

                                <div className={styles.stats}>
                                    <span className={styles.stat}><Clock size={13} />{c.hours} hrs</span>
                                    <span className={styles.stat}><Users size={13} />{c.students} students</span>
                                    <span className={`${styles.stat} ${styles.rating}`}>
                                        <Star size={13} fill="currentColor" />{c.rating}
                                    </span>
                                </div>

                                <button className={styles.moreBtn}>
                                    Learn More <ChevronRight size={15} />
                                </button>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
