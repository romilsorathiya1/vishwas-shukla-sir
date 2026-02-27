'use client';
import { motion } from 'framer-motion';
import { BookOpen, ExternalLink, Calendar, Tag } from 'lucide-react';
import styles from './Research.module.css';

const publications = [
    {
        title: 'Innovative Pedagogical Frameworks in Indian Higher Education',
        journal: 'Journal of Educational Research',
        year: 2023,
        tags: ['Pedagogy', 'Higher Education', 'India'],
        type: 'Research Article',
    },
    {
        title: 'Critical Thinking and Socratic Methods in Modern Classrooms',
        journal: 'International Journal of Teaching & Learning',
        year: 2022,
        tags: ['Critical Thinking', 'Methodology'],
        type: 'Research Article',
    },
    {
        title: 'Curriculum Design for the 21st-Century Learner',
        journal: 'Asian Education Review',
        year: 2021,
        tags: ['Curriculum', 'Design', 'Innovation'],
        type: 'Book Chapter',
    },
    {
        title: 'Blended Learning Outcomes: A Longitudinal Study',
        journal: 'E-Learning & Digital Media Journal',
        year: 2020,
        tags: ['Blended Learning', 'Technology'],
        type: 'Research Article',
    },
    {
        title: 'Assessment Reforms in Higher Education: Challenges & Prospects',
        journal: 'Higher Education Policy Review',
        year: 2019,
        tags: ['Assessment', 'Policy', 'Reform'],
        type: 'Review Paper',
    },
    {
        title: 'Teacher Competency in Digital Age: A Framework Proposal',
        journal: 'Teaching & Teacher Education',
        year: 2018,
        tags: ['Competency', 'Digital', 'Framework'],
        type: 'Conference Paper',
    },
];

const typeColor = {
    'Research Article': { bg: 'rgba(0,180,216,0.12)', color: '#00B4D8', border: 'rgba(0,180,216,0.25)' },
    'Book Chapter': { bg: 'rgba(244,200,66,0.12)', color: '#F4C842', border: 'rgba(244,200,66,0.25)' },
    'Review Paper': { bg: 'rgba(165,85,255,0.12)', color: '#a855ff', border: 'rgba(165,85,255,0.25)' },
    'Conference Paper': { bg: 'rgba(34,197,94,0.12)', color: '#22c55e', border: 'rgba(34,197,94,0.25)' },
};

const fadeUp = (i) => ({
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.5, delay: i * 0.08 },
});

export default function Research() {
    return (
        <section id="research" className={`section ${styles.research}`}>
            <div className="container">
                <p className="section-label">Academic Output</p>
                <h2 className="section-title">
                    Research & <span>Publications</span>
                </h2>
                <div className="divider" />
                <p className="section-desc" style={{ marginBottom: '56px' }}>
                    A selection of peer-reviewed articles, book chapters, and conference
                    contributions that span pedagogy, curriculum design, and educational technology.
                </p>

                <div className={styles.grid}>
                    {publications.map((pub, i) => {
                        const tc = typeColor[pub.type] || typeColor['Research Article'];
                        return (
                            <motion.div key={pub.title} {...fadeUp(i)} className={`card ${styles.pubCard}`}>
                                <div className={styles.pubTop}>
                                    <div className={styles.pubIcon}>
                                        <BookOpen size={20} />
                                    </div>
                                    <span
                                        className={styles.pubType}
                                        style={{ background: tc.bg, color: tc.color, border: `1px solid ${tc.border}` }}
                                    >
                                        {pub.type}
                                    </span>
                                </div>

                                <h3 className={styles.pubTitle}>{pub.title}</h3>
                                <p className={styles.pubJournal}>{pub.journal}</p>

                                <div className={styles.pubMeta}>
                                    <span className={styles.metaItem}><Calendar size={13} />{pub.year}</span>
                                </div>

                                <div className={styles.tags}>
                                    {pub.tags.map((t) => (
                                        <span key={t} className="tag">{t}</span>
                                    ))}
                                </div>

                                <button className={styles.viewBtn}>
                                    <ExternalLink size={14} /> View Publication
                                </button>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
