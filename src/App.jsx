import React, { useState, useEffect } from 'react';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import ParticleBackground from './components/ParticleBackground';

function App() {
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState('dark');

  // Sync theme with HTML document element class
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.style.backgroundColor = '#08070b';
    } else {
      root.classList.remove('dark');
      root.style.backgroundColor = '#f8fafc';
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <>
      {loading ? (
        <Loader onFinished={() => setLoading(false)} />
      ) : (
        <div className={`min-h-screen text-slate-100 dark:text-slate-100 transition-colors duration-300 ${
          theme === 'dark' ? 'bg-luxury-obsidian bg-mesh-glow' : 'bg-slate-50 bg-mesh-glow-light text-slate-900'
        }`}>
          {/* Custom Cursor Effect */}
          <CustomCursor />

          {/* Floating animated canvas particles background */}
          <ParticleBackground theme={theme} />

          {/* Glassmorphic Navbar */}
          <Navbar theme={theme} toggleTheme={toggleTheme} />

          {/* Main Layout Sections */}
          <main className="relative select-none">
            <Hero />
            <About />
            <Experience />
            <Skills />
            <Projects />
            <Certifications />
            <Testimonials />
            <Contact />
          </main>

          {/* Site Footer */}
          <Footer />
        </div>
      )}
    </>
  );
}

export default App;
