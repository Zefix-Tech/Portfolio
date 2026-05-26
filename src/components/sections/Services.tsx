import React from 'react';
import { motion } from 'framer-motion';
import { Palette, Clapperboard, Sparkles, Layers, ArrowRight } from 'lucide-react';

const services = [
  {
    title: 'Brand Strategy & Systems',
    desc: 'Formulating unified visual identities, high-fidelity design specifications, and comprehensive design systems that secure market positioning.',
    icon: Palette,
  },
  {
    title: 'Cinematic Media Production',
    desc: 'Directing premium digital assets, high-impact motion guidelines, and custom media narratives optimized for strategic cross-channel engagement.',
    icon: Clapperboard,
  },
  {
    title: 'Positioning & Market Growth',
    desc: 'Executing rigorous, metrics-driven positioning models, product launch campaigns, and digital infrastructure that establish clear category authority.',
    icon: Sparkles,
  },
  {
    title: 'Interactive Engineering & Retainers',
    desc: 'Developing high-performance React architectures, custom SaaS dashboards, and scalable web systems backed by dedicated, strategic retention partnerships.',
    icon: Layers,
  }
];

const Services = () => {
  return (
    <section id="services" className="section-premium bg-[#F7F7F5] relative border-t border-black/[0.03] w-full text-left">
      <div className="container-custom">
        {/* Header Area */}
        <div className="max-w-3xl mb-16 lg:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/70 border border-black/[0.04] shadow-premium mb-6"
          >
            <span className="text-[10px] font-bold text-[#52525B] uppercase tracking-widest font-sans">
              Capabilities
            </span>
          </motion.div>
          
          <h2
            className="text-4xl sm:text-5xl font-bold tracking-tight text-[#111111] mb-5 font-sans leading-[1.02]"
          >
            Capabilities engineered for category leaders.
          </h2>
          
          <p
            className="text-[#52525B] text-base sm:text-lg leading-relaxed max-w-2xl font-sans font-medium"
          >
            We deploy senior creative partners, frontend engineers, and digital strategists to design, build, and scale high-fidelity products.
          </p>
        </div>

        {/* Expansive Balanced Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col justify-between p-8 sm:p-10 rounded-4xl bg-white/60 border border-black/[0.04] hover:bg-white hover:border-[#6E56CF]/25 hover:-translate-y-1.5 hover:shadow-premium-hover transition-all duration-500 shadow-premium min-h-[280px]"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#6E56CF]/5 to-[#4F46E5]/5 border border-[#6E56CF]/10 flex items-center justify-center mb-7 text-[#6E56CF] group-hover:bg-[#6E56CF] group-hover:text-white transition-all duration-500">
                  <service.icon className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-[#111111] mb-3 tracking-tight font-sans">
                  {service.title}
                </h3>
                <p className="text-[#52525B] text-sm leading-relaxed font-sans font-medium">
                  {service.desc}
                </p>
              </div>

              <div className="mt-8 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#71717A] group-hover:text-[#6E56CF] transition-colors duration-500">
                Explore Capability
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
