'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, GraduationCap, Sun, Moon } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import styles from './Navbar.module.css';

const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Education', href: '#education' },
    { label: 'Articles', href: '#research' },
    { label: 'Courses', href: '#courses' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [active, setActive] = useState('home');
    const [menuOpen, setMenuOpen] = useState(false);
    const { theme, toggleTheme } = useTheme();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <motion.nav
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}
        >
            <div className={`container ${styles.inner}`}>
                {/* Logo */}
                <a href="#home" className={styles.logo}>
                    <div className={styles.logoIcon}>
                        <GraduationCap size={20} />
                    </div>
                    <span>
                        Vishwas <strong>Shukla</strong>
                    </span>
                </a>

                {/* Desktop Links */}
                <ul className={styles.links}>
                    {navLinks.map((l) => (
                        <li key={l.href}>
                            <a
                                href={l.href}
                                className={`${styles.link} ${active === l.href.slice(1) ? styles.linkActive : ''}`}
                                onClick={() => { setActive(l.href.slice(1)); setMenuOpen(false); }}
                            >
                                {l.label}
                            </a>
                        </li>
                    ))}
                </ul>

                {/* Theme Toggle */}
                <button
                    className={styles.themeToggle}
                    onClick={toggleTheme}
                    aria-label="Toggle theme"
                >
                    {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                </button>

                {/* CTA Button */}
                <a href="#contact" className={`btn-primary ${styles.cta}`}>
                    Contact
                </a>

                {/* Mobile Toggle */}
                <button className={styles.toggle} onClick={() => setMenuOpen((p) => !p)} aria-label="menu">
                    {menuOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        className={styles.mobileMenu}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        {navLinks.map((l) => (
                            <a
                                key={l.href}
                                href={l.href}
                                className={styles.mobileLink}
                                onClick={() => setMenuOpen(false)}
                            >
                                {l.label}
                            </a>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}

