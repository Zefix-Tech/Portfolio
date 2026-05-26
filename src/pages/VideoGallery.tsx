import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X, Clock, Eye } from 'lucide-react';

const videos = [
  { id: 1, title: 'Corporate Brand Story', duration: '2:30', views: '1.2k', thumbnail: 'bg-blue-900/20' },
  { id: 2, title: 'Product Launch Reveal', duration: '1:15', views: '3.4k', thumbnail: 'bg-purple-900/20' },
  { id: 3, title: 'Music Video Edit', duration: '3:45', views: '12k', thumbnail: 'bg-red-900/20' },
  { id: 4, title: 'Event Highlights 2024', duration: '1:50', views: '800', thumbnail: 'bg-emerald-900/20' },
  { id: 5, title: 'Animated Promo Clip', duration: '0:45', views: '5k', thumbnail: 'bg-amber-900/20' },
  { id: 6, title: 'Customer Success Story', duration: '4:10', views: '900', thumbnail: 'bg-indigo-900/20' },
];

const VideoGalleryPage = () => {
  const [selectedVideo, setSelectedVideo] = useState<null | typeof videos[0]>(null);

  return (
    <main className="min-h-screen bg-[#030303] text-white pt-32 pb-20 w-full text-left">
      <Navbar />
      
      <div className="container mx-auto px-6">
        <header className="mb-16 text-left">
          <h1 className="text-5xl font-black mb-4">Video <span className="text-[#6E56CF]">Showcase</span></h1>
          <p className="text-gray-400 max-w-xl">
            Cinematic storytelling and high-energy edits. Browse our collection of motion picture work.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {videos.map((video) => (
            <motion.div
              key={video.id}
              whileHover={{ y: -10 }}
              className="group cursor-pointer"
              onClick={() => setSelectedVideo(video)}
            >
              <div className={`aspect-video rounded-[2rem] ${video.thumbnail} border border-white/5 relative overflow-hidden flex items-center justify-center`}>
                <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center group-hover:scale-125 transition-transform duration-500">
                  <Play className="text-white fill-white ml-1" />
                </div>
                
                {/* Duration Badge */}
                <div className="absolute bottom-4 right-4 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[10px] font-bold">
                  {video.duration}
                </div>
              </div>
              
              <div className="mt-6 text-left">
                <h3 className="text-xl font-bold mb-2 group-hover:text-[#6E56CF] transition-colors">{video.title}</h3>
                <div className="flex items-center gap-4 text-xs text-gray-500 font-medium">
                  <span className="flex items-center gap-1"><Clock size={14} /> {video.duration}</span>
                  <span className="flex items-center gap-1"><Eye size={14} /> {video.views} views</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Video Modal */}
        <AnimatePresence>
          {selectedVideo && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/90 backdrop-blur-xl"
              onClick={() => setSelectedVideo(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="w-full max-w-5xl aspect-video bg-neutral-900 rounded-[2.5rem] overflow-hidden relative border border-white/10"
                onClick={(e) => e.stopPropagation()}
              >
                <button 
                  type="button"
                  className="absolute top-6 right-6 z-50 w-12 h-12 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer text-white"
                  onClick={() => setSelectedVideo(null)}
                >
                  <X />
                </button>
                <div className="w-full h-full flex flex-col items-center justify-center text-center p-12">
                  <div className="w-20 h-20 rounded-full bg-[#6E56CF]/20 flex items-center justify-center mb-6">
                    <Play size={40} className="text-[#6E56CF] fill-[#6E56CF] ml-2" />
                  </div>
                  <h2 className="text-3xl font-black mb-4">{selectedVideo.title}</h2>
                  <p className="text-gray-500">Video Player Integration (YouTube/Vimeo/Cloudinary)</p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
};

export default VideoGalleryPage;
