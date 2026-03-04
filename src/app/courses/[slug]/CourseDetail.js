'use client';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, BookOpen, Users, Download, Play } from 'lucide-react';
import Link from 'next/link';
import styles from './page.module.css';

const colorMap = {
    teal: { bg: 'rgba(0,180,216,0.1)', border: 'rgba(0,180,216,0.25)', text: '#00B4D8' },
    gold: { bg: 'rgba(244,200,66,0.1)', border: 'rgba(244,200,66,0.25)', text: '#F4C842' },
    purple: { bg: 'rgba(165,85,255,0.1)', border: 'rgba(165,85,255,0.25)', text: '#a855ff' },
    green: { bg: 'rgba(34,197,94,0.1)', border: 'rgba(34,197,94,0.25)', text: '#22c55e' },
};

export default function CourseDetail({ course }) {
    const col = colorMap[course.color] || colorMap.teal;

    return (
        <div className={styles.coursePage}>
            <div className="container">
                {/* Header: title left, back right */}
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <h1 className={styles.title}>{course.title}</h1>
                    <Link href="/#courses" className={styles.backLink}>
                        <ArrowLeft size={18} /> Back to Courses
                    </Link>
                </motion.div>

                {/* Video Section */}
                <motion.div
                    className={styles.videoSection}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    <div className={styles.videoWrap}>
                        {course.youtubeId ? (
                            <iframe
                                src={`https://www.youtube.com/embed/${course.youtubeId}`}
                                title={course.title}
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            />
                        ) : (
                            <div className={styles.videoPlaceholder}>
                                <Play size={48} />
                                <p>Video coming soon</p>
                            </div>
                        )}
                    </div>
                </motion.div>

                {/* Info + Sidebar */}
                <motion.div
                    className={styles.infoSection}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                >
                    {/* Description */}
                    <div>
                        <h2 className={styles.descTitle}>About This Course</h2>
                        <p className={styles.descText}>{course.desc}</p>
                    </div>

                    {/* Sidebar */}
                    <div className={styles.sidebar}>
                        <h3 className={styles.sidebarTitle}>Course Details</h3>

                        <div className={styles.detailRow}>
                            <div className={styles.detailIcon}><BookOpen size={16} /></div>
                            <div>
                                <div className={styles.detailLabel}>Class</div>
                                <div className={styles.detailValue}>{course.className}</div>
                            </div>
                        </div>

                        <div className={styles.detailRow}>
                            <div className={styles.detailIcon}><Clock size={16} /></div>
                            <div>
                                <div className={styles.detailLabel}>Duration</div>
                                <div className={styles.detailValue}>{course.duration}</div>
                            </div>
                        </div>

                        <div className={styles.detailRow}>
                            <div className={styles.detailIcon}><Users size={16} /></div>
                            <div>
                                <div className={styles.detailLabel}>Subject</div>
                                <div className={styles.detailValue}>{course.title}</div>
                            </div>
                        </div>

                        {course.materials ? (
                            <a href={course.materials} target="_blank" rel="noopener noreferrer" className={styles.downloadBtn}>
                                <Download size={16} /> Download Materials
                            </a>
                        ) : (
                            <button className={styles.downloadBtn} disabled>
                                <Download size={16} /> Materials Coming Soon
                            </button>
                        )}
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
