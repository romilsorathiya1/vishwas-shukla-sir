'use client';
import { motion } from 'framer-motion';
import { MapPin, Mail, Phone, Languages, Target } from 'lucide-react';
import styles from './About.module.css';

const details = [
    { icon: <MapPin size={16} />, label: 'Location', value: 'Ahmedabad, Gujarat, India' },
    { icon: <Mail size={16} />, label: 'Email', value: 'vishwas.shukla1712@gmail.com' },
    { icon: <Phone size={16} />, label: 'Phone', value: '+91 9409595954' },
    { icon: <Languages size={16} />, label: 'Languages', value: 'Gujarati, Hindi, English' },
    { icon: <Target size={16} />, label: 'Speciality', value: 'AI & ML | Research Interest: LLMs / Federated Learning' },
];

const vals = [
    { title: 'Student-Centric', desc: 'Every lesson is designed with the learner at its core.' },
    { title: 'Research-Driven', desc: 'Continuously advancing knowledge through original research.' },
    { title: 'Lifelong Learning', desc: 'Committed to growing alongside my students and my field.' },
];

const fadeLeft = { initial: { opacity: 0, x: -40 }, whileInView: { opacity: 1, x: 0 }, viewport: { once: true }, transition: { duration: 0.7 } };
const fadeRight = { initial: { opacity: 0, x: 40 }, whileInView: { opacity: 1, x: 0 }, viewport: { once: true }, transition: { duration: 0.7 } };
const fadeUp = (i) => ({ initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6, delay: i * 0.1 } });

export default function About() {
    return (
        <section id="about" className={`section ${styles.about}`}>
            <div className="container">
                <div className={styles.grid}>
                    {/* Left */}
                    <motion.div {...fadeLeft}>
                        <p className="section-label">Who I Am</p>
                        <h2 className="section-title">
                            Shaping Minds,<br /><span>Building Futures</span>
                        </h2>
                        <div className="divider" />
                        <p className={styles.bio}>
                            I am Prof. Vishwas Shukla, an educator with over 15 years of experience
                            in higher academia. My teaching philosophy weaves critical thinking,
                            curiosity, and collaborative inquiry into every lecture — because the
                            best education happens when students stop memorising and start wondering.
                        </p>
                        <p className={styles.bio} style={{ marginTop: '16px' }}>
                            Beyond the classroom, I actively publish research that addresses
                            real-world challenges, mentor graduate scholars, and design curriculum
                            frameworks that stay current with a rapidly changing world.
                        </p>

                        {/* Quick Details */}
                        <div className={styles.details}>
                            {details.map((d) => (
                                <div key={d.label} className={styles.detailRow}>
                                    <span className={styles.detailIcon}>{d.icon}</span>
                                    <span className={styles.detailLabel}>{d.label}:</span>
                                    <span className={styles.detailValue}>{d.value}</span>
                                </div>
                            ))}
                        </div>

                        <a href="#contact" className="btn-primary" style={{ marginTop: '32px', display: 'inline-flex' }}>
                            Let&apos;s Collaborate
                        </a>
                    </motion.div>

                    {/* Right */}
                    <motion.div {...fadeRight} className={styles.right}>
                        {vals.map((v, i) => (
                            <motion.div key={v.title} {...fadeUp(i)} className={`card ${styles.valCard}`}>
                                <div className={styles.valNum}>0{i + 1}</div>
                                <h4 className={styles.valTitle}>{v.title}</h4>
                                <p className={styles.valDesc}>{v.desc}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
