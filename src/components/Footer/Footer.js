'use client';
import { GraduationCap, Heart, ArrowUp } from 'lucide-react';
import styles from './Footer.module.css';

const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Education', href: '#education' },
    { label: 'Research', href: '#research' },
    { label: 'Courses', href: '#courses' },
    { label: 'Contact', href: '#contact' },
];

export default function Footer() {
    const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.inner}`}>
                {/* Brand */}
                <div className={styles.brand}>
                    <div className={styles.logoRow}>
                        <div className={styles.logoIcon}><GraduationCap size={20} /></div>
                        <span className={styles.logoText}>Prof. Vishwas Shukla</span>
                    </div>
                    <p className={styles.tagline}>
                        Educator · Researcher · Mentor<br />
                        Inspiring minds, one lecture at a time.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h4 className={styles.colTitle}>Quick Links</h4>
                    <ul className={styles.linkList}>
                        {quickLinks.map((l) => (
                            <li key={l.href}>
                                <a href={l.href} className={styles.footLink}>{l.label}</a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Contact snapshot */}
                <div>
                    <h4 className={styles.colTitle}>Contact</h4>
                    <div className={styles.contactInfo}>
                        <p className={styles.contactItem}>vishwas.shukla@edu.in</p>
                        <p className={styles.contactItem}>+91 98XXXXXXXX</p>
                        <p className={styles.contactItem}>India</p>
                    </div>
                </div>
            </div>

            <div className={styles.bottom}>
                <p className={styles.copy}>
                    © {new Date().getFullYear()} Prof. Vishwas Shukla. Made with{' '}
                    <Heart size={13} fill="currentColor" className={styles.heart} /> All rights reserved.
                </p>
                <button onClick={scrollTop} className={styles.topBtn} title="Back to top">
                    <ArrowUp size={16} />
                </button>
            </div>
        </footer>
    );
}
