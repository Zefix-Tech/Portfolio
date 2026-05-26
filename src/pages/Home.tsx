import React, { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/sections/Hero';
import Services from '@/components/sections/Services';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/Footer';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, ArrowRight, CheckCircle2, Sparkles, ImageOff } from 'lucide-react';
import { collection, getDocs, addDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

interface Project {
  id: string;
  title: string;
  description: string;
  coverImage: string;
  category: string;
}

const DEFAULT_PROJECTS: Omit<Project, 'id'>[] = [
  {
    title: 'Nexus Design System',
    description: 'Architecting unified visual languages, robust design libraries, and layout guidelines for leading enterprise FinTech platforms.',
    coverImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop',
    category: 'Brand Strategy & Systems'
  },
  {
    title: 'Vortex Platform Amplify',
    description: 'Deploying high-impact motion guidelines, strategic media assets, and structured launch frameworks that optimized product awareness.',
    coverImage: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=800&auto=format&fit=crop',
    category: 'Positioning & Market Growth'
  },
  {
    title: 'Aura Interactive',
    description: 'Designing fluid web interfaces, fast-loading component libraries, and interactive systems that command massive consumer engagement.',
    coverImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop',
    category: 'Interactive Engineering'
  }
];

const cleanUrl = (url: string) => {
  if (!url) return '';
  if (url.includes('photo-1618005198143-e5283b519a7f')) {
    return 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop';
  }
  return url;
};

export default function Home() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  // Scroll to hash on mount/location change
  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace('#', '');
      const element = document.getElementById(targetId);
      if (element) {
        const timer = setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 150);
        return () => clearTimeout(timer);
      }
    }
  }, [location]);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        console.log("Initiating Firestore projects fetch...");
        const querySnapshot = await getDocs(collection(db, 'projects'));
        
        if (querySnapshot.empty) {
          console.log("Firestore projects collection is empty. Auto-seeding curated visual defaults...");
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
        console.error('Failed to load projects from Firestore.', err);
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

  return (
    <main className="min-h-screen bg-[#F7F7F5] selection:bg-[#6E56CF]/10 selection:text-[#6E56CF] overflow-hidden w-full text-left">
      <Navbar />
      <Hero />
      <Services />
      
      {/* FEATURED PORTFOLIO SECTION */}
      <section className="section-premium bg-[#F7F7F5] border-t border-black/[0.03]">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 lg:mb-20 gap-8">
            <div className="max-w-3xl text-left">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/70 border border-black/[0.04] shadow-premium mb-6"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#6E56CF]" />
                <span className="text-[10px] font-bold text-[#52525B] uppercase tracking-widest font-sans">
                  Selected Works
                </span>
              </motion.div>
              <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#111111] mb-5 font-sans leading-[1.02]">
                Curated creative executions.
              </h2>
              <p className="text-[#52525B] text-base sm:text-lg leading-relaxed font-sans font-medium">
                Explore our primary brand partnerships, where meticulous design guidelines harmonize with interactive frontend engineering.
              </p>
            </div>
            <Link to="/portfolio" className="hidden sm:block">
              <button type="button" className="px-7 py-4 rounded-full bg-white/70 border border-black/[0.04] text-[#111111] text-xs font-bold uppercase tracking-widest hover:bg-white transition-all shadow-premium flex items-center justify-center gap-2.5 group cursor-pointer">
                Explore Index 
                <ArrowRight className="w-4 h-4 text-[#71717A] group-hover:text-black transition-transform duration-300 group-hover:translate-x-0.5" />
              </button>
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex flex-col gap-5 animate-pulse">
                  <div className="aspect-[16/10] rounded-[2.5rem] bg-white/40 border border-black/[0.03] w-full" />
                  <div className="h-5 bg-black/5 w-1/3 rounded-lg" />
                  <div className="h-4 bg-black/5 w-3/4 rounded-lg" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
              {projects.slice(0, 3).map((project, i) => (
                <motion.div 
                  key={project.id} 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.8 }}
                  className="group flex flex-col gap-6 cursor-pointer text-left"
                >
                  <div className="aspect-[16/10] rounded-[2.5rem] overflow-hidden relative border border-black/[0.04] bg-white/60 shadow-premium group-hover:shadow-premium-hover transition-all duration-500">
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
                        <span className="text-xs font-bold text-black/30 uppercase tracking-widest font-sans">No Image Available</span>
                      </div>
                    )}
                    
                    <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-15 flex items-center justify-center backdrop-blur-[2px]">
                      <Link to="/portfolio" className="w-12 h-12 rounded-full bg-[#111111] text-white flex items-center justify-center scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-500 shadow-xl">
                        <ArrowRight className="w-5 h-5" />
                      </Link>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-start px-2 text-left">
                    <div>
                      <div className="flex items-center gap-2.5 mb-2.5">
                        <span className="text-[10px] font-bold text-[#71717A] uppercase tracking-widest font-sans">
                          {project.category}
                        </span>
                      </div>
                      <h4 className="text-xl sm:text-2xl font-bold text-[#111111] mb-2.5 group-hover:text-[#6E56CF] transition-colors font-sans">
                        {project.title}
                      </h4>
                      <p className="text-[#52525B] text-sm sm:text-base leading-relaxed line-clamp-2 font-sans font-medium">
                        {project.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
          
          <div className="mt-16 flex justify-center sm:hidden">
             <Link to="/portfolio" className="w-full">
              <button type="button" className="w-full px-8 py-4.5 rounded-full bg-white/70 border border-black/[0.04] text-[#111111] text-xs font-bold uppercase tracking-widest hover:bg-white transition-all shadow-premium flex items-center justify-center gap-2 cursor-pointer">
                Explore Index <ArrowRight className="w-4 h-4 text-[#71717A]" />
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* TRUSTED TESTIMONIAL SECTION */}
      <section className="section-premium bg-[#F7F7F5] border-t border-black/[0.03]">
        <div className="container-custom">
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16 lg:mb-20">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/70 border border-black/[0.04] shadow-premium mb-6"
            >
              <Star className="w-3.5 h-3.5 text-[#6E56CF] fill-[#6E56CF]/10" />
              <span className="text-[10px] font-bold text-[#52525B] uppercase tracking-widest font-sans">
                Strategic Valuation
              </span>
            </motion.div>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#111111] mb-5 font-sans leading-[1.02]">
              Trusted by category leaders.
            </h2>
            <p className="text-[#52525B] text-base sm:text-lg font-sans font-medium max-w-2xl">
              Hear directly from visionary leaders who partnered with our design and frontend engineering collective.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                text: "CreativeCore established a unified design system that brought complete visual cohesion to our multi-platform software suites. Their attention to interaction speed is world-class.",
                author: "Sarah Jenkins",
                role: "VP of Brand Product"
              },
              {
                text: "Partnering with CreativeCore unlocked massive organic amplification. Their rigorous design systems and structured typography frameworks are extremely rare in modern collectives.",
                author: "Marcus Vance",
                role: "Director of Product Growth"
              },
              {
                text: "Our partnership gave us an investor-ready platform that supported our Series B capital round. They operate as a true, high-fidelity engineering collective.",
                author: "David Cho",
                role: "Co-Founder & CEO"
              }
            ].map((testi, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.08 }}
                className="p-8 sm:p-10 rounded-[2.5rem] bg-white/60 border border-black/[0.04] hover:bg-white hover:border-black/[0.08] hover:shadow-premium-hover transition-all duration-500 shadow-premium relative flex flex-col justify-between min-h-[260px] text-left"
              >
                <p className="text-[#111111] mb-8 text-sm sm:text-base leading-relaxed font-serif italic text-left">
                  "{testi.text}"
                </p>
                <div className="flex items-center gap-4 pt-5 border-t border-black/[0.03] mt-auto">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#6E56CF]/10 to-[#4F46E5]/10 border border-[#6E56CF]/10 flex items-center justify-center font-bold text-[#6E56CF] text-sm font-sans">
                    {testi.author[0]}
                  </div>
                  <div className="text-left">
                    <h5 className="font-bold text-[#111111] text-sm sm:text-base font-sans">{testi.author}</h5>
                    <p className="text-[9px] font-bold text-[#71717A] uppercase tracking-widest mt-0.5 font-sans">{testi.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT STUDIO */}
      <section id="about" className="section-premium bg-[#F7F7F5] border-t border-black/[0.03] relative overflow-hidden">
        <div className="absolute top-[20%] right-[-10%] w-[35%] h-[40%] bg-[#6E56CF]/3 blur-[120px] rounded-full pointer-events-none mix-blend-multiply" />
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Visual showcase on Left (5 cols) */}
            <div className="lg:col-span-5 w-full flex justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="w-full max-w-[420px] aspect-square rounded-[2.5rem] bg-white/60 border border-black/[0.04] shadow-premium relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000002_1px,transparent_1px),linear-gradient(to_bottom,#00000002_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)]" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-36 h-36 rounded-full border border-[#6E56CF]/10 flex items-center justify-center animate-[spin_16s_linear_infinite]">
                    <div className="w-24 h-24 rounded-full border border-[#4F46E5]/10 flex items-center justify-center animate-[spin_8s_linear_infinite_reverse]">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#6E56CF]/10 to-[#0EA5E9]/5 blur-sm animate-pulse" />
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
            
            {/* Context on Right (7 cols) */}
            <div className="lg:col-span-7 flex flex-col justify-center text-left w-full">
              <h2
                className="text-4xl sm:text-5xl font-bold tracking-tight text-[#111111] mb-6 font-sans leading-[1.02]"
              >
                Design aesthetics backed by systems engineering.
              </h2>
              <p
                className="text-[#52525B] text-base sm:text-lg leading-relaxed mb-8 font-sans font-medium"
              >
                We are a senior collective of product designers, brand developers, and frontend engineers. Operating at the exact intersection of premium brand direction and modular software architectures, we deliver high-performance digital infrastructure that scales.
              </p>
              
              <div className="space-y-4">
                {[
                  'High-fidelity, modular layout standards',
                  'Highly optimized frontend engineering systems',
                  'Rigorous brand positioning architectures'
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.12 + (i * 0.05) }}
                    className="flex items-center gap-3.5"
                  >
                    <div className="w-5 h-5 rounded-full bg-[#6E56CF]/10 flex items-center justify-center text-[#6E56CF]">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-[#111111] text-sm sm:text-base font-bold font-sans">{item}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Contact />
      <Footer />
    </main>
  );
}
