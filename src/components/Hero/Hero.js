'use client';
import { motion } from 'framer-motion';
import { Download, Mail, ChevronDown, BookOpen, Award, Users } from 'lucide-react';
import Image from 'next/image';
import styles from './Hero.module.css';

const stats = [
    { icon: <BookOpen size={20} />, value: '5+', label: 'Years Teaching' },
    { icon: <Award size={20} />, value: '10+', label: 'Articles & Blogs' },
    { icon: <Users size={20} />, value: '1000+', label: 'Students Mentored' },
];

const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: 'easeOut' },
});

export default function Hero() {
    return (
        <section id="home" className={styles.hero}>
            {/* Background orbs */}
            <div className={`${styles.orb} ${styles.orb1}`} />
            <div className={`${styles.orb} ${styles.orb2}`} />
            <div className={`${styles.orb} ${styles.orb3}`} />

            {/* Grid overlay */}
            <div className={styles.grid} />

            <div className={`container ${styles.inner}`}>
                {/* Left content */}
                <div className={styles.content}>
                    <motion.div {...fadeUp(0.1)} className={styles.badge}>
                        <span className={styles.badgeDot} />
                        Professor &amp; Researcher
                    </motion.div>

                    <motion.h1 {...fadeUp(0.2)} className={styles.heading}>
                        Prof. <span className={styles.highlight}>Vishwas</span><br />
                        Shukla
                    </motion.h1>

                    <motion.p {...fadeUp(0.35)} className={styles.subheading}>
                        Dedicated educator shaping the next generation of thinkers.
                        Passionate about bridging theory and practice through innovative
                        teaching methodologies and rigorous research.
                    </motion.p>

                    <motion.div {...fadeUp(0.45)} className={styles.actions}>
                        <a href="#contact" className="btn-primary">
                            <Mail size={17} /> Get In Touch
                        </a>
                        <a href="#research" className="btn-secondary">
                            <Download size={17} /> View Research
                        </a>
                    </motion.div>

                    {/* Stats */}
                    <motion.div {...fadeUp(0.55)} className={styles.stats}>
                        {stats.map((s) => (
                            <div key={s.label} className={styles.stat}>
                                <div className={styles.statIcon}>{s.icon}</div>
                                <div>
                                    <div className={styles.statValue}>{s.value}</div>
                                    <div className={styles.statLabel}>{s.label}</div>
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* Right: Avatar card */}
                <motion.div
                    className={styles.avatarWrap}
                    initial={{ opacity: 0, scale: 0.88, x: 60 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
                >
                    <div className={styles.avatarCard}>
                        <div className={styles.avatarRing} />
                        <div className={styles.avatar}>
                            <Image
                                src="/vishwas-photo.png"
                                alt="Prof. Vishwas Shukla"
                                fill
                                style={{ objectFit: 'cover' }}
                                priority
                            />
                        </div>
                        {/* Floating badges */}
                        <div className={`${styles.floatBadge} ${styles.floatBadge1}`}>
                            <Award size={14} /> Academic Excellence
                        </div>
                        <div className={`${styles.floatBadge} ${styles.floatBadge2}`}>
                            <BookOpen size={14} /> PhD Persuing
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Scroll hint */}
            <motion.a
                href="#about"
                className={styles.scroll}
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
            >
                <ChevronDown size={22} />
            </motion.a>
        </section>
    );
}
