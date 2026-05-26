import React, { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Hash, 
  Palette, 
  Clapperboard, 
  Sparkles, 
  Layers, 
  Search, 
  ArrowRight,
  ChevronRight,
  ImageOff
} from 'lucide-react';
import { collection, getDocs, addDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';

interface Project {
  id: string;
  title: string;
  description: string;
  coverImage: string;
  category: string;
}

const categories = [
  { id: 'all', name: 'Index', icon: Hash },
  { id: 'Strategic Branding', name: 'Brand Systems', icon: Palette },
  { id: 'Content Creation', name: 'Media Production', icon: Clapperboard },
  { id: 'Social Media Strategy', name: 'Growth Positioning', icon: Sparkles },
  { id: 'Full Digital Retainer', name: 'Interactive Engineering', icon: Layers },
];

const DEFAULT_PROJECTS: Omit<Project, 'id'>[] = [
  {
    title: 'Nexus Design System',
    description: 'Architecting unified visual languages, robust design libraries, and layout guidelines for leading enterprise FinTech platforms.',
    coverImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop',
    category: 'Strategic Branding'
  },
  {
    title: 'Vortex Platform Amplify',
    description: 'Deploying high-impact motion guidelines, strategic media assets, and structured launch frameworks that optimized product awareness.',
    coverImage: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=800&auto=format&fit=crop',
    category: 'Social Media Strategy'
  },
  {
    title: 'Aura Interactive',
    description: 'Designing fluid web interfaces, fast-loading component libraries, and interactive systems that command massive consumer engagement.',
    coverImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop',
    category: 'Content Creation'
  },
  {
    title: 'Zenith SaaS Suite',
    description: 'Developing lightning-fast React platforms, advanced SaaS dashboards, and scalable web architectures backed by long-term strategic support.',
    coverImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop',
    category: 'Full Digital Retainer'
  }
];

const cleanUrl = (url: string) => {
  if (!url) return '';
  if (url.includes('photo-1618005198143-e5283b519a7f')) {
    return 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop';
  }
  return url;
};

export default function PortfolioPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        console.log("Initiating Firestore query for Portfolio page...");
        const querySnapshot = await getDocs(collection(db, 'projects'));
        
        if (querySnapshot.empty) {
          console.log("Projects empty in Firestore. Seeding default catalog...");
          const promises = DEFAULT_PROJECTS.map(proj => 
            addDoc(collection(db, 'projects'), {
              title: proj.title,
              description: proj.description,
              coverImage: proj.coverImage,
              thumbnailUrl: proj.coverImage,
              category: proj.category,
              createdAt: new Date().toISOString()
            })
          );
          await Promise.all(promises);
          
          const refetchedSnapshot = await getDocs(collection(db, 'projects'));
          const items = refetchedSnapshot.docs.map(doc => {
            const data = doc.data();
            const mappedProj = {
              id: doc.id,
              title: data.title || '',
              description: data.description || '',
              coverImage: cleanUrl(data.coverImage || data.thumbnailUrl || data.mediaUrl || ''),
              category: data.category || ''
            };
            return mappedProj;
          });
          setProjects(items);
        } else {
          const items = querySnapshot.docs.map(doc => {
            const data = doc.data();
            const mappedProj = {
              id: doc.id,
              title: data.title || '',
              description: data.description || '',
              coverImage: cleanUrl(data.coverImage || data.thumbnailUrl || data.mediaUrl || ''),
              category: data.category || ''
            };
            return mappedProj;
          });
          setProjects(items);
        }
      } catch (err) {
        console.error('Failed to load portfolio from Firestore. Activating safe fallbacks.', err);
        const items = DEFAULT_PROJECTS.map((proj, idx) => ({
          id: String(idx + 1),
          ...proj
        }));
        setProjects(items);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const filteredProjects = projects.filter(project => {
    const matchesTab = activeTab === 'all' || project.category === activeTab;
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          project.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          project.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <main className="min-h-screen bg-[#F7F7F5] text-[#111111] selection:bg-[#6E56CF]/10 selection:text-[#6E56CF] overflow-hidden w-full text-left">
      <Navbar />
      
      {/* Header Section */}
      <section className="pt-36 pb-20 sm:pt-48 sm:pb-28 relative overflow-hidden bg-[#F7F7F5] border-b border-black/[0.03] text-left">
        <div className="absolute top-[-20%] left-[-10%] w-[55%] h-[60%] bg-[#6E56CF]/4 blur-[130px] rounded-full pointer-events-none" />
        
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/70 border border-black/[0.04] mb-8 w-fit shadow-premium"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#6E56CF]" />
            <span className="text-[10px] font-bold text-[#52525B] uppercase tracking-widest font-sans">
              Systems Catalog
            </span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl sm:text-7xl lg:text-[88px] font-bold leading-[1] tracking-tight text-[#111111] mb-6 font-sans"
          >
            Curated <span className="font-serif italic font-normal text-accent-gradient">masterpieces.</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-[#52525B] text-base sm:text-lg leading-relaxed max-w-3xl font-sans font-medium"
          >
            A definitive index of high-fidelity design systems, advanced software architectures, and cohesive brand positioning assets built for industry leaders.
          </motion.p>
        </div>
      </section>

      {/* Sticky Filter & Search Panel */}
      <section className="sticky top-[72px] z-40 bg-[#F7F7F5]/80 backdrop-blur-xl border-b border-black/[0.03] py-5">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-6">
            
            <div className="flex items-center gap-2.5 overflow-x-auto pb-3 md:pb-0 scrollbar-hide no-scrollbar -mx-6 px-6 md:mx-0 md:px-0">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveTab(cat.id)}
                  className={cn(
                    "whitespace-nowrap px-5 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all duration-300 flex items-center gap-2 cursor-pointer shadow-premium",
                    activeTab === cat.id 
                      ? "bg-[#111111] text-white font-semibold" 
                      : "bg-white/70 border border-black/[0.04] text-[#52525B] hover:text-[#111111] hover:bg-white"
                  )}
                >
                  <cat.icon size={12} className={activeTab === cat.id ? "text-white" : "text-[#71717A]"} />
                  {cat.name}
                </button>
              ))}
            </div>
            
            <div className="relative group w-full md:w-80 shadow-premium">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-black/30 group-hover:text-[#6E56CF] transition-colors" size={14} />
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter index..."
                className="w-full bg-white/60 border border-black/[0.05] focus:border-[#6E56CF]/40 rounded-xl py-3 pl-11 pr-5 text-xs text-[#111111] font-bold placeholder:text-black/30 focus:outline-none transition-all"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid Section */}
      <section className="py-24 bg-[#F7F7F5]">
        <div className="container-custom">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 animate-pulse">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex flex-col gap-5">
                  <div className="aspect-[16/10] rounded-[2.5rem] bg-white border border-black/[0.03]" />
                  <div className="h-5 bg-black/5 w-1/4 rounded-md" />
                  <div className="h-6 bg-black/5 w-1/2 rounded-md" />
                </div>
              ))}
            </div>
          ) : filteredProjects.length === 0 ? (
            <div className="text-center py-20 border border-black/[0.04] rounded-[2.5rem] bg-white/60 shadow-premium">
              <p className="text-[#52525B] text-sm font-medium">No strategic frameworks match the selected criteria.</p>
              <button 
                type="button"
                onClick={() => { setActiveTab('all'); setSearchQuery(''); }}
                className="mt-4 px-6 py-2.5 rounded-full bg-[#111111] text-white text-xs font-semibold hover:bg-black/90 transition-colors shadow-premium cursor-pointer"
              >
                Reset Index Filters
              </button>
            </div>
          ) : (
            <motion.div 
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10"
            >
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, i) => (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, scale: 0.97, y: 15 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97, y: 15 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="group flex flex-col gap-5 cursor-pointer text-left"
                  >
                    <div className="aspect-[16/10] rounded-[2.5rem] overflow-hidden relative border border-black/[0.04] bg-white/60 shadow-premium">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-60 z-10" />
                      
                      {project.coverImage ? (
                        <div className="absolute inset-0 w-full h-full">
                          <img 
                            src={project.coverImage} 
                            alt={project.title}
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                            loading={i < 3 ? "eager" : "lazy"}
                          />
                        </div>
                      ) : (
                        <div className="absolute inset-0 bg-gradient-to-tr from-zinc-100 to-zinc-200 flex flex-col items-center justify-center text-center p-6 gap-2">
                          <ImageOff className="w-8 h-8 text-black/10" />
                          <span className="text-xs font-bold text-black/30 uppercase tracking-widest">No Image Available</span>
                        </div>
                      )}
                      
                      <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-15 flex items-center justify-center backdrop-blur-[2px]">
                        <div className="w-12 h-12 rounded-full bg-[#111111] text-white flex items-center justify-center scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-500 shadow-2xl">
                          <ArrowRight className="w-5 h-5" />
                        </div>
                      </div>

                      <span className="absolute top-6 left-6 z-20 px-3.5 py-1.5 rounded-full bg-white/70 backdrop-blur-md border border-black/[0.04] text-[9px] font-bold text-[#111111] uppercase tracking-widest shadow-premium">
                        {project.category === 'Strategic Branding' ? 'Brand System' : project.category === 'Content Creation' ? 'Media Production' : project.category === 'Social Media Strategy' ? 'Growth' : project.category === 'Full Digital Retainer' ? 'Engineering' : project.category}
                      </span>
                    </div>

                    <div className="flex justify-between items-start px-2 text-left">
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-[#111111] mb-2 group-hover:text-[#6E56CF] transition-colors font-sans">
                          {project.title}
                        </h3>
                        <p className="text-[#52525B] text-sm leading-relaxed line-clamp-2 font-sans font-medium">
                          {project.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA section */}
      <section className="py-24 lg:py-32 border-t border-black/[0.03] bg-[#F7F7F5] text-left">
        <div className="container-custom text-center max-w-2xl">
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#111111] mb-6 font-sans leading-[1.05]">
            Ready to engineer <br /> your digital benchmark?
          </h2>
          <p className="text-[#52525B] text-base leading-relaxed mb-10 font-sans font-medium">
            Establish a strategic partnership with our managing partners. Let's design, build, and deploy your next digital benchmark.
          </p>
          <a href="/#contact" className="block w-fit mx-auto">
            <button type="button" className="px-9 py-4.5 rounded-full bg-[#111111] hover:bg-[#111111]/90 text-white text-xs font-bold uppercase tracking-widest hover:scale-[1.02] active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-premium">
              Initiate Strategic Brief
              <ChevronRight className="w-4 h-4" />
            </button>
          </a>
        </div>
      </section>
      <Footer />
    </main>
  );
}
