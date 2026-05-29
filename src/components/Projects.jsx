import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Filter, Award, Activity, Heart, BookOpen, Camera } from 'lucide-react';
import { Github } from './BrandIcons';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filters = ['All', 'Flutter', 'Firebase', 'Real-time', 'Integrations'];

  const projects = [
    {
      id: 1,
      title: 'Riders To The Rescue',
      summary: 'Motorcycle riding community app with automatic sensor-based crash detection and instant emergency broadcasts.',
      category: ['Flutter', 'Real-time', 'Integrations'],
      icon: <Activity className="text-rose-500" size={24} />,
      problem: 'Motorcycle riders, particularly solo adventurers, face significant risks in accidents where they might be incapacitated and unable to call for help.',
      solution: 'Designed an app integrating mobile motion sensors. Configured thresholds to trigger alerts and sound alarms. Automatically notifies group members and emergency contacts with coordinates when a crash is detected.',
      techStack: ['Flutter', 'Dart', 'Device Sensors', 'Google Maps API', 'Background Location Sync'],
      impact: 'Allows group riders to organize rides, share real-time locations, and ensures instant SOS alerts for enhanced rider safety.',
      featured: true,
      demoLink: '#',
      gitLink: '#'
    },
    {
      id: 2,
      title: 'Shark Bets',
      summary: 'High-performance social video sharing application optimized for concurrent video rendering, featuring secure authentication.',
      category: ['Flutter', 'Integrations'],
      icon: <Camera className="text-luxury-purple" size={24} />,
      problem: 'Standard video player implementations in Flutter lag when rendering multiple feeds simultaneously, creating UI friction.',
      solution: 'Customized buffer thresholds and lifecycle controllers for video streams. Implemented secure Google Sign-In and Apple Authentication mechanisms.',
      techStack: ['Flutter', 'Video Player API', 'Custom Cache', 'OAuth2.0', 'GetX'],
      impact: 'Created a fluid, lag-free feed experience matching modern social video performance benchmarks.',
      featured: true,
      demoLink: '#',
      gitLink: '#'
    },
    {
      id: 3,
      title: 'Tutor Bits',
      summary: 'Ed-tech application with booking calendars, socket-based real-time chat, and integration of Agora SDK video streaming.',
      category: ['Flutter', 'Real-time', 'Firebase'],
      icon: <BookOpen className="text-luxury-cyan" size={24} />,
      problem: 'Integrating separate workflows for tutors and students while maintaining low-latency chat and multi-party video calls.',
      solution: 'Constructed separate portals, built scheduling slot structures, integrated low-latency Socket.io chats, and embedded Agora video calling.',
      techStack: ['Flutter', 'Agora SDK', 'Socket.io', 'GetX State Management', 'Dio Client'],
      impact: 'Streamlined virtual classrooms for seamless learning, supporting hundreds of concurrent video classes.',
      featured: false,
      demoLink: '#',
      gitLink: '#'
    },
    {
      id: 4,
      title: 'Juyo',
      summary: 'Luxury health tracking application connecting natively to Apple Health and Google Fit for real-time telemetry.',
      category: ['Flutter', 'Integrations'],
      icon: <Heart className="text-rose-400" size={24} />,
      problem: 'Retrieving user telemetry metrics across platform-specific health frameworks (Apple HealthKit and Google Fit API) with consistent models.',
      solution: 'Authored Flutter Method Channels that natively fetch background metrics, securely authenticate using AWS Cognito, and render rich analytics.',
      techStack: ['Flutter', 'Method Channels', 'AWS Cognito', 'Apple HealthKit', 'Google Fit SDK'],
      impact: 'Aggregated telemetry feeds into a singular aesthetic metrics dashboard for continuous fitness monitoring.',
      featured: false,
      demoLink: '#',
      gitLink: '#'
    },
    {
      id: 5,
      title: 'Animal Log',
      summary: 'Community platform enabling sightings uploads, auto-animal species detection, and community participation.',
      category: ['Flutter', 'Firebase'],
      icon: <Award className="text-yellow-500" size={24} />,
      problem: 'Identifying wildlife species from uploads manually represents a tedious, low-engagement workflow for environment communities.',
      solution: 'Built cloud triggers with auto-detection triggers, streamlining media uploads, and linking them to maps and global community logs.',
      techStack: ['Flutter', 'Cloud Vision API', 'Firebase Firestore', 'Geocoding', 'Provider'],
      impact: 'Automated cataloging of wildlife encounters, encouraging environmental preservation and research community logs.',
      featured: false,
      demoLink: '#',
      gitLink: '#'
    }
  ];

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter(p => p.category.includes(activeFilter));

  return (
    <section id="projects" className="py-24 relative bg-black/10">
      <div className="max-w-7xl mx-auto px-6">
        {/* Title */}
        <div className="flex flex-col items-center mb-16 text-center">
          <span className="text-xs uppercase tracking-widest text-slate-500 font-mono mb-2">MY RECENT WORKS</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-display">
            Showcase <span className="text-gradient-luxury">Projects</span>
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-luxury-purple to-luxury-rose mt-4 rounded-full" />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 border ${
                activeFilter === filter
                  ? 'bg-gradient-to-r from-luxury-violet to-luxury-purple border-luxury-purple text-white shadow-md shadow-luxury-purple/20'
                  : 'bg-white/5 border-white/5 text-slate-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <motion.div
              layout
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              className="glass-panel rounded-3xl border border-white/[0.05] hover:border-luxury-purple/40 hover:bg-white/[0.02] overflow-hidden flex flex-col justify-between h-[420px] transition-all duration-300 relative group"
            >
              {/* Featured Badge */}
              {project.featured && (
                <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-luxury-purple/20 border border-luxury-purple/50 text-[10px] uppercase tracking-widest text-luxury-violet font-mono font-semibold">
                  Featured
                </span>
              )}

              {/* Card Header & Content */}
              <div className="p-6 text-left flex-grow">
                <div className="p-3 bg-white/5 rounded-2xl border border-white/10 w-fit mb-6">
                  {project.icon}
                </div>

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-luxury-violet transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-slate-400 line-clamp-4 leading-relaxed mb-4">
                  {project.summary}
                </p>
              </div>

              {/* Card Footer */}
              <div className="px-6 pb-6 pt-4 border-t border-white/5 text-left flex justify-between items-center bg-black/10">
                <div className="flex flex-wrap gap-1 max-w-[65%]">
                  {project.techStack.slice(0, 2).map((t, idx) => (
                    <span key={idx} className="text-[10px] font-mono text-slate-400 px-2 py-0.5 rounded bg-white/5">
                      {t}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => setSelectedProject(project)}
                  className="text-xs font-semibold text-luxury-violet hover:text-white transition-colors flex items-center gap-1 group/btn"
                >
                  Learn More
                  <ExternalLink size={12} className="group-hover/btn:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-luxury-obsidian/80 backdrop-blur-md"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="max-w-2xl w-full glass-panel rounded-3xl border border-white/10 p-6 md:p-8 text-left relative max-h-[85vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-white/5 rounded-2xl border border-white/10">
                    {selectedProject.icon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">{selectedProject.title}</h3>
                    <span className="text-xs font-mono text-slate-500 uppercase tracking-widest">
                      Project Specs
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-1 rounded-full hover:bg-white/5 border border-transparent hover:border-white/10 text-slate-400 hover:text-white"
                >
                  ✕
                </button>
              </div>

              {/* Body Details */}
              <div className="flex flex-col gap-6">
                <div>
                  <h4 className="text-sm font-semibold text-luxury-rose uppercase tracking-wider mb-2">The Challenge</h4>
                  <p className="text-slate-300 text-sm leading-relaxed">{selectedProject.problem}</p>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-luxury-purple uppercase tracking-wider mb-2">The Architecture</h4>
                  <p className="text-slate-300 text-sm leading-relaxed">{selectedProject.solution}</p>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-luxury-cyan uppercase tracking-wider mb-2">Core Tech Stack</h4>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {selectedProject.techStack.map((tech, idx) => (
                      <span key={idx} className="px-3 py-1 rounded-md bg-white/5 border border-white/10 text-xs font-mono text-slate-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-yellow-400 uppercase tracking-wider mb-2">Business/User Impact</h4>
                  <p className="text-slate-300 text-sm leading-relaxed">{selectedProject.impact}</p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-4 mt-8 pt-6 border-t border-white/5">
                <a
                  href={selectedProject.demoLink}
                  onClick={(e) => { e.preventDefault(); alert("Interactive Project Mockup Loaded!"); }}
                  className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-luxury-violet to-luxury-purple text-white text-sm font-semibold rounded-xl"
                >
                  <ExternalLink size={14} /> Live Showcase
                </a>
                <a
                  href={selectedProject.gitLink}
                  onClick={(e) => { e.preventDefault(); alert("Accessing developer GitHub repository mockup!"); }}
                  className="flex items-center gap-2 px-5 py-2.5 bg-white/5 border border-white/10 text-slate-300 hover:text-white text-sm font-semibold rounded-xl"
                >
                  <Github size={14} /> GitHub Code
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
