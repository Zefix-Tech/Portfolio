import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import { motion } from 'framer-motion';
import { Upload, FileText, Send, Clock, CheckCircle2 } from 'lucide-react';

const ClientPortal = () => {
  const [isUploading, setIsUploading] = useState(false);

  return (
    <main className="min-h-screen bg-[#030303] text-white pt-32 pb-20 w-full text-left">
      <Navbar />
      
      <div className="container mx-auto px-6">
        <header className="mb-12">
          <h1 className="text-4xl font-black mb-2">Client <span className="text-[#6E56CF]">Portal</span></h1>
          <p className="text-gray-500">Submit requirements and track your project progress.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Submit Section */}
          <div className="lg:col-span-2 space-y-8">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass p-8 rounded-[2.5rem] border-white/5"
            >
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <Send className="text-[#6E56CF]" />
                Submit New Request
              </h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-gray-400 mb-2 uppercase tracking-widest">Project Type</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:outline-none focus:border-[#6E56CF] transition-all cursor-pointer">
                    <option className="bg-[#111]">Video Editing</option>
                    <option className="bg-[#111]">Poster Design</option>
                    <option className="bg-[#111]">Branding</option>
                    <option className="bg-[#111]">Social Media Campaign</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-400 mb-2 uppercase tracking-widest">Project Notes</label>
                  <textarea 
                    placeholder="Describe your vision, goals, and any specific requirements..."
                    className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white h-40 focus:outline-none focus:border-[#6E56CF] transition-all resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-400 mb-2 uppercase tracking-widest">Reference Files</label>
                  <div className="border-2 border-dashed border-white/10 rounded-2xl p-12 text-center hover:border-[#6E56CF]/50 transition-colors cursor-pointer group">
                    <Upload className="w-10 h-10 mx-auto mb-4 text-gray-500 group-hover:text-[#6E56CF] transition-colors" />
                    <p className="text-gray-400">Drag & drop images/videos or <span className="text-white font-bold underline">browse files</span></p>
                    <p className="text-xs text-gray-600 mt-2">Max file size: 500MB</p>
                  </div>
                </div>

                <button type="button" className="w-full py-5 rounded-2xl bg-[#6E56CF] text-white font-black text-lg hover:glow transition-all">
                  Submit Project Request
                </button>
              </div>
            </motion.div>
          </div>

          {/* Sidebar / Status */}
          <div className="space-y-8">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass p-8 rounded-[2.5rem] border-white/5"
            >
              <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                <Clock className="text-yellow-500" />
                Active Projects
              </h3>
              <div className="space-y-4">
                {[
                  { name: 'Fitness Brand Video', status: 'In Progress', progress: 65 },
                  { name: 'YouTube Thumbnail Pack', status: 'Reviewing', progress: 90 },
                ].map((p, i) => (
                  <div key={i} className="p-4 rounded-2xl bg-white/5 border border-white/10">
                    <div className="flex justify-between items-center mb-2">
                      <p className="font-bold text-sm">{p.name}</p>
                      <span className="text-[10px] font-black uppercase bg-[#6E56CF]/20 text-[#6E56CF] px-2 py-0.5 rounded-full">{p.status}</span>
                    </div>
                    <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-[#6E56CF]" style={{ width: `${p.progress}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="glass p-8 rounded-[2.5rem] border-white/5"
            >
              <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                <CheckCircle2 className="text-[#6E56CF]" />
                Resources
              </h3>
              <ul className="space-y-4">
                {['Brand Questionnaire', 'Asset Upload Guide', 'Revision Policy'].map((r) => (
                  <li key={r} className="flex items-center gap-3 text-sm text-gray-400 hover:text-white cursor-pointer group">
                    <FileText className="w-4 h-4 group-hover:text-[#6E56CF]" />
                    {r}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ClientPortal;
