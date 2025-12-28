import Head from 'next/head';
import { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Experience from '@/components/Experience';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import LiquidCursor from '@/components/LiquidCursor';

export default function Home() {
  useEffect(() => {
    // Add smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <>
      <Head>
        <title>Makwana Rohan - Full Stack Developer | Premium Portfolio</title>
        <meta
          name="description"
          content="Premium personal portfolio website showcasing my work, skills, and experience as a Full Stack Developer"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="relative">
        {/* Liquid Cursor Effect - Optional, can be disabled if too distracting */}
        {/* <LiquidCursor /> */}
        
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
        <Footer />
      </main>
    </>
  );
}

