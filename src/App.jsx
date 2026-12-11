import React, { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';

import Sidebar from './components/Sidebar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Certificates from './components/Certificates';
import Stats from './components/Stats';
import Experience from './components/Experience';
import Contact from './components/Contact';
import LoadingScreen from './components/LoadingScreen';
import GitHubStats from './components/GitHubStats';
import CommandPalette from './components/CommandPalette';
import Terminal from './components/Terminal';
import Effects from './components/Effects';
import Toast from './components/Toast';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 1400);

    const handleScroll = () => {
      const maxScroll =
        document.body.scrollHeight - window.innerHeight;

      const scrolled =
        maxScroll > 0 ? window.scrollY / maxScroll : 0;

      const bar = document.getElementById('progress-bar');
      const thumb = document.querySelector('.scroll-thumb');

      if (bar) {
        bar.style.width = `${scrolled * 100}%`;
      }

      if (thumb) {
        thumb.style.height = `${Math.max(30, scrolled * 100)}%`;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div className="app-shell">
      <AnimatePresence mode="wait">
        {isLoading ? <LoadingScreen key="loader" /> : null}
      </AnimatePresence>

      <div id="progress-bar" />

      <div className="scroll-indicator" aria-hidden="true">
        <div className="scroll-line">
          <div className="scroll-thumb" />
        </div>
      </div>

      <div className="ambient-orb orb-left" />
      <div className="ambient-orb orb-right" />

      <Effects />
      <CommandPalette />
      <Terminal />
      <Toast />

      <Sidebar />

      <main className="main-content">
        <Hero />
        <div className="section-divider" />

        <About />
        <div className="section-divider" />

        <Skills />
        <div className="section-divider" />

        <Stats />
        <div className="section-divider" />

        <Experience />
        <div className="section-divider" />

        <Projects />
        <div className="section-divider" />

        <GitHubStats />
        <div className="section-divider" />

        <Certificates />
        <div className="section-divider" />

        <Contact />

        <footer className="site-footer">
          <p>Vedant Vasundekar</p>
          <p>Built with React + Framer Motion </p>
          <p>© 2026</p>
        </footer>
      </main>
    </div>
  );
}

export default App;