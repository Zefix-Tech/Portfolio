import React, { useState } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { 
  ArrowRight, 
  Sparkles, 
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
  Send
} from 'lucide-react';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setError('Essential credentials are required.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await addDoc(collection(db, 'contacts'), {
        ...formData,
        submittedAt: new Date().toISOString()
      });

      setSuccess(true);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    } catch (err: any) {
      console.error('Error logging message to Firestore:', err);
      setError('Transmission offline. Connect directly via hello@creativecore.com');
    } finally {
      setLoading(false);
    }
  };

  const buttonHover: Variants = {
    hover: {
      scale: 1.02,
      boxShadow: "0px 8px 30px rgba(236, 72, 153, 0.35)",
      transition: { duration: 0.3 }
    },
    tap: { scale: 0.98 }
  };

  return (
    <section id="contact" className="relative bg-[#070B14] py-28 lg:py-36 overflow-hidden w-full text-left">
      {/* Cinematic Ambient Glow Rands */}
      <div className="absolute top-[10%] left-[-15%] -z-10 h-[500px] w-[500px] rounded-full bg-[#8B5CF6]/5 blur-[130px] pointer-events-none mix-blend-screen" />
      <div className="absolute bottom-[10%] right-[-15%] -z-10 h-[500px] w-[500px] rounded-full bg-[#06B6D4]/5 blur-[130px] pointer-events-none mix-blend-screen" />
      
      {/* High-Fidelity Dot/Grid Overlays */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-start">
          
          {/* LEFT SIDE CONTENT - 5 Columns */}
          <div className="lg:col-span-5 flex flex-col text-left">
            <div>
              {/* Category Ribbon Label */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/5 mb-8 shadow-premium"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#EC4899]" />
                <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest font-sans">
                  COLLABORATE & INQUIRE
                </span>
              </motion.div>

              {/* Massive Cinematic Sans-Serif Header */}
              <motion.h2
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="font-sans text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white leading-[0.95] mb-6 text-left"
              >
                Let's construct <br />
                your digital <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EC4899] via-[#8B5CF6] to-[#06B6D4]">
                  masterpiece.
                </span>
              </motion.h2>
              
              {/* Supporting Editorial Paragraph */}
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="text-slate-400 text-base leading-relaxed mb-14 max-w-md font-sans font-medium text-left"
              >
                Partner with our managing partners to establish high-fidelity design standards, modular guidelines, and performant engineering systems.
              </motion.p>
            </div>

            {/* Flat Card Info Blocks (Premium Glassmorphism) */}
            <div className="space-y-5 max-w-md text-left">
              {[
                { 
                  icon: Mail, 
                  title: 'Electronic Inquiries', 
                  value: 'hello@creativecore.com', 
                  href: 'mailto:hello@creativecore.com' 
                },
                { 
                  icon: Phone, 
                  title: 'Voice Retainer', 
                  value: '+1 (555) CORE-STUDIO', 
                  href: 'tel:+15552673788' 
                },
                { 
                  icon: MapPin, 
                  title: 'Physical Studio', 
                  value: 'San Francisco, CA', 
                  subtitle: '37.7749° N, 122.4194° W' 
                }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="flex items-center gap-4.5 p-5 rounded-2xl bg-white/[0.01] border border-white/[0.04] hover:bg-white/[0.03] hover:border-white/[0.08] transition-all duration-300 group text-left"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EC4899]/10 border border-[#EC4899]/20 text-[#EC4899] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#EC4899]/20">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-[8px] font-black uppercase tracking-widest text-[#8B5CF6] mb-0.5">{item.title}</span>
                    {item.href ? (
                      <a href={item.href} className="text-sm font-bold text-white hover:text-[#06B6D4] transition-colors">{item.value}</a>
                    ) : (
                      <span className="text-sm font-bold text-white">{item.value}</span>
                    )}
                    {item.subtitle && <span className="text-[10px] font-medium text-slate-500 mt-0.5">{item.subtitle}</span>}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Premium Social Connect */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="mt-12 text-left"
            >
              <span className="text-[8px] font-black uppercase tracking-widest text-slate-500 block mb-4">Social Architecture</span>
              <div className="flex flex-wrap gap-3">
                {['Twitter', 'LinkedIn', 'Dribbble', 'GitHub'].map((social) => (
                  <motion.a
                    key={social}
                    href="#"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 rounded-full bg-white/[0.01] border border-white/[0.04] text-[10px] font-bold uppercase tracking-wider text-slate-400 hover:text-white hover:border-[#EC4899] hover:bg-[#EC4899]/5 transition-all duration-300 shadow-premium"
                  >
                    {social}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* RIGHT SIDE FORM - 7 Columns (Premium glassmorphic box) */}
          <div className="lg:col-span-7 w-full">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full rounded-[2.5rem] bg-white/[0.01] backdrop-blur-xl border border-white/[0.05] p-8 sm:p-12 lg:p-14 text-left shadow-2xl overflow-hidden"
            >
              {/* Gloss highlight on form */}
              <div className="absolute -top-[10%] -right-[10%] w-[40%] h-[30%] bg-white/[0.01] blur-md rounded-full pointer-events-none transform rotate-45" />

              <AnimatePresence mode="wait">
                {!success ? (
                  <form onSubmit={handleSubmit} className="space-y-10 relative z-10">
                    
                    <div className="text-left mb-4">
                      <span className="text-[8px] font-black uppercase tracking-widest text-[#06B6D4] block mb-2.5">TRANSMIT BRIEF</span>
                      <h3 className="text-2xl font-black text-white mb-2 font-sans tracking-tight">
                        Initiate Collaboration
                      </h3>
                      <p className="text-xs text-slate-400 font-semibold leading-relaxed max-w-sm">
                        Outline your objectives and our design team will assemble a definitive project strategy.
                      </p>
                    </div>

                    <div className="space-y-8">
                      {/* Name input - Animated Peer Floating Label */}
                      <div className="relative z-0 w-full mb-6 group text-left">
                        <input 
                          required
                          type="text"
                          name="name"
                          id="floating_name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder=" "
                          className="block py-3.5 px-0 w-full text-sm font-semibold text-white bg-transparent border-0 border-b border-white/10 appearance-none focus:outline-none focus:ring-0 focus:border-[#EC4899] peer transition-all font-sans"
                        />
                        <label 
                          htmlFor="floating_name" 
                          className="peer-focus:font-semibold absolute text-[10px] font-black uppercase tracking-widest text-slate-500 duration-300 transform -translate-y-6 scale-75 top-3.5 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-[#EC4899] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 font-sans select-none"
                        >
                          Full Name
                        </label>
                      </div>
                      
                      {/* Email input - Animated Peer Floating Label */}
                      <div className="relative z-0 w-full mb-6 group text-left">
                        <input 
                          required
                          type="email"
                          name="email"
                          id="floating_email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder=" "
                          className="block py-3.5 px-0 w-full text-sm font-semibold text-white bg-transparent border-0 border-b border-white/10 appearance-none focus:outline-none focus:ring-0 focus:border-[#EC4899] peer transition-all font-sans"
                        />
                        <label 
                          htmlFor="floating_email" 
                          className="peer-focus:font-semibold absolute text-[10px] font-black uppercase tracking-widest text-slate-500 duration-300 transform -translate-y-6 scale-75 top-3.5 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-[#EC4899] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 font-sans select-none"
                        >
                          Email Address
                        </label>
                      </div>

                      {/* Subject input - Animated Peer Floating Label */}
                      <div className="relative z-0 w-full mb-6 group text-left">
                        <input 
                          type="text"
                          name="subject"
                          id="floating_subject"
                          value={formData.subject}
                          onChange={handleChange}
                          placeholder=" "
                          className="block py-3.5 px-0 w-full text-sm font-semibold text-white bg-transparent border-0 border-b border-white/10 appearance-none focus:outline-none focus:ring-0 focus:border-[#EC4899] peer transition-all font-sans"
                        />
                        <label 
                          htmlFor="floating_subject" 
                          className="peer-focus:font-semibold absolute text-[10px] font-black uppercase tracking-widest text-slate-500 duration-300 transform -translate-y-6 scale-75 top-3.5 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-[#EC4899] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 font-sans select-none"
                        >
                          Project Subject
                        </label>
                      </div>

                      {/* Message input - Animated Peer Floating Label */}
                      <div className="relative z-0 w-full mb-6 group text-left">
                        <textarea 
                          required
                          name="message"
                          id="floating_message"
                          value={formData.message}
                          onChange={handleChange}
                          placeholder=" "
                          className="block py-3.5 px-0 w-full text-sm font-semibold text-white bg-transparent border-0 border-b border-white/10 appearance-none focus:outline-none focus:ring-0 focus:border-[#EC4899] peer transition-all resize-none h-20 font-sans"
                        />
                        <label 
                          htmlFor="floating_message" 
                          className="peer-focus:font-semibold absolute text-[10px] font-black uppercase tracking-widest text-slate-500 duration-300 transform -translate-y-6 scale-75 top-3.5 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-[#EC4899] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 font-sans select-none"
                        >
                          Project Brief
                        </label>
                      </div>
                    </div>

                    {error && (
                      <p className="text-red-400 text-[10px] font-bold pl-1 text-left font-sans">{error}</p>
                    )}

                    {/* Submit Pill Button */}
                    <motion.button 
                      type="submit"
                      disabled={loading}
                      variants={buttonHover}
                      whileHover="hover"
                      whileTap="tap"
                      className="w-full flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#EC4899] via-[#8B5CF6] to-[#06B6D4] py-4.5 text-xs font-black uppercase tracking-widest text-white transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:pointer-events-none"
                    >
                      {loading ? (
                        <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                      ) : (
                        <>
                          <span className="font-sans font-black">Transmit Request</span>
                          <ArrowRight className="w-4 h-4 text-white transition-transform duration-300 group-hover:translate-x-1" />
                        </>
                      )}
                    </motion.button>
                  </form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center text-center py-12 px-4 relative z-10"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-6 shadow-premium">
                      <CheckCircle2 className="w-7 h-7 text-emerald-400 animate-pulse" />
                    </div>
                    <h3 className="text-xl font-black text-white mb-2 font-sans tracking-tight">Transmission Transmitted</h3>
                    <p className="text-slate-400 text-xs leading-relaxed max-w-xs mb-8 font-sans font-semibold">
                      Your strategic requirements have been logged successfully. Our team will correspond within 12 business hours.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSuccess(false)}
                      className="px-6 py-3 rounded-full bg-white/5 border border-white/10 text-white hover:text-[#EC4899] hover:border-[#EC4899]/50 text-[10px] font-bold uppercase tracking-widest hover:bg-[#EC4899]/5 transition-all duration-300 shadow-premium cursor-pointer font-sans"
                    >
                      Transmit Another Message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
