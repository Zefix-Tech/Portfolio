import React from 'react';
import Navbar from '@/components/Navbar';
import { motion } from 'framer-motion';
import { 
  BarChart3, 
  Upload, 
  FolderPlus, 
  Trash2, 
  Edit, 
  Eye,
  Plus
} from 'lucide-react';

const Dashboard = () => {
  const stats = [
    { label: 'Total Projects', value: '42', icon: BarChart3, color: 'text-blue-500' },
    { label: 'Media Items', value: '1,204', icon: Eye, color: 'text-purple-500' },
    { label: 'Client Requests', value: '8', icon: Plus, color: 'text-green-500' },
  ];

  return (
    <main className="min-h-screen bg-[#030303] text-white pt-32 pb-20 w-full text-left">
      <Navbar />
      
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-4xl font-black mb-2">Admin <span className="text-[#6E56CF]">Dashboard</span></h1>
            <p className="text-gray-500">Manage your portfolio, media, and client projects.</p>
          </div>
          <div className="flex gap-3">
            <button type="button" className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#6E56CF] text-white font-bold hover:glow transition-all">
              <Upload className="w-4 h-4" />
              Upload Media
            </button>
            <button type="button" className="flex items-center gap-2 px-6 py-3 rounded-xl glass border-white/10 hover:bg-white/5 font-bold transition-all">
              <FolderPlus className="w-4 h-4" />
              New Folder
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass p-6 rounded-3xl border-white/5"
            >
              <div className="flex justify-between items-start mb-4">
                <div className={stat.color}>
                  <stat.icon className="w-8 h-8" />
                </div>
                <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Stats</span>
              </div>
              <div className="text-3xl font-black mb-1">{stat.value}</div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Recent Media Table */}
        <div className="glass rounded-[2rem] border-white/5 overflow-hidden">
          <div className="p-8 border-b border-white/5 flex justify-between items-center">
            <h2 className="text-xl font-bold">Recent Uploads</h2>
            <button type="button" className="text-sm text-[#6E56CF] font-bold hover:underline">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-gray-500 text-sm border-b border-white/5">
                  <th className="px-8 py-4 font-semibold">Preview</th>
                  <th className="px-8 py-4 font-semibold">Name</th>
                  <th className="px-8 py-4 font-semibold">Category</th>
                  <th className="px-8 py-4 font-semibold">Date</th>
                  <th className="px-8 py-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {[1, 2, 3, 4, 5].map((i) => (
                  <tr key={i} className="hover:bg-white/[0.02] transition-colors">
                    <td className="px-8 py-4">
                      <div className="w-12 h-12 rounded-lg bg-neutral-800" />
                    </td>
                    <td className="px-8 py-4 font-medium text-gray-200">Portfolio_Item_{i}.jpg</td>
                    <td className="px-8 py-4 text-gray-400 text-sm">Posters</td>
                    <td className="px-8 py-4 text-gray-500 text-sm">Oct {10+i}, 2024</td>
                    <td className="px-8 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button type="button" className="p-2 rounded-lg hover:bg-white/5 text-gray-400 hover:text-white transition-colors">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button type="button" className="p-2 rounded-lg hover:bg-red-500/10 text-gray-400 hover:text-red-500 transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Dashboard;
