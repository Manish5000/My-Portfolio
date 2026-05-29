import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Loader({ onFinished }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onFinished, 600); // Small buffer for exit animation
          return 100;
        }
        // Random progress increments for natural feel
        const increment = Math.floor(Math.random() * 15) + 5;
        return Math.min(prev + increment, 100);
      });
    }, 120);

    return () => clearInterval(timer);
  }, [onFinished]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex flex-col justify-center items-center bg-luxury-obsidian"
        initial={{ opacity: 1 }}
        exit={{ 
          opacity: 0, 
          y: -100,
          transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } 
        }}
      >
        <div className="max-w-md w-full px-8 flex flex-col items-center">
          {/* Logo Brand animation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8 flex flex-col items-center"
          >
            <span className="text-display text-2xl font-bold uppercase tracking-wider text-gradient-luxury">
              MANISH PARIHAR
            </span>
            <span className="text-xs uppercase tracking-widest text-slate-500 mt-2">
              Cross-Platform Engineer
            </span>
          </motion.div>

          {/* Progress bar container */}
          <div className="w-full h-[2px] bg-white/10 rounded-full overflow-hidden relative mb-4">
            <motion.div
              className="h-full bg-gradient-to-r from-luxury-violet via-luxury-purple to-luxury-rose"
              initial={{ width: '0%' }}
              animate={{ width: `${progress}%` }}
              transition={{ ease: 'easeInOut' }}
            />
          </div>

          {/* Progress text */}
          <div className="flex justify-between w-full text-xs font-mono text-slate-400">
            <span>LOADING ENGINE</span>
            <span>{progress}%</span>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
