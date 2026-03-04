'use client';
import { motion } from 'framer-motion';
import { ChevronRight, Volume2, Camera, TrendingUp, Home, Shield } from 'lucide-react';
import styles from './Projects.module.css';

const projects = [
    {
        title: 'Image Speaks',
        type: 'AI / Audio',
        color: 'teal',
        icon: Volume2,
        desc: 'AI-based image captioning system with audio narration.',
    },
    {
        title: 'Helmet Detection',
        type: 'Computer Vision',
        color: 'gold',
        icon: Camera,
        desc: 'Real-time helmet detection in images, videos, and live feed.',
    },
    {
        title: 'Stock Recommendation & Price Prediction',
        type: 'Machine Learning',
        color: 'purple',
        icon: TrendingUp,
        desc: 'ML-based stock analysis and prediction with buy/sell recommendations.',
    },
    {
        title: 'House Price Prediction',
        type: 'Data Science',
        color: 'green',
        icon: Home,
        desc: 'Predicting house prices using regression models.',
    },
    {
        title: 'Securi Docs',
        type: 'Web Security',
        color: 'teal',
        icon: Shield,
        desc: 'Secure document-sharing platform with authentication using Django Framework.',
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

export default function Projects() {
    return (
        <section id="projects" className={`section ${styles.projects}`}>
            <div className="container">
                <p className="section-label">My Work</p>
                <h2 className="section-title">
                    Featured <span>Projects</span>
                </h2>
                <div className="divider" />
                <p className="section-desc" style={{ marginBottom: '56px' }}>
                    A collection of practical solutions spanning machine learning, computer vision, and secure web applications.
                </p>

                <div className={styles.grid}>
                    {projects.map((p, i) => {
                        const col = colorMap[p.color];
                        return (
                            <motion.div key={p.title} {...fadeUp(i)} className={`card ${styles.projectCard}`}>
                                <div className={styles.top}>
                                    <p.icon size={24} color={col.text} />
                                    <span
                                        className={styles.type}
                                        style={{ background: col.bg, color: col.text, border: `1px solid ${col.border}` }}
                                    >
                                        {p.type}
                                    </span>
                                </div>

                                <h3 className={styles.title}>{p.title}</h3>
                                <p className={styles.desc}>{p.desc}</p>

                                <button className={styles.moreBtn}>
                                    View Project <ChevronRight size={15} />
                                </button>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
