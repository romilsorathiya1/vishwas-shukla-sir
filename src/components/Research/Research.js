'use client';
import { motion } from 'framer-motion';
import { BookOpen, ExternalLink, Calendar, Tag } from 'lucide-react';
import styles from './Research.module.css';

const articles = [
    {
        title: 'Understanding Large Language Models (LLMs) from Scratch',
        platform: 'Medium',
        year: 2024,
        tags: ['AI', 'LLMs', 'Deep Learning'],
        type: 'Article',
    },
    {
        title: 'A Guide to Federated Learning for Privacy-Preserving AI',
        platform: 'Tech Blog',
        year: 2024,
        tags: ['Federated Learning', 'Privacy', 'Machine Learning'],
        type: 'Blog Post',
    },
    {
        title: 'Building Efficient AI Models: Best Practices',
        platform: 'Medium',
        year: 2023,
        tags: ['Optimization', 'Model Training'],
        type: 'Article',
    },
    {
        title: 'The Future of AI in Education',
        platform: 'EdTech Review',
        year: 2023,
        tags: ['EdTech', 'AI', 'Future'],
        type: 'Blog Post',
    },
];

const typeColor = {
    'Article': { bg: 'rgba(0,180,216,0.12)', color: '#00B4D8', border: 'rgba(0,180,216,0.25)' },
    'Blog Post': { bg: 'rgba(244,200,66,0.12)', color: '#F4C842', border: 'rgba(244,200,66,0.25)' },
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
                <p className="section-label">Read My Thoughts</p>
                <h2 className="section-title">
                    Articles & <span>Blogs</span>
                </h2>
                <div className="divider" />
                <p className="section-desc" style={{ marginBottom: '56px' }}>
                    A selection of my recent articles and blog posts exploring Artificial Intelligence, Machine Learning, and their real-world applications.
                </p>

                <div className={styles.grid}>
                    {articles.map((art, i) => {
                        const tc = typeColor[art.type] || typeColor['Article'];
                        return (
                            <motion.div key={art.title} {...fadeUp(i)} className={`card ${styles.pubCard}`}>
                                <div className={styles.pubTop}>
                                    <div className={styles.pubIcon}>
                                        <BookOpen size={20} />
                                    </div>
                                    <span
                                        className={styles.pubType}
                                        style={{ background: tc.bg, color: tc.color, border: `1px solid ${tc.border}` }}
                                    >
                                        {art.type}
                                    </span>
                                </div>

                                <h3 className={styles.pubTitle}>{art.title}</h3>
                                <p className={styles.pubJournal}>{art.platform}</p>

                                <div className={styles.pubMeta}>
                                    <span className={styles.metaItem}><Calendar size={13} />{art.year}</span>
                                </div>

                                <div className={styles.tags}>
                                    {art.tags.map((t) => (
                                        <span key={t} className="tag">{t}</span>
                                    ))}
                                </div>

                                <button className={styles.viewBtn}>
                                    <ExternalLink size={14} /> Read More
                                </button>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
