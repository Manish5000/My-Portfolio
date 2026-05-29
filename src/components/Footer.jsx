import React from 'react';
import { Mail, ArrowUp } from 'lucide-react';
import { Linkedin, Github } from './BrandIcons';

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 border-t border-white/5 bg-luxury-obsidian relative z-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row md:justify-between md:items-center gap-8">
        
        {/* Left: Branding */}
        <div className="flex flex-col items-start text-left">
          <a
            href="#home"
            className="text-display text-lg font-bold tracking-tight text-gradient-luxury relative flex items-center gap-1.5"
          >
            <span>M. PARIHAR</span>
            <span className="w-1.5 h-1.5 rounded-full bg-luxury-rose" />
          </a>
          <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase mt-1">
            CREATING STUNNING CROSS-PLATFORM APPS
          </span>
        </div>

        {/* Center: Navigation Links */}
        <div className="flex flex-wrap gap-6 text-sm font-medium text-slate-400">
          <a href="#home" className="hover:text-white transition-colors">Home</a>
          <a href="#about" className="hover:text-white transition-colors">About</a>
          <a href="#experience" className="hover:text-white transition-colors">Experience</a>
          <a href="#skills" className="hover:text-white transition-colors">Skills</a>
          <a href="#projects" className="hover:text-white transition-colors">Projects</a>
          <a href="#contact" className="hover:text-white transition-colors">Contact</a>
        </div>

        {/* Right: Social & Back to Top */}
        <div className="flex items-center gap-4">
          {/* Socials */}
          <div className="flex gap-2">
            <a
              href="https://www.linkedin.com/in/manish-parihar-555174186/"
              target="_blank"
              rel="noreferrer"
              className="p-2 text-slate-400 hover:text-white transition-colors glass-panel rounded-full"
            >
              <Linkedin size={14} />
            </a>
            <a
              href="https://github.com/Manish5000"
              target="_blank"
              rel="noreferrer"
              className="p-2 text-slate-400 hover:text-white transition-colors glass-panel rounded-full"
            >
              <Github size={14} />
            </a>
            <a
              href="mailto:pariharmanish5000@gmail.com"
              className="p-2 text-slate-400 hover:text-white transition-colors glass-panel rounded-full"
            >
              <Mail size={14} />
            </a>
          </div>

          {/* Back to top button */}
          <button
            onClick={handleScrollToTop}
            className="p-2 text-slate-400 hover:text-white transition-colors glass-panel rounded-full hover:bg-white/5 border border-white/10"
            aria-label="Back to Top"
          >
            <ArrowUp size={14} />
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-8 pt-8 border-t border-white/5 flex flex-col sm:flex-row sm:justify-between items-center text-xs text-slate-500 gap-4">
        <span>© {new Date().getFullYear()} Manish Parihar. All rights reserved.</span>
        <span>Crafted with React, Tailwind & Framer Motion</span>
      </div>
    </footer>
  );
}
