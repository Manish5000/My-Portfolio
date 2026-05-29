import React from 'react';
import { motion } from 'framer-motion';
import { Award, Briefcase, GraduationCap, Code } from 'lucide-react';

export default function About() {
  const stats = [
    { label: 'Years of Experience', value: '3+' },
    { label: 'Completed Projects', value: '20+' },
    { label: 'Tech Stack Skills', value: '8+' },
    { label: 'Store Deployments', value: '10+' },
  ];

  const timeline = [
    {
      type: 'work',
      role: 'Flutter Developer',
      company: 'JPLoft Solutions Pvt Ltd',
      duration: 'Feb 2024 - Present',
      location: 'Jaipur, Rajasthan',
      details: 'Leading end-to-end development of US-client projects. Implementing Socket integrations, background location tracking, payment systems, and custom native iOS/Android bridge integrations.'
    },
    {
      type: 'work',
      role: 'Flutter Developer',
      company: 'APPNWEB Technologies LLP',
      duration: 'Nov 2022 - Feb 2024',
      location: 'Jaipur, Rajasthan',
      details: 'Developed responsive application flows using Provider and Get-x. Enhanced application UI through profiling, smooth transition animations, and integrated Firebase / AWS Cognito services.'
    },
    {
      type: 'education',
      role: 'Bachelor of Technology in CS',
      company: 'Jodhpur Institute of Engineering and Technology',
      duration: '2018 - 2022',
      location: 'Jodhpur, Rajasthan',
      details: 'Studied core computer science principles, database architectures, and data structures. Excelled in software engineering paradigms and object-oriented architectures.'
    }
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Title */}
        <div className="flex flex-col items-center mb-16 text-center">
          <span className="text-xs uppercase tracking-widest text-slate-500 font-mono mb-2">ABOUT MY JOURNEY</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-display">
            The Engineer & <span className="text-gradient-luxury">Architect</span>
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-luxury-purple to-luxury-rose mt-4 rounded-full" />
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          {/* Left: Biography & Stats */}
          <div className="lg:col-span-6 text-left">
            <h3 className="text-2xl font-bold text-white mb-6">Driven by Quality & Clean Architecture</h3>
            <p className="text-slate-400 leading-relaxed mb-6">
              I specialize in bringing ideas to life through robust, cross-platform code. Over the last 3 years, I have worked with innovative teams and US clients, translating wireframes and business goals into high-performing mobile solutions.
            </p>
            <p className="text-slate-400 leading-relaxed mb-8">
              My philosophy centers around neat design patterns, performance optimizations (leveraging custom rendering and memory profiling), and close alignment with customer expectations. I bridge the gap between platform design constraints and rich user experiences.
            </p>

            {/* Stats Cards Grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, idx) => (
                <motion.div
                  key={idx}
                  className="p-6 rounded-2xl glass-card text-center"
                  whileHover={{ y: -5, borderColor: 'rgba(167, 139, 250, 0.4)' }}
                  transition={{ duration: 0.2 }}
                >
                  <span className="block text-4xl sm:text-5xl font-extrabold text-gradient-luxury mb-2 font-display">
                    {stat.value}
                  </span>
                  <span className="text-xs font-medium text-slate-400 uppercase tracking-widest">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Timeline */}
          <div className="lg:col-span-6 text-left">
            <h3 className="text-2xl font-bold text-white mb-8">Career Timeline</h3>
            <div className="relative pl-6 border-l border-white/10 flex flex-col gap-8">
              {timeline.map((item, idx) => (
                <motion.div
                  key={idx}
                  className="relative group"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  {/* Timeline node icon */}
                  <span className="absolute -left-[37px] top-1 w-7 h-7 rounded-full bg-luxury-obsidian border border-white/10 flex items-center justify-center group-hover:border-luxury-purple/50 transition-colors">
                    {item.type === 'work' ? (
                      <Briefcase size={12} className="text-luxury-purple" />
                    ) : (
                      <GraduationCap size={12} className="text-luxury-rose" />
                    )}
                  </span>

                  {/* Timeline content */}
                  <div className="glass-panel p-5 rounded-2xl border border-white/5 hover:border-white/10 hover:bg-white/[0.03] transition-all">
                    <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-1">
                      {item.duration}
                    </span>
                    <h4 className="text-lg font-bold text-white group-hover:text-luxury-violet transition-colors">
                      {item.role}
                    </h4>
                    <span className="text-sm font-semibold text-luxury-rose block mb-2">
                      {item.company} <span className="text-slate-500 text-xs font-normal">({item.location})</span>
                    </span>
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                      {item.details}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
