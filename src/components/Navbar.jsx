import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { Linkedin, Github } from './BrandIcons';

export default function Navbar({ theme, toggleTheme }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Background blur transition
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Scroll progress indicator
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress(window.scrollY / totalScroll);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          scrolled
            ? 'glass-panel border-b border-white/[0.08] py-3'
            : 'bg-transparent py-5'
        }`}
      >
        {/* Scroll Progress Bar */}
        <div className="absolute top-0 left-0 w-full h-[3px] bg-white/5 pointer-events-none">
          <motion.div
            className="h-full bg-gradient-to-r from-luxury-violet via-luxury-purple to-luxury-rose"
            style={{ scaleX: scrollProgress, transformOrigin: 'left' }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          {/* Logo Brand */}
          <a
            href="#home"
            className="text-display text-xl font-bold tracking-tight text-gradient-luxury relative flex items-center gap-2 group"
          >
            <span>M</span>
            <span className="w-1.5 h-1.5 rounded-full bg-luxury-rose group-hover:scale-150 transition-transform duration-300" />
            <span className="hidden sm:inline">PARIHAR</span>
          </a>

          {/* Desktop Navigation links */}
          <nav className="hidden md:flex items-center gap-8 font-medium text-sm text-slate-300 dark:text-slate-300">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-white transition-colors duration-200 relative group py-2"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-luxury-violet to-luxury-rose group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </nav>

          {/* Actions: Theme Toggle, Socials, Mobile Menu */}
          <div className="flex items-center gap-4">
            {/* Social Icons Desktop */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href="https://www.linkedin.com/in/manish-parihar-555174186/"
                target="_blank"
                rel="noreferrer"
                className="p-2 text-slate-400 hover:text-white transition-colors glass-panel rounded-full hover:scale-110 duration-200"
              >
                <Linkedin size={16} />
              </a>
              <a
                href="https://github.com/Manish5000"
                target="_blank"
                rel="noreferrer"
                className="p-2 text-slate-400 hover:text-white transition-colors glass-panel rounded-full hover:scale-110 duration-200"
              >
                <Github size={16} />
              </a>
            </div>

            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 text-slate-400 hover:text-white transition-colors glass-panel rounded-full hover:rotate-12 duration-300"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 text-slate-400 hover:text-white transition-colors glass-panel rounded-full"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden glass-panel border-t border-white/[0.08] absolute top-full left-0 w-full overflow-hidden"
            >
              <div className="flex flex-col px-6 py-8 gap-5">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-lg font-medium text-slate-300 hover:text-white hover:pl-2 transition-all duration-200"
                  >
                    {link.name}
                  </a>
                ))}
                {/* Social links in mobile menu */}
                <div className="flex gap-4 mt-4 border-t border-white/5 pt-4">
                  <a
                    href="https://www.linkedin.com/in/manish-parihar-555174186/"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-sm text-slate-400 hover:text-white"
                  >
                    <Linkedin size={18} /> LinkedIn
                  </a>
                  <a
                    href="https://github.com/Manish5000"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-sm text-slate-400 hover:text-white"
                  >
                    <Github size={18} /> GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
