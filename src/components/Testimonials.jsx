import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  const reviews = [
    {
      name: 'James C.',
      role: 'Product Director, US Riding App Startup',
      text: 'Manish was instrumental in launching Riders To The Rescue. His implementation of the device sensor trigger was flawless, and he handled Android background execution challenges with ease. A stellar engineer who communicates clearly and delivers on time.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120&h=120'
    },
    {
      name: 'Sanjay Sharma',
      role: 'Project Manager, JPLoft Solutions',
      text: 'Manish has been a key asset to our mobile development team. He independently manages high-priority US client applications, delivering socket integrations and complex UI flows with clean code. His native method channel integrations are top tier.',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120&h=120'
    },
    {
      name: 'Anjali Verma',
      role: 'Technical Lead, APPNWEB Technologies',
      text: 'During his tenure, Manish demonstrated high aptitude in state management refactoring and profiling. He took ownership of our fitness tracker project (Juyo), connecting HealthKit seamlessly. Highly recommended for any senior mobile engineering role.',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120&h=120'
    }
  ];

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % reviews.length);
  };

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6">
        {/* Title */}
        <div className="flex flex-col items-center mb-16 text-center">
          <span className="text-xs uppercase tracking-widest text-slate-500 font-mono mb-2">RECOMMENDATIONS</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-display">
            Client <span className="text-gradient-luxury">Testimonials</span>
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-luxury-purple to-luxury-rose mt-4 rounded-full" />
        </div>

        {/* Carousel Container */}
        <div className="relative glass-panel rounded-3xl border border-white/[0.05] p-8 md:p-12 text-center md:text-left flex flex-col md:flex-row items-center gap-8 min-h-[300px]">
          {/* Quote Icon */}
          <div className="absolute top-6 right-8 text-white/[0.03] pointer-events-none">
            <Quote size={120} />
          </div>

          {/* Image */}
          <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-luxury-purple/50 shrink-0 shadow-lg">
            <img
              src={reviews[index].image}
              alt={reviews[index].name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Testimonial text & details */}
          <div className="flex-grow flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <p className="text-base md:text-lg text-slate-300 leading-relaxed mb-6 italic">
                  "{reviews[index].text}"
                </p>
                <div className="text-left">
                  <h4 className="text-md font-bold text-white">{reviews[index].name}</h4>
                  <span className="text-xs text-luxury-rose font-medium">{reviews[index].role}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Buttons inside carousel */}
          <div className="absolute bottom-6 right-8 flex gap-2">
            <button
              onClick={handlePrev}
              className="p-2 rounded-full bg-white/5 border border-white/10 hover:border-luxury-purple/50 text-slate-400 hover:text-white transition-colors"
              aria-label="Previous Testimonial"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={handleNext}
              className="p-2 rounded-full bg-white/5 border border-white/10 hover:border-luxury-purple/50 text-slate-400 hover:text-white transition-colors"
              aria-label="Next Testimonial"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
