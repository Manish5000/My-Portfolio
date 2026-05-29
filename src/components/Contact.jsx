import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      return;
    }
    setStatus('sending');

    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      // Fire confetti celebration!
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-black/10">
      <div className="max-w-7xl mx-auto px-6">
        {/* Title */}
        <div className="flex flex-col items-center mb-16 text-center">
          <span className="text-xs uppercase tracking-widest text-slate-500 font-mono mb-2">GET IN TOUCH</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-display">
            Start A <span className="text-gradient-luxury">Conversation</span>
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-luxury-purple to-luxury-rose mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Side: Contact Information */}
          <div className="lg:col-span-5 flex flex-col justify-between text-left gap-8">
            <div className="flex flex-col gap-6">
              <h3 className="text-2xl font-bold text-white mb-2">Let's build something amazing together</h3>
              <p className="text-slate-400 leading-relaxed mb-6">
                Have a mobile app project, custom integration requirement, or contract query? Fill out the form or reach out via direct channels.
              </p>

              {/* Info Cards */}
              <div className="flex flex-col gap-4">
                {/* Email */}
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-luxury-purple/50 transition-colors">
                  <span className="p-3 bg-white/5 rounded-xl border border-white/10 text-luxury-purple">
                    <Mail size={18} />
                  </span>
                  <div>
                    <span className="block text-[10px] text-slate-500 uppercase font-mono">Email Direct</span>
                    <a href="mailto:pariharmanish5000@gmail.com" className="text-sm font-semibold text-white hover:text-luxury-violet transition-colors">
                      pariharmanish5000@gmail.com
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-luxury-purple/50 transition-colors">
                  <span className="p-3 bg-white/5 rounded-xl border border-white/10 text-luxury-rose">
                    <Phone size={18} />
                  </span>
                  <div>
                    <span className="block text-[10px] text-slate-500 uppercase font-mono">Phone / WhatsApp</span>
                    <a href="tel:+918094705928" className="text-sm font-semibold text-white hover:text-luxury-violet transition-colors">
                      +91 8094705928
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-luxury-purple/50 transition-colors">
                  <span className="p-3 bg-white/5 rounded-xl border border-white/10 text-luxury-cyan">
                    <MapPin size={18} />
                  </span>
                  <div>
                    <span className="block text-[10px] text-slate-500 uppercase font-mono">Location Base</span>
                    <span className="text-sm font-semibold text-white">
                      Jaipur / Jodhpur, Rajasthan, India
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Dark Map Mockup */}
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=26.851455,75.765873"
              target="_blank"
              rel="noreferrer"
              className="relative h-48 rounded-3xl glass-panel overflow-hidden border border-white/10 flex items-center justify-center p-4 hover:border-luxury-purple/50 transition-all duration-300 group"
            >
              {/* Radial glow background */}
              <div className="absolute inset-0 bg-mesh-glow opacity-30" />
              {/* Graphic mesh map grid */}
              <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:14px_24px]" />
              
              <div className="relative z-10 text-center flex flex-col items-center">
                <MapPin className="text-luxury-rose animate-bounce mb-2 group-hover:scale-110 transition-transform duration-300" size={32} />
                <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase group-hover:text-slate-300 transition-colors">JAIPUR GPS COORDINATES</span>
                <span className="text-xs font-semibold text-white mt-1">26.851455° N, 75.765873° E</span>
                <span className="text-[9px] font-mono text-luxury-purple mt-2 opacity-0 group-hover:opacity-100 transition-opacity">GET DIRECTIONS ↗</span>
              </div>
            </a>
          </div>

          {/* Right Side: Contact Form */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/[0.05] h-full flex flex-col justify-between text-left"
            >
              <div className="flex items-center gap-3 mb-6">
                <MessageSquare className="text-luxury-purple" size={24} />
                <h3 className="text-xl font-bold text-white">Send a Message</h3>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-5 flex-grow justify-between">
                <div className="flex flex-col gap-4">
                  {/* Name and Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="name" className="text-xs font-mono text-slate-400 uppercase tracking-widest">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-luxury-purple/50 focus:bg-white/[0.08] text-white text-sm px-4 py-3 rounded-xl outline-none transition-all"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label htmlFor="email" className="text-xs font-mono text-slate-400 uppercase tracking-widest">
                        Your Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-luxury-purple/50 focus:bg-white/[0.08] text-white text-sm px-4 py-3 rounded-xl outline-none transition-all"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="subject" className="text-xs font-mono text-slate-400 uppercase tracking-widest">
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-luxury-purple/50 focus:bg-white/[0.08] text-white text-sm px-4 py-3 rounded-xl outline-none transition-all"
                      placeholder="Project Proposal / Partnership"
                    />
                  </div>

                  {/* Message */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="message" className="text-xs font-mono text-slate-400 uppercase tracking-widest">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-luxury-purple/50 focus:bg-white/[0.08] text-white text-sm px-4 py-3 rounded-xl outline-none transition-all resize-none"
                      placeholder="Hi Manish, I want to build a Flutter application..."
                    />
                  </div>
                </div>

                <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  {/* Status Prompt */}
                  <div className="text-sm">
                    {status === 'success' && (
                      <span className="text-emerald-400 font-medium">✓ Message sent successfully! Let's connect.</span>
                    )}
                    {status === 'error' && (
                      <span className="text-luxury-rose font-medium">✕ Please fill out all required fields.</span>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-luxury-violet to-luxury-purple text-white font-semibold rounded-xl disabled:opacity-50 transition-all hover:shadow-lg hover:shadow-luxury-purple/20 self-end w-full sm:w-auto"
                  >
                    {status === 'sending' ? (
                      'Sending...'
                    ) : (
                      <>
                        Send Message <Send size={14} />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
