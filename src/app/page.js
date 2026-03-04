import Navbar from '@/components/Navbar/Navbar';
import Hero from '@/components/Hero/Hero';
import About from '@/components/About/About';
import Education from '@/components/Education/Education';
import Research from '@/components/Research/Research';
import Courses from '@/components/Courses/Courses';
import Projects from '@/components/Projects/Projects';
import Skills from '@/components/Skills/Skills';
import Contact from '@/components/Contact/Contact';
import Footer from '@/components/Footer/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Education />
        <Research />
        <Courses />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
