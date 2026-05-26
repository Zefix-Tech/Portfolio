'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, CheckCircle2, Sparkles, MessageCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ContactModal = ({ isOpen, onClose }: ContactModalProps) => {
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate submission
    setTimeout(() => {
      setLoading(false);
      setStep('success');
    }, 1500);
  };

  const handleClose = () => {
    setStep('form');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: 'spring', damping: 30, stiffness: 400 }}
            className="relative w-full max-w-2xl bg-[#050505] isolate rounded-[2rem] sm:rounded-[2.5rem] max-h-[90vh] overflow-y-auto border border-white/[0.08] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)]"
          >
            {/* Subtle internal glowing orb */}
            <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[60%] h-[50%] bg-blue-600/15 blur-[100px] rounded-full pointer-events-none mix-blend-screen" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/15 blur-[100px] rounded-full pointer-events-none mix-blend-screen" />

            {/* Close Button */}
            <button
              onClick={handleClose}
              className="absolute top-6 right-6 p-2 rounded-full bg-white/[0.03] border border-white/[0.05] hover:bg-white/10 text-white/50 hover:text-white transition-colors z-20"
            >
              <X size={18} />
            </button>

            <AnimatePresence mode="wait">
              {step === 'form' ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="relative z-10 p-6 sm:p-12"
                >
                  {/* Top Area */}
                  <div className="text-center mb-8 sm:mb-10">
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.05] mb-4 sm:mb-6"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                      <span className="text-[10px] font-semibold text-white/70 uppercase tracking-widest">
                        Start a Project
                      </span>
                    </motion.div>
                    <h3 className="text-2xl sm:text-4xl font-semibold text-white mb-3 tracking-tight">
                      Let's build something <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">extraordinary.</span>
                    </h3>
                    <p className="text-white/50 text-xs sm:text-sm max-w-md mx-auto">
                      Fill out the form below and our strategic team will get back to you within 24 hours.
                    </p>
                  </div>

                  {/* Form Area */}
                  <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] sm:text-[11px] font-semibold text-white/40 uppercase tracking-wider pl-1">
                          Full Name
                        </label>
                        <input
                          required
                          type="text"
                          placeholder="John Doe"
                          className="w-full h-[52px] bg-[#0c0c0e] border border-white/[0.05] rounded-xl px-4 text-white placeholder:text-white/20 focus:outline-none focus:border-blue-500/50 transition-all text-sm focus:shadow-[0_0_15px_rgba(59,130,246,0.15)]"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] sm:text-[11px] font-semibold text-white/40 uppercase tracking-wider pl-1">
                          Email Address
                        </label>
                        <input
                          required
                          type="email"
                          placeholder="john@example.com"
                          className="w-full h-[52px] bg-[#0c0c0e] border border-white/[0.05] rounded-xl px-4 text-white placeholder:text-white/20 focus:outline-none focus:border-blue-500/50 transition-all text-sm focus:shadow-[0_0_15px_rgba(59,130,246,0.15)]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] sm:text-[11px] font-semibold text-white/40 uppercase tracking-wider pl-1">
                          Service Type
                        </label>
                        <div className="relative">
                          <select
                            className="w-full h-[52px] bg-[#0c0c0e] border border-white/[0.05] rounded-xl px-4 text-white focus:outline-none focus:border-purple-500/50 transition-all text-sm appearance-none cursor-pointer focus:shadow-[0_0_15px_rgba(168,85,247,0.15)]"
                          >
                            <option className="bg-[#0c0c0e]">Visual Identity</option>
                            <option className="bg-[#0c0c0e]">Motion Design</option>
                            <option className="bg-[#0c0c0e]">Digital Strategy</option>
                            <option className="bg-[#0c0c0e]">Full Redesign</option>
                          </select>
                          <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-white/40">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                            </svg>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] sm:text-[11px] font-semibold text-white/40 uppercase tracking-wider pl-1">
                          Budget Range
                        </label>
                        <div className="relative">
                          <select
                            className="w-full h-[52px] bg-[#0c0c0e] border border-white/[0.05] rounded-xl px-4 text-white focus:outline-none focus:border-purple-500/50 transition-all text-sm appearance-none cursor-pointer focus:shadow-[0_0_15px_rgba(168,85,247,0.15)]"
                          >
                            <option className="bg-[#0c0c0e]">$10k - $25k</option>
                            <option className="bg-[#0c0c0e]">$25k - $50k</option>
                            <option className="bg-[#0c0c0e]">$50k - $100k</option>
                            <option className="bg-[#0c0c0e]">$100k+</option>
                          </select>
                          <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-white/40">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] sm:text-[11px] font-semibold text-white/40 uppercase tracking-wider pl-1">
                        Project Details
                      </label>
                      <textarea
                        rows={3}
                        placeholder="Tell us about your goals, timeline, and vision..."
                        className="w-full bg-[#0c0c0e] border border-white/[0.05] rounded-xl p-4 text-white placeholder:text-white/20 focus:outline-none focus:border-cyan-400/50 transition-all text-sm resize-none focus:shadow-[0_0_15px_rgba(34,211,238,0.15)]"
                      />
                    </div>

                    {/* Bottom Area */}
                    <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                      <a href="#" className="flex items-center gap-2 text-xs font-medium text-white/40 hover:text-white transition-colors group">
                        <MessageCircle className="w-4 h-4 text-white/40 group-hover:text-[#25D366] transition-colors" />
                        Prefer WhatsApp?
                      </a>

                      <button
                        disabled={loading}
                        type="submit"
                        className="relative w-full sm:w-auto overflow-hidden rounded-full p-[1px] group disabled:opacity-50"
                      >
                        <span className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-400 rounded-full opacity-70 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="relative bg-black/50 backdrop-blur-xl group-hover:bg-transparent transition-colors duration-500 rounded-full px-8 py-3 flex items-center justify-center gap-2">
                          {loading ? (
                            <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                          ) : (
                            <>
                              <span className="font-semibold text-white tracking-wide text-sm">Send Request</span>
                              <ArrowRight className="w-4 h-4 text-white transition-transform duration-500 group-hover:translate-x-1" />
                            </>
                          )}
                        </div>
                      </button>
                    </div>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center p-12 sm:p-20 relative z-10"
                >
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-white/10 flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-10 h-10 text-cyan-400" />
                  </div>
                  <h4 className="text-2xl sm:text-3xl font-semibold text-white mb-4">Request Received</h4>
                  <p className="text-white/50 text-sm sm:text-base leading-relaxed max-w-sm mb-8">
                    Thank you for reaching out. Our strategic team is reviewing your details and will contact you shortly.
                  </p>
                  <button
                    onClick={handleClose}
                    className="px-8 py-3 rounded-full bg-white/[0.03] border border-white/[0.05] text-white font-medium text-sm hover:bg-white/10 transition-colors"
                  >
                    Close Window
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ContactModal;
