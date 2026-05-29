import React from 'react';
import { motion } from 'framer-motion';
import { Download, ArrowRight, Mail, Compass } from 'lucide-react';
import profileImg from '../assets/profile.jpg';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-24 pb-12 relative overflow-hidden"
    >
      {/* Decorative Glow Elements */}
      <div className="absolute top-1/4 left-1/10 w-72 h-72 rounded-full bg-luxury-purple/10 blur-3xl animate-pulse-slow pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 rounded-full bg-luxury-rose/10 blur-3xl animate-pulse-slow pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full z-10">
        {/* Left: Introduction Content */}
        <motion.div
          className="lg:col-span-7 flex flex-col items-start text-left"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Tag */}
          <motion.div
            variants={itemVariants}
            className="px-4 py-1.5 rounded-full glass-panel border border-white/10 text-xs font-semibold uppercase tracking-wider text-slate-300 flex items-center gap-2 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Available for Select Opportunities
          </motion.div>

          {/* Name Header */}
          <motion.h1
            variants={itemVariants}
            className="text-display text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-4"
          >
            Crafting Premium <br />
            <span className="text-gradient-luxury">Mobile Experiences</span>
          </motion.h1>

          {/* Headline */}
          <motion.h2
            variants={itemVariants}
            className="text-xl sm:text-2xl font-medium text-slate-200 mb-6 flex items-center gap-2"
          >
            Manish Parihar
            <span className="text-luxury-purple font-mono">/</span>
            <span className="text-slate-400 font-sans text-lg font-normal">
              Senior Flutter & Mobile Architect
            </span>
          </motion.h2>

          {/* Biography summary */}
          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg text-slate-400 max-w-2xl leading-relaxed mb-8"
          >
            Dedicated cross-platform specialist with 3+ years of expertise designing and delivering high-performance iOS and Android applications. Expert in Flutter, Dart, real-time sync systems, native bridges, and clean app architecture. Proven ability to take projects from concept to app stores independently.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-4 items-center w-full sm:w-auto"
          >
            {/* View Projects */}
            <a
              href="#projects"
              className="flex items-center gap-2 px-6 py-3.5 bg-gradient-to-r from-luxury-violet to-luxury-purple hover:from-luxury-purple hover:to-luxury-rose text-white font-semibold rounded-xl shadow-lg hover:shadow-luxury-purple/20 transition-all duration-300 hover:-translate-y-0.5 group"
            >
              View Projects
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>

            {/* Contact Me */}
            <a
              href="#contact"
              className="flex items-center gap-2 px-6 py-3.5 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300 hover:-translate-y-0.5"
            >
              <Mail size={18} />
              Contact
            </a>

            {/* Download Resume */}
            <a
              href="/resume.pdf"
              download="Manish_Parihar_Resume.pdf"
              className="flex items-center gap-2 px-6 py-3.5 bg-transparent hover:bg-white/5 text-slate-300 hover:text-white font-semibold rounded-xl border border-dashed border-white/20 hover:border-white/40 transition-all duration-300"
            >
              <Download size={18} />
              Download Resume
            </a>
          </motion.div>
        </motion.div>

        {/* Right: Premium Geometric Profile Visual */}
        <motion.div
          className="lg:col-span-5 flex justify-center items-center relative w-full h-[400px] lg:h-[500px]"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5, type: 'spring', damping: 20 }}
        >
          {/* Gradient Orbit Background */}
          <div className="absolute inset-0 bg-gradient-to-tr from-luxury-purple/20 via-luxury-rose/10 to-transparent rounded-3xl -rotate-6 scale-95 border border-white/5" />
          
          {/* Main Visual Glass Card */}
          <div className="relative w-80 h-96 rounded-3xl glass-card border border-white/10 p-6 flex flex-col justify-between overflow-hidden shadow-2xl">
            {/* Holographic glowing lines in bg */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-luxury-rose/20 rounded-full filter blur-2xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-luxury-cyan/20 rounded-full filter blur-2xl pointer-events-none" />

            {/* Header info */}
            <div className="flex justify-between items-start">
              <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase">
                PORTFOLIO CORE // VOL. 1
              </span>
              <Compass className="text-luxury-purple animate-spin-slow" size={24} />
            </div>

            {/* Central Graphic (Interactive mesh or visual) */}
            <div className="flex-grow flex flex-col justify-center items-center my-4">
              <div className="relative w-36 h-36 flex items-center justify-center">
                {/* Outer spin shape */}
                <motion.div 
                  className="absolute inset-0 border-2 border-dashed border-luxury-purple/40 rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                />
                {/* Inner spin shape */}
                <motion.div 
                  className="absolute inset-2 border border-luxury-rose/40 rounded-full"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                />
                {/* Center Core */}
                <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-luxury-purple via-luxury-rose to-luxury-gold flex items-center justify-center shadow-lg relative z-10 group overflow-hidden border border-white/20">
                  <img
                    src={profileImg}
                    alt="Manish Parihar"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>

            {/* Footer metrics */}
            <div className="border-t border-white/10 pt-4 flex justify-between text-left">
              <div>
                <span className="block text-[10px] text-slate-500 uppercase font-mono">Specialization</span>
                <span className="text-sm font-semibold text-white">Flutter Framework</span>
              </div>
              <div className="text-right">
                <span className="block text-[10px] text-slate-500 uppercase font-mono">Location</span>
                <span className="text-sm font-semibold text-white">Jaipur / Jodhpur</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
