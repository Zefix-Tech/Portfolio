import React from 'react';
import Navbar from '@/components/Navbar';
import { motion } from 'framer-motion';
import { Camera, PenTool, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const contentTypes = [
  {
    title: 'Visual Storytelling',
    desc: 'Cinematic visual narratives meticulously crafted to evoke deep emotional resonance and brand loyalty.',
    icon: Camera,
    color: 'from-purple-500/30 to-blue-500/30',
    features: ['High-Fidelity Videography', 'Cinematic Color Grading', 'Dynamic Motion Graphics']
  },
  {
    title: 'Strategic Copywriting',
    desc: 'High-impact editorial strategy that transforms complex brand messaging into compelling digital experiences.',
    icon: PenTool,
    color: 'from-blue-500/30 to-cyan-500/30',
    features: ['Editorial Strategy', 'Brand Tone Definition', 'Conversion Optimization']
  },
  {
    title: 'Social Architecture',
    desc: 'Architecting viral-ready social ecosystems that dominate modern algorithms and drive organic reach.',
    icon: Sparkles,
    color: 'from-cyan-500/30 to-violet-500/30',
    features: ['Algorithm Optimization', 'Content Scheduling', 'Engagement Strategy']
  }
];

export default function ContentCreationPage() {
  return (
    <main className="min-h-screen bg-black text-white w-full text-left">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-48 pb-32 sm:pt-64 sm:pb-48 relative overflow-hidden">
        <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] bg-[#6E56CF]/10 blur-[130px] rounded-full pointer-events-none" />
        <div className="container-custom relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="flex items-center justify-center gap-4 mb-10"
          >
            <div className="w-12 h-px bg-[#6E56CF]/40" />
            <span className="text-[10px] font-black uppercase tracking-[0.6em] text-[#6E56CF]">Content Engineering</span>
            <div className="w-12 h-px bg-[#6E56CF]/40" />
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-black mb-16 sm:mb-24 tracking-tight leading-none"
          >
            Defining <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6E56CF] via-[#4F46E5] to-[#0EA5E9]">Modern Narrative</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="max-w-4xl mx-auto text-lg sm:text-2xl text-white/30 font-medium leading-relaxed"
          >
            We transform brand identities into cinematic digital experiences through high-fidelity content creation and strategic storytelling.
          </motion.p>
        </div>
      </section>

      {/* Service Pillars */}
      <section className="py-24 bg-[#050505] border-t border-white/[0.03]">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 sm:gap-20">
            {contentTypes.map((type, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#6E56CF]/10 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700 rounded-[4rem]" />
                <div className="relative glass p-12 sm:p-16 rounded-[4.5rem] h-full flex flex-col border-white/[0.03] group-hover:border-white/[0.08] transition-all duration-700">
                  <div className={cn("w-20 h-20 rounded-3xl bg-gradient-to-br flex items-center justify-center mb-12 transition-all duration-700 group-hover:scale-110 group-hover:rotate-12", type.color)}>
                    <type.icon className="text-white w-8 h-8" />
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-black text-white mb-8 tracking-tighter group-hover:text-[#6E56CF] transition-colors duration-500">{type.title}</h2>
                  <p className="text-white/30 text-lg leading-relaxed font-medium mb-12">
                    {type.desc}
                  </p>
                  
                  <ul className="space-y-6 mb-12">
                    {type.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-4 text-sm font-black text-white/20 group-hover:text-white/40 transition-colors uppercase tracking-[0.2em]">
                        <CheckCircle2 className="w-5 h-5 text-[#6E56CF]" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <button type="button" className="mt-auto flex items-center justify-between w-full pt-8 border-t border-white/[0.03] group/btn">
                    <span className="text-[10px] font-black uppercase tracking-[0.5em] text-white/20 group-hover:text-white transition-colors">Initiate Service</span>
                    <div className="w-12 h-12 rounded-full glass flex items-center justify-center transition-all duration-500 group-hover/btn:bg-[#6E56CF] group-hover/btn:text-white">
                      <ArrowRight className="w-5 h-5" />
                    </div>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Strategic Call to Action */}
      <section className="py-32 relative overflow-hidden bg-black">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-[70%] bg-[#6E56CF]/5 blur-[130px] rounded-full pointer-events-none" />
        <div className="container-custom relative z-10 text-center">
          <h2 className="text-4xl sm:text-6xl font-black mb-16 sm:mb-24 tracking-tight leading-none">
            Scale Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6E56CF] via-[#4F46E5] to-[#0EA5E9]">Digital Legacy</span>
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-10">
            <button type="button" className="px-16 py-8 text-lg rounded-[2.5rem] bg-[#6E56CF] text-white font-bold hover:glow transition-all">
              Request Custom Strategy
            </button>
            <button type="button" className="text-sm font-black text-white/40 uppercase tracking-[0.4em] hover:text-white transition-all duration-300 py-4 px-10">
              View Production Suite
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
