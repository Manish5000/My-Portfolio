import React from 'react';
import { motion } from 'framer-motion';
import { Award, ShieldCheck, Star, Bookmark } from 'lucide-react';

export default function Certifications() {
  const credentials = [
    {
      title: 'Senior Cross-Platform App Developer',
      issuer: 'JPLoft internal certification',
      date: '2024',
      description: 'Accreditation for managing full lifecycle delivery of iOS and Android mobile products, native platform bridges, and socket configurations.',
      icon: <ShieldCheck className="text-luxury-purple" size={24} />
    },
    {
      title: 'Google Play & Apple Store Deployment Specialist',
      issuer: 'Mobile Delivery Standards Council',
      date: '2023',
      description: 'Recognized expertise in resolving App Store guideline issues, provisioning profiles, Gradle configs, and setting up automated CI/CD releases.',
      icon: <Award className="text-luxury-rose" size={24} />
    },
    {
      title: 'Outstanding Technical Contribution',
      issuer: 'APPNWEB Technologies LLP',
      date: '2023',
      description: 'Annual award recognizing optimization of state management libraries (GetX/Provider) and rewriting animations, raising rendering performance by 25%.',
      icon: <Star className="text-yellow-400" size={24} />
    }
  ];

  return (
    <section id="certifications" className="py-24 relative bg-black/20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Title */}
        <div className="flex flex-col items-center mb-16 text-center">
          <span className="text-xs uppercase tracking-widest text-slate-500 font-mono mb-2">HONORS & MILESTONES</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-display">
            Badges & <span className="text-gradient-luxury">Certifications</span>
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-luxury-purple to-luxury-rose mt-4 rounded-full" />
        </div>

        {/* Credentials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {credentials.map((cred, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="glass-panel p-6 rounded-3xl border border-white/[0.05] hover:border-white/[0.1] hover:bg-white/[0.02] flex flex-col justify-between text-left transition-all"
            >
              <div>
                <div className="p-3 bg-white/5 rounded-2xl border border-white/10 w-fit mb-6">
                  {cred.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{cred.title}</h3>
                <span className="text-xs text-luxury-rose font-semibold block mb-4">{cred.issuer} • {cred.date}</span>
                <p className="text-sm text-slate-400 leading-relaxed">{cred.description}</p>
              </div>

              <div className="mt-6 border-t border-white/5 pt-4 flex items-center justify-between">
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                  STATUS // ACTIVE
                </span>
                <Bookmark size={12} className="text-slate-500" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
