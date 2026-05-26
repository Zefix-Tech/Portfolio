import React from 'react';
import Navbar from '@/components/Navbar';
import { motion } from 'framer-motion';
import { Code, Globe, ArrowRight } from 'lucide-react';

const LoginPage = () => {
  return (
    <main className="min-h-screen bg-[#030303] text-white flex items-center justify-center p-6 relative overflow-hidden w-full text-left">
      <Navbar />
      
      {/* Decorative Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#6E56CF]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#4F46E5]/10 rounded-full blur-[120px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md glass-morphism p-10 rounded-[3rem] border-white/5 relative z-10"
      >
        <div className="text-center mb-10">
          <h1 className="text-3xl font-black mb-3">Welcome <span className="text-[#6E56CF]">Back</span></h1>
          <p className="text-gray-500 text-sm">Access your creative portal and manage projects.</p>
        </div>

        <div className="space-y-4 mb-8">
          <button type="button" className="w-full py-4 px-6 rounded-2xl bg-white text-black font-bold flex items-center justify-center gap-3 hover:bg-white/90 transition-all group">
            <Globe size={20} className="text-red-500" />
            Continue with Google
          </button>
          <button type="button" className="w-full py-4 px-6 rounded-2xl bg-white/5 border border-white/10 text-white font-bold flex items-center justify-center gap-3 hover:bg-white/10 transition-all">
            <Code size={20} />
            Continue with GitHub
          </button>
        </div>

        <div className="relative mb-8 text-center">
          <hr className="border-white/10" />
          <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#0a0a0a] px-4 text-xs font-bold text-gray-500 uppercase tracking-widest">
            or use email
          </span>
        </div>

        <form className="space-y-6">
          <div>
            <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-2 ml-1">Email Address</label>
            <input 
              type="email" 
              placeholder="name@company.com"
              className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:outline-none focus:border-[#6E56CF] transition-all"
            />
          </div>
          <div>
            <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-2 ml-1">Password</label>
            <input 
              type="password" 
              placeholder="••••••••"
              className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:outline-none focus:border-[#6E56CF] transition-all"
            />
          </div>
          <button type="submit" className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#6E56CF] to-[#4F46E5] text-white font-black text-lg hover:glow transition-all flex items-center justify-center gap-2 group">
            Login
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-gray-500">
          Don't have an account? <span className="text-white font-bold cursor-pointer hover:underline">Request Access</span>
        </p>
      </motion.div>
    </main>
  );
};

export default LoginPage;
