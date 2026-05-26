'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Lock, User, Globe, ChevronRight, Check } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { cn } from '@/lib/utils';

const AuthModal = () => {
  const { isAuthModalOpen, setAuthModalOpen, login } = useAuth();
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [role, setRole] = useState<'Client' | 'Creator' | 'Admin'>('Client');
  const [email, setEmail] = useState('');

  if (!isAuthModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email || 'user@example.com', role);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/60 backdrop-blur-md"
          onClick={() => setAuthModalOpen(false)}
        />

        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="relative w-full max-w-lg glass-morphism p-8 md:p-12 rounded-[3rem] border-white/10 shadow-2xl overflow-hidden"
        >
          {/* Decorative gradients */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-secondary/20 rounded-full blur-3xl" />

          <button
            onClick={() => setAuthModalOpen(false)}
            className="absolute top-6 right-6 p-2 rounded-full hover:bg-white/5 text-gray-400 transition-colors"
          >
            <X size={20} />
          </button>

          <div className="text-center mb-8">
            <h2 className="text-3xl font-black mb-2">
              {mode === 'signin' ? 'Welcome Back' : 'Create Account'}
            </h2>
            <p className="text-gray-400 text-sm">
              {mode === 'signin' 
                ? 'Enter your credentials to access your portal' 
                : 'Join the next generation of creative creators'}
            </p>
          </div>

          <div className="flex gap-2 p-1 bg-white/5 rounded-2xl mb-8">
            <button
              onClick={() => setMode('signin')}
              className={cn(
                "flex-1 py-2.5 rounded-xl text-sm font-bold transition-all",
                mode === 'signin' ? "bg-white text-black shadow-lg" : "text-gray-400 hover:text-white"
              )}
            >
              Sign In
            </button>
            <button
              onClick={() => setMode('signup')}
              className={cn(
                "flex-1 py-2.5 rounded-xl text-sm font-bold transition-all",
                mode === 'signup' ? "bg-white text-black shadow-lg" : "text-gray-400 hover:text-white"
              )}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {mode === 'signup' && (
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-primary/50 transition-all placeholder:text-gray-600"
                  required
                />
              </div>
            )}

            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-primary/50 transition-all placeholder:text-gray-600"
                required
              />
            </div>

            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
              <input
                type="password"
                placeholder="Password"
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-primary/50 transition-all placeholder:text-gray-600"
                required
              />
            </div>

            {mode === 'signup' && (
              <div className="space-y-3">
                <label className="block text-xs font-black text-gray-500 uppercase tracking-widest ml-1">Select Your Role</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['Client', 'Creator', 'Admin'] as const).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRole(r)}
                      className={cn(
                        "py-3 rounded-xl border text-xs font-bold transition-all flex items-center justify-center gap-2",
                        role === r 
                          ? "bg-primary/20 border-primary text-primary" 
                          : "bg-white/5 border-white/10 text-gray-400 hover:border-white/20"
                      )}
                    >
                      {role === r && <Check size={12} />}
                      {r}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex items-center justify-between px-1">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input type="checkbox" className="w-4 h-4 rounded border-white/10 bg-white/5 text-primary focus:ring-primary" />
                <span className="text-xs text-gray-500 group-hover:text-gray-400 transition-colors">Remember me</span>
              </label>
              <button type="button" className="text-xs font-bold text-primary hover:underline">Forgot Password?</button>
            </div>

            <button className="w-full py-4 rounded-2xl bg-gradient-to-r from-primary to-secondary text-white font-black text-lg hover:glow transition-all flex items-center justify-center gap-2 group">
              {mode === 'signin' ? 'Access Portal' : 'Create Account'}
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <div className="relative my-8 text-center">
            <hr className="border-white/10" />
            <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#0a0a0a] px-4 text-[10px] font-black text-gray-500 uppercase tracking-widest">
              or connect with
            </span>
          </div>

          <button className="w-full py-4 rounded-2xl bg-white text-black font-bold flex items-center justify-center gap-3 hover:bg-white/90 transition-all shadow-xl">
            <Globe size={20} className="text-red-500" />
            Continue with Google
          </button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default AuthModal;
