import React from 'react';
import { motion } from 'framer-motion';
import { Smartphone, Code, Layers, Cloud, Settings } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      title: 'Mobile Architecture',
      icon: <Smartphone className="text-luxury-purple" size={20} />,
      skills: [
        { name: 'Flutter Framework', level: 95 },
        { name: 'Dart Programming', level: 90 },
        { name: 'iOS App Development', level: 85 },
        { name: 'Android App Development', level: 88 },
      ]
    },
    {
      title: 'Languages',
      icon: <Code className="text-luxury-rose" size={20} />,
      skills: [
        { name: 'C / C++', level: 80 },
        { name: 'JavaScript', level: 75 },
        { name: 'Kotlin', level: 70 },
        { name: 'Swift', level: 68 },
      ]
    },
    {
      title: 'Libraries & Frameworks',
      icon: <Layers className="text-luxury-cyan" size={20} />,
      skills: [
        { name: 'Provider State Management', level: 92 },
        { name: 'GetX Framework', level: 90 },
        { name: 'Dio HTTP Client', level: 88 },
        { name: 'Drift (Moor) SQLite ORM', level: 85 },
      ]
    },
    {
      title: 'Databases & Authentication',
      icon: <Cloud className="text-yellow-400" size={20} />,
      skills: [
        { name: 'Firebase services', level: 90 },
        { name: 'AWS Cognito', level: 82 },
        { name: 'SQLite Databases', level: 85 },
        { name: 'REST APIs integration', level: 95 },
      ]
    },
    {
      title: 'Version Control & Tools',
      icon: <Settings className="text-emerald-400" size={20} />,
      skills: [
        { name: 'Git & Git flow', level: 90 },
        { name: 'GitHub / Bitbucket', level: 88 },
        { name: 'Postman (API Testing)', level: 92 },
        { name: 'Android Studio / Xcode', level: 90 },
      ]
    }
  ];

  return (
    <section id="skills" className="py-24 relative">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/3 right-0 w-80 h-80 rounded-full bg-luxury-purple/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 left-0 w-80 h-80 rounded-full bg-luxury-cyan/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Title */}
        <div className="flex flex-col items-center mb-16 text-center">
          <span className="text-xs uppercase tracking-widest text-slate-500 font-mono mb-2">MY CAPABILITIES</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-display">
            Technical <span className="text-gradient-luxury">Competencies</span>
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-luxury-purple to-luxury-rose mt-4 rounded-full" />
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-panel p-6 rounded-3xl border border-white/[0.05] hover:border-white/[0.1] hover:bg-white/[0.02] transition-all flex flex-col justify-between"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6">
                <span className="p-2 bg-white/5 rounded-xl border border-white/10">
                  {category.icon}
                </span>
                <h3 className="text-lg font-bold text-white tracking-wide">
                  {category.title}
                </h3>
              </div>

              {/* Skills Progress bars */}
              <div className="flex flex-col gap-4">
                {category.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="text-left">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-medium text-slate-300">
                        {skill.name}
                      </span>
                      <span className="text-xs font-mono text-slate-500">
                        {skill.level}%
                      </span>
                    </div>

                    {/* Progress Bar background */}
                    <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-luxury-purple to-luxury-rose"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: 'easeOut', delay: sIdx * 0.1 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
