import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  const metrics = [
    { label: 'Active Partners', value: '48+' },
    { label: 'Products Launched', value: '120+' },
    { label: 'Capital Secured by Partners', value: '$1.4B+' },
  ];

  const handleStartProject = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const contactSec = document.getElementById('contact');
    if (contactSec) {
      contactSec.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-[95vh] lg:min-h-screen flex items-center pt-32 pb-20 lg:pt-40 lg:pb-24 overflow-hidden bg-[#F7F7F5] w-full text-left">
      {/* Luxurious ambient background glowing orbs */}
      <div className="absolute top-[8%] left-[-10%] w-[55%] h-[55%] bg-[#6E56CF]/4 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[5%] right-[-10%] w-[45%] h-[45%] bg-[#0EA5E9]/4 blur-[130px] rounded-full pointer-events-none" />

      <div className="container-custom relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* LEFT SIDE: Headings, CTAs, and Metrics (7 columns) */}
          <div className="lg:col-span-7 flex flex-col items-start text-left w-full">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/70 border border-black/[0.04] shadow-premium mb-6"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#6E56CF]" />
              <span className="text-[10px] font-bold text-[#52525B] uppercase tracking-widest font-sans">
                Aesthetics & Systems
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="font-bold tracking-tight text-[#111111] leading-[0.9] mb-6 font-sans w-full"
              style={{ fontSize: 'clamp(56px, 7.5vw, 102px)' }}
            >
              Engineering <br />
              <span className="font-serif italic font-normal text-accent-gradient">high-fidelity</span> <br />
              digital systems.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-[#52525B] text-base sm:text-lg leading-relaxed max-w-2xl mb-10 font-sans font-medium"
            >
              We operate at the precise intersection of cinematic design direction and robust frontend engineering. We partner with forward-thinking startups and modern enterprises to deploy products that command industry authority.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mb-16"
            >
              <button 
                type="button"
                onClick={handleStartProject}
                className="relative w-full sm:w-auto overflow-hidden rounded-full p-[1px] group cursor-pointer shadow-premium"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-[#6E56CF] via-[#4F46E5] to-[#0EA5E9] rounded-full animate-pulse-slow" />
                <div className="relative bg-[#111111] group-hover:bg-transparent transition-colors duration-300 rounded-full px-9 py-4 flex items-center justify-center gap-2">
                  <span className="font-semibold text-[#F7F7F5] group-hover:text-[#111111] text-xs tracking-widest uppercase transition-colors duration-300">Partner With Us</span>
                  <ArrowRight className="w-4 h-4 text-white group-hover:text-[#111111] transition-all duration-300 group-hover:translate-x-0.5" />
                </div>
              </button>
              
              <Link to="/portfolio" className="w-full sm:w-auto">
                <button type="button" className="w-full sm:w-auto px-9 py-4 rounded-full bg-white/70 border border-black/[0.04] text-[#111111] text-xs font-bold uppercase tracking-widest hover:bg-white transition-all shadow-premium flex items-center justify-center gap-2 cursor-pointer group">
                  Explore Index
                  <ArrowUpRight className="w-4 h-4 text-[#52525B] group-hover:text-black transition-colors" />
                </button>
              </Link>
            </motion.div>

            {/* Metrics Grid */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.2 }}
              className="grid grid-cols-3 gap-8 sm:gap-12 border-t border-black/[0.05] pt-8 w-full max-w-xl"
            >
              {metrics.map((metric, idx) => (
                <div key={idx} className="flex flex-col text-left">
                  <span className="text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight font-sans">
                    {metric.value}
                  </span>
                  <span className="text-[10px] font-bold text-[#71717A] uppercase tracking-widest mt-1.5 font-sans">
                    {metric.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* RIGHT SIDE: Immersive and Majestic Glass Bento Showcase Card (5 columns) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end items-center w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-[460px] aspect-[4/5] sm:aspect-square lg:aspect-[4/5]"
            >
              {/* Luxury glass panel */}
              <div className="absolute inset-0 bg-white/75 rounded-[2.5rem] border border-black/[0.04] p-8 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.02)] overflow-hidden flex flex-col justify-between group hover:border-black/[0.06] transition-all duration-500">
                {/* Panel Header */}
                <div className="flex justify-between items-center pb-5 border-b border-black/[0.03]">
                  <div className="flex gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-black/10" />
                    <div className="w-2.5 h-2.5 rounded-full bg-black/10" />
                    <div className="w-2.5 h-2.5 rounded-full bg-black/10" />
                  </div>
                  <span className="text-[10px] font-bold text-[#71717A] uppercase tracking-widest font-sans">
                    System Architecture
                  </span>
                </div>

                {/* Main Visual content */}
                <div className="my-auto py-8 flex flex-col gap-5 relative text-left">
                  {/* Subtle purple gradient spotlight inside */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-[#6E56CF]/4 rounded-full blur-3xl pointer-events-none" />
                  
                  <h3 className="text-3xl sm:text-4xl font-serif font-bold tracking-tight text-[#111111]">
                    Aura Interactive
                  </h3>
                  
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3.5 py-1.5 rounded-full bg-white border border-black/[0.03] text-[10px] font-bold text-[#52525B] shadow-premium">
                      Component Library
                    </span>
                    <span className="px-3.5 py-1.5 rounded-full bg-white border border-black/[0.03] text-[10px] font-bold text-[#52525B] shadow-premium">
                      Micro-Interactions
                    </span>
                  </div>
                  
                  <p className="text-[#52525B] text-sm leading-relaxed max-w-sm font-sans font-medium">
                    Deploying fluid design systems and next-generation interactive components for high-growth software and FinTech enterprise portals.
                  </p>
                </div>

                {/* Panel Footer */}
                <div className="flex justify-between items-center pt-5 border-t border-black/[0.03]">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#6E56CF]/10 to-[#4F46E5]/10 border border-[#6E56CF]/10 flex items-center justify-center">
                      <span className="text-[10px] font-extrabold text-[#6E56CF]">AU</span>
                    </div>
                    <span className="text-xs font-bold text-[#52525B]">Featured Framework</span>
                  </div>
                  
                  <Link to="/portfolio" className="text-xs font-bold text-[#111111] hover:text-[#6E56CF] flex items-center gap-1.5 transition-colors group/link">
                    Analyze Architecture 
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/link:translate-x-0.5" />
                  </Link>
                </div>
              </div>

              {/* Decorative premium accents */}
              <motion.div 
                animate={{ y: [-6, 6, -6] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -right-4 top-14 w-16 h-16 bg-white/75 rounded-2xl border border-black/[0.03] backdrop-blur-2xl pointer-events-none shadow-premium hidden sm:block"
              />
              <motion.div 
                animate={{ y: [6, -6, 6] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                className="absolute -left-4 bottom-10 w-20 h-20 bg-white/75 rounded-[1.5rem] border border-black/[0.03] backdrop-blur-2xl pointer-events-none shadow-premium hidden sm:block"
              />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
