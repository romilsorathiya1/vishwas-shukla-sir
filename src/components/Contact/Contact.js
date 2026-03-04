'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle, Linkedin, Twitter, Globe } from 'lucide-react';
import styles from './Contact.module.css';

const contactInfo = [
    { icon: <Mail size={20} />, label: 'Email', value: 'vishwas.shukla1712@gmail.com', href: 'mailto:vishwas.shukla1712@gmail.com' },
    { icon: <Phone size={20} />, label: 'Phone', value: '+91 9409595954', href: 'tel:+919409595954' },
    { icon: <MapPin size={20} />, label: 'Location', value: 'Ahmedabad, Gujarat, India', href: '#' },
];

const socials = [
    { icon: <Linkedin size={18} />, label: 'LinkedIn', href: '#' },
    { icon: <Twitter size={18} />, label: 'Twitter', href: '#' },
    { icon: <Globe size={18} />, label: 'Website', href: '#' },
];

export default function Contact() {
    const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
    const [sent, setSent] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        await new Promise((r) => setTimeout(r, 1400));
        setLoading(false);
        setSent(true);
    };

    return (
        <section id="contact" className={`section ${styles.contact}`}>
            <div className="container">
                <p className="section-label">Get In Touch</p>
                <h2 className="section-title">
                    Let&apos;s <span>Connect</span>
                </h2>
                <div className="divider" />

                <div className={styles.grid}>
                    {/* Left info panel */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        <p className={styles.intro}>
                            Whether you are a student, fellow researcher, academic institution, or
                            collaborator, I&apos;d love to hear from you. Let&apos;s build something meaningful together.
                        </p>

                        <div className={styles.infoList}>
                            {contactInfo.map((c) => (
                                <a key={c.label} href={c.href} className={styles.infoItem}>
                                    <div className={styles.infoIcon}>{c.icon}</div>
                                    <div>
                                        <div className={styles.infoLabel}>{c.label}</div>
                                        <div className={styles.infoValue}>{c.value}</div>
                                    </div>
                                </a>
                            ))}
                        </div>

                        <div className={styles.socials}>
                            {socials.map((s) => (
                                <a key={s.label} href={s.href} className={styles.socialBtn} title={s.label}>
                                    {s.icon}
                                </a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        {sent ? (
                            <div className={`card ${styles.successCard}`}>
                                <CheckCircle size={52} color="#22c55e" />
                                <h3>Message Sent!</h3>
                                <p>Thank you for reaching out. I will get back to you within 24–48 hours.</p>
                                <button className="btn-primary" onClick={() => { setSent(false); setForm({ name: '', email: '', subject: '', message: '' }); }}>
                                    Send Another
                                </button>
                            </div>
                        ) : (
                            <form className={`card ${styles.form}`} onSubmit={handleSubmit}>
                                <div className={styles.row}>
                                    <div className={styles.field}>
                                        <label className={styles.label}>Your Name</label>
                                        <input
                                            className={styles.input}
                                            type="text"
                                            name="name"
                                            placeholder="e.g. Rahul Sharma"
                                            value={form.name}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div className={styles.field}>
                                        <label className={styles.label}>Email Address</label>
                                        <input
                                            className={styles.input}
                                            type="email"
                                            name="email"
                                            placeholder="you@example.com"
                                            value={form.email}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className={styles.field}>
                                    <label className={styles.label}>Subject</label>
                                    <input
                                        className={styles.input}
                                        type="text"
                                        name="subject"
                                        placeholder="e.g. Research Collaboration"
                                        value={form.subject}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className={styles.field}>
                                    <label className={styles.label}>Message</label>
                                    <textarea
                                        className={`${styles.input} ${styles.textarea}`}
                                        name="message"
                                        placeholder="Tell me about your project or query..."
                                        value={form.message}
                                        onChange={handleChange}
                                        rows={5}
                                        required
                                    />
                                </div>

                                <button type="submit" className={`btn-primary ${styles.submitBtn}`} disabled={loading}>
                                    {loading ? (
                                        <span className={styles.spinner} />
                                    ) : (
                                        <><Send size={16} /> Send Message</>
                                    )}
                                </button>
                            </form>
                        )}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
