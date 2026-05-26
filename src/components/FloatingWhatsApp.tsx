'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

const FloatingWhatsApp = () => {
  return (
    <motion.a
      href="https://wa.me/your-number"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0.5, y: 50 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-8 right-8 z-[90] w-16 h-16 rounded-[2rem] bg-[#25D366] flex items-center justify-center shadow-[0_10px_40px_rgba(37,211,102,0.4)] group"
    >
      {/* Pulse Effect */}
      <div className="absolute inset-0 rounded-[2rem] bg-[#25D366] animate-ping opacity-20 pointer-events-none" />
      
      <MessageCircle className="w-8 h-8 text-white" />
      
      {/* Tooltip */}
      <div className="absolute right-full mr-4 px-4 py-2 rounded-xl glass border-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
        <span className="text-[10px] font-black text-white uppercase tracking-widest">Chat with Strategist</span>
      </div>
    </motion.a>
  );
};

export default FloatingWhatsApp;
