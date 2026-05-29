import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Compass, Zap, Layers } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      company: 'JPLoft Solutions Pvt Ltd',
      role: 'Flutter Developer',
      period: 'February 2024 - Present',
      location: 'Jaipur, Rajasthan',
      tagline: 'Delivering end-to-end, high-performance cross-platform projects for US clients.',
      logoSymbol: 'JP',
      color: 'from-purple-500 to-indigo-500',
      bullets: [
        'Spearheaded end-to-end development, profiling, testing, and deployment processes for premium applications, delivering successful launches on both the Google Play Store and Apple App Store.',
        'Architected real-time client updates and features using customized Socket integrations and Firebase push notifications, reducing data sync latencies by 30%.',
        'Implemented advanced location-based capabilities, including Google Maps SDK, custom background location tracking, live routes, subscription modals, and payment gateways.',
        'Authored robust native Android (Kotlin) and iOS (Swift) integrations using Flutter Method Channels to handle specialized background threading and SDK APIs.'
      ],
      techs: ['Flutter', 'Dart', 'Method Channels', 'Sockets', 'Firebase', 'Google Maps API', 'iOS/Android Native APIs']
    },
    {
      company: 'APPNWEB Technologies LLP',
      role: 'Flutter Developer',
      period: 'November 2022 - February 2024',
      location: 'Jaipur, Rajasthan',
      tagline: 'Implemented state management frameworks and third-party security patterns.',
      logoSymbol: 'AN',
      color: 'from-pink-500 to-rose-500',
      bullets: [
        'Developed fluid user interfaces and logic using MVC architecture, utilizing Provider and Get-x for state management to scale medium-to-large consumer applications.',
        'Significantly enhanced app responsiveness and visual fluidity by crafting micro-animations, eliminating widget rebuilding bottlenecks, and writing clean, reusable components.',
        'Integrated multi-layer authentication structures (AWS Cognito, Firebase Auth) along with robust REST/HTTP APIs using dio/http libraries with custom interceptors.',
        'Built secure native payment integrations (Cashfree) and set up offline data persistence structures utilizing SQLite and Drift (Moor).'
      ],
      techs: ['Flutter', 'Dart', 'Provider', 'Get-X', 'AWS Cognito', 'Drift (Moor)', 'Dio', 'Cashfree']
    }
  ];

  return (
    <section id="experience" className="py-24 relative bg-black/20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Title */}
        <div className="flex flex-col items-center mb-16 text-center">
          <span className="text-xs uppercase tracking-widest text-slate-500 font-mono mb-2">PROFESSIONAL ROLES</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-display">
            Work <span className="text-gradient-luxury">Experience</span>
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-luxury-purple to-luxury-rose mt-4 rounded-full" />
        </div>

        {/* Experience Timeline Grid */}
        <div className="flex flex-col gap-12 max-w-4xl mx-auto">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/[0.05] hover:border-white/[0.1] hover:bg-white/[0.02] transition-all relative overflow-hidden group"
            >
              {/* Glowing Corner */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-luxury-purple/10 to-transparent rounded-bl-3xl" />

              <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-6">
                {/* Left side: Company Logo & Details */}
                <div className="flex items-center gap-4">
                  {/* Glassmorphic Logo Marker */}
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${exp.color} flex items-center justify-center font-bold text-xl text-white shadow-lg shrink-0`}>
                    {exp.logoSymbol}
                  </div>
                  <div className="text-left">
                    <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-luxury-violet transition-colors">
                      {exp.role}
                    </h3>
                    <span className="text-sm font-semibold text-luxury-rose block">
                      {exp.company}
                    </span>
                    <span className="text-xs text-slate-500 font-mono block mt-0.5">
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Right side: Period */}
                <div className="text-left md:text-right shrink-0">
                  <span className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-slate-300">
                    {exp.period}
                  </span>
                </div>
              </div>

              {/* Tagline */}
              <p className="text-sm italic text-slate-400 text-left mb-6 border-l-2 border-luxury-purple/50 pl-3">
                {exp.tagline}
              </p>

              {/* Bullet Points */}
              <ul className="flex flex-col gap-3 text-left mb-6 pl-1">
                {exp.bullets.map((bullet, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-3 text-sm text-slate-300">
                    <span className="mt-1 text-luxury-rose shrink-0">
                      <Zap size={12} />
                    </span>
                    <span className="leading-relaxed">{bullet}</span>
                  </li>
                ))}
              </ul>

              {/* Technologies footer */}
              <div className="border-t border-white/5 pt-5 text-left">
                <span className="text-xs font-mono text-slate-500 uppercase tracking-widest block mb-3">
                  Technologies Utilized
                </span>
                <div className="flex flex-wrap gap-2">
                  {exp.techs.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-3 py-1 rounded-md bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-mono text-slate-300 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
