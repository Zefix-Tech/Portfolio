import React from 'react';
import { Link } from 'react-router-dom';
import { motion, Variants } from 'framer-motion';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Heart,
  ExternalLink
} from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  // Social hover variant for framer-motion micro-interactions
  const buttonHover: Variants = {
    hover: {
      scale: 1.03,
      transition: { duration: 0.2 }
    },
    tap: { scale: 0.98 }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as any } }
  };

  return (
    <footer className="relative w-full overflow-hidden bg-[#070B14] text-left border-t border-white/[0.03]">
      {/* Thin Premium Accent Gradient Top Border */}
      <div className="h-[2px] w-full bg-gradient-to-r from-[#EC4899] via-[#8B5CF6] to-[#06B6D4]" />
      
      {/* Background glow effects to finish the site with depth */}
      <div className="absolute bottom-0 left-[-5%] -z-10 h-[250px] w-[400px] rounded-full bg-[#EC4899]/3 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-[-5%] -z-10 h-[250px] w-[400px] rounded-full bg-[#06B6D4]/3 blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 pt-20 pb-10 sm:px-8 lg:px-12 relative z-10">
        
        {/* Responsive Grid System (Awwwards Style) */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-12 gap-x-8 gap-y-12 mb-16"
        >
          
          {/* Brand Overview - 4 Columns */}
          <motion.div variants={itemVariants} className="col-span-2 lg:col-span-4 flex flex-col items-start text-left">
            <Link to="/" className="flex items-center gap-3.5 mb-5 group cursor-pointer select-none">
              <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-[#EC4899] to-[#8B5CF6] p-[1px] transition-all duration-500 group-hover:scale-105">
                <div className="flex h-full w-full items-center justify-center rounded-[7px] bg-[#070B14] transition-colors duration-500">
                  <span className="font-serif text-sm font-black tracking-tighter text-white">C</span>
                </div>
              </div>
              <div className="flex flex-col text-left">
                <span className="font-sans text-sm font-black uppercase tracking-widest text-white leading-none mb-0.5">
                  Creative<span className="text-[#EC4899]">Core</span>
                </span>
                <span className="font-sans text-[7px] font-extrabold uppercase tracking-widest text-slate-500 leading-none">
                  Digital Studio
                </span>
              </div>
            </Link>

            <p className="font-sans text-xs font-semibold leading-relaxed text-slate-400 max-w-xs mb-6 text-left">
              Architecting high-fidelity design standards, modular guidelines, and performant digital infrastructures optimized for elite brands.
            </p>

            <span className="text-[7px] font-black uppercase tracking-[0.25em] text-[#8B5CF6] block mb-2 select-none">STUDIO IDENTITY</span>
            <span className="font-sans text-[10px] font-bold text-white uppercase tracking-widest leading-none">
              Aesthetics & Systems
            </span>
          </motion.div>

          {/* Navigation Links - 2 Columns */}
          <motion.div variants={itemVariants} className="col-span-1 lg:col-span-2 flex flex-col items-start text-left">
            <h4 className="font-sans text-[9px] font-black uppercase tracking-[0.25em] text-[#EC4899] mb-5 select-none">
              Navigation
            </h4>
            <ul className="space-y-3.5">
              {[
                { name: 'Home', path: '/' },
                { name: 'Services', path: '/#services' },
                { name: 'Portfolio', path: '/portfolio' },
                { name: 'About', path: '/#about' }
              ].map((link) => (
                <li key={link.name}>
                  {link.path.startsWith('/#') ? (
                    <a 
                      href={link.path}
                      className="group inline-flex items-center text-xs font-bold text-slate-400 transition-all duration-300 hover:text-white"
                    >
                      <span className="transition-transform duration-300 group-hover:translate-x-0.5">
                        {link.name}
                      </span>
                    </a>
                  ) : (
                    <Link 
                      to={link.path}
                      className="group inline-flex items-center text-xs font-bold text-slate-400 transition-all duration-300 hover:text-white"
                    >
                      <span className="transition-transform duration-300 group-hover:translate-x-0.5">
                        {link.name}
                      </span>
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Capabilities - 2 Columns */}
          <motion.div variants={itemVariants} className="col-span-1 lg:col-span-2 flex flex-col items-start text-left">
            <h4 className="font-sans text-[9px] font-black uppercase tracking-[0.25em] text-[#8B5CF6] mb-5 select-none">
              Capabilities
            </h4>
            <ul className="space-y-3.5">
              {[
                'Brand Strategy',
                'Media Production',
                'Growth Positioning',
                'Interactive Engineering'
              ].map((cap) => (
                <li key={cap} className="text-xs font-bold text-slate-400 hover:text-white transition-colors duration-300 cursor-default select-none">
                  {cap}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Social Architecture - 2 Columns */}
          <motion.div variants={itemVariants} className="col-span-1 lg:col-span-2 flex flex-col items-start text-left">
            <h4 className="font-sans text-[9px] font-black uppercase tracking-[0.25em] text-[#06B6D4] mb-5 select-none">
              Architecture
            </h4>
            <ul className="space-y-3.5">
              {[
                { name: 'Twitter / X', href: '#' },
                { name: 'LinkedIn', href: '#' },
                { name: 'Dribbble', href: '#' },
                { name: 'GitHub', href: '#' }
              ].map((social) => (
                <li key={social.name}>
                  <a 
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 text-xs font-bold text-slate-400 transition-all duration-300 hover:text-white"
                  >
                    <span className="transition-transform duration-300 group-hover:translate-x-0.5">
                      {social.name}
                    </span>
                    <ExternalLink className="w-2.5 h-2.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-slate-500" />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Direct Inquiries - 2 Columns */}
          <motion.div variants={itemVariants} className="col-span-1 lg:col-span-2 flex flex-col items-start text-left">
            <h4 className="font-sans text-[9px] font-black uppercase tracking-[0.25em] text-slate-400 mb-5 select-none">
              Inquiries
            </h4>
            <ul className="space-y-4">
              <li className="flex flex-col text-left">
                <span className="text-[7px] font-black text-slate-500 uppercase tracking-widest mb-0.5 select-none">EMAIL</span>
                <a href="mailto:hello@creativecore.com" className="text-xs font-bold text-slate-300 hover:text-[#EC4899] transition-colors break-all">
                  hello@creativecore.com
                </a>
              </li>
              <li className="flex flex-col text-left">
                <span className="text-[7px] font-black text-slate-500 uppercase tracking-widest mb-0.5 select-none">VOICE</span>
                <a href="tel:+15552673788" className="text-xs font-bold text-slate-300 hover:text-[#EC4899] transition-colors">
                  +1 (555) 267-3788
                </a>
              </li>
              <li className="flex flex-col text-left">
                <span className="text-[7px] font-black text-slate-500 uppercase tracking-widest mb-0.5 select-none">LOCATION</span>
                <span className="text-xs font-bold text-slate-300 select-none">
                  San Francisco, CA
                </span>
              </li>
            </ul>
          </motion.div>

        </motion.div>

        {/* Minimal Copyright Bottom Bar */}
        <div className="border-t border-white/5 pt-8 mt-12 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left select-none">
          <p className="font-sans text-[10px] font-bold text-slate-500 uppercase tracking-widest">
            © {currentYear} CREATIVECORE® DIGITAL STUDIO. ALL RIGHTS RESERVED.
          </p>
          <div className="flex items-center gap-4">
            <p className="font-sans text-[10px] font-bold text-slate-500 uppercase tracking-widest">
              Crafted with precision by <span className="text-white">CreativeCore</span>
            </p>
            <div className="h-3 w-[1px] bg-white/10 hidden sm:block" />
            <div className="flex items-center gap-1 font-sans text-[10px] font-bold text-slate-500 uppercase tracking-widest">
              <span>Made in</span>
              <Heart className="h-3 w-3 text-[#F43F5E] fill-[#F43F5E] animate-[pulse_1.5s_infinite]" />
              <span>SF</span>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
