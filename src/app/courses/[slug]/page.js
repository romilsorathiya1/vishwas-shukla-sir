import { courses } from '@/data/courses';
import CourseDetail from './CourseDetail';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
    return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const course = courses.find((c) => c.slug === slug);
    if (!course) return { title: 'Course Not Found' };
    return { title: `${course.title} — Vishwas Shukla` };
}

export default async function CoursePage({ params }) {
    const { slug } = await params;
    const course = courses.find((c) => c.slug === slug);
    if (!course) notFound();

    return <CourseDetail course={course} />;
}
