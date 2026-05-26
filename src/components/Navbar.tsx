import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  
  const location = useLocation();
  const pathname = location.pathname;
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Real-time dynamic viewport section tracking
  useEffect(() => {
    if (pathname !== '/') {
      setActiveSection('portfolio');
      return;
    }

    const trackActiveSection = () => {
      const scrollPosition = window.scrollY + 180; // Offset for trigger bounds
      
      const sections = [
        { id: 'home', elementId: 'hero' },
        { id: 'services', elementId: 'services' },
        { id: 'about', elementId: 'about' },
        { id: 'contact', elementId: 'contact' }
      ];

      // Check which section is currently centered/active in viewport
      let currentSection = 'home';
      for (const sec of sections) {
        const el = document.getElementById(sec.elementId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            currentSection = sec.id;
            break;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', trackActiveSection);
    trackActiveSection(); // Run initially
    return () => window.removeEventListener('scroll', trackActiveSection);
  }, [pathname]);

  // Sync state to prevent scroll lock issues if window is resized
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const navLinks = [
    { name: 'Home', href: '/', id: 'home' },
    { name: 'Services', href: '/#services', id: 'services' },
    { name: 'Portfolio', href: '/portfolio', id: 'portfolio' },
    { name: 'About', href: '/#about', id: 'about' },
    { name: 'Contact', href: '/#contact', id: 'contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('/#') || href === '/') {
      e.preventDefault();
      setIsOpen(false);
      const targetId = href === '/' ? 'hero' : href.replace('/#', '');
      
      if (pathname !== '/') {
        navigate(href);
      } else {
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
  };

  const handleContactClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setIsOpen(false);
    if (pathname !== '/') {
      navigate('/#contact');
    } else {
      const contactSec = document.getElementById('contact');
      if (contactSec) {
        contactSec.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleDashboardClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setIsOpen(false);
    navigate('/dashboard');
  };

  return (
    <>
      <nav
        className={cn(
          'fixed top-0 left-0 right-0 z-50 w-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]',
          scrolled
            ? 'bg-[#F7F7F5]/90 backdrop-blur-xl border-b border-black/[0.04] shadow-premium h-[76px] flex items-center'
            : 'bg-[#F7F7F5]/30 backdrop-blur-sm h-[90px] flex items-center'
        )}
      >
        <div className="container-custom w-full flex justify-between items-center h-full relative">
          
          {/* Left: Brand Identity / ReflexAI style flat spacing */}
          <Link to="/" className="flex items-center gap-3.5 group cursor-pointer z-50">
            <div className="w-10 h-10 rounded-[12px] bg-[#111111] flex items-center justify-center transition-all duration-500 group-hover:scale-105 group-hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)]">
              <span className="text-[#F7F7F5] font-serif font-black text-base tracking-tighter select-none">C</span>
            </div>
            <div className="flex flex-col text-left select-none">
              <span className="text-xs font-black uppercase tracking-widest text-[#111111] leading-none mb-1 font-sans">
                CreativeCore
              </span>
              <span className="text-[7px] font-extrabold uppercase tracking-widest text-[#71717A] leading-none font-sans">
                Digital Studio
              </span>
            </div>
          </Link>

          {/* Center: Spaced Navigation Links with Custom Centered Active Square Dot (ReflexAI Reference Style) */}
          <div className="hidden md:flex items-center gap-10 relative">
            {navLinks.map((link) => {
              const isActive = pathname === '/portfolio' 
                ? link.id === 'portfolio' 
                : activeSection === link.id;

              return (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={cn(
                    "relative py-1 text-sm font-semibold transition-all duration-300 font-sans z-10 select-none",
                    isActive 
                      ? "text-[#111111] font-bold" 
                      : "text-[#7C7C86] hover:text-[#111111]"
                  )}
                >
                  {link.name}
                  
                  {/* Centered Active indicator Dot (ReflexAI Reference Style) */}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavDot"
                      className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-[#6E56CF] rounded-[2px]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Right: Dual Actions (ReflexAI style primary + outline CTAs) */}
          
          {/* Mobile Hamburg Trigger */}
          <div className="flex items-center gap-3 md:hidden z-50">
            <button
              onClick={handleContactClick}
              className="relative inline-flex items-center justify-center px-4 py-2 text-[10px] font-bold text-white bg-[#111111] rounded-xl transition-all duration-300 hover:scale-[1.02] active:scale-95 cursor-pointer shadow-premium"
            >
              Start
            </button>
            
            <button
              className="w-9 h-9 flex flex-col items-center justify-center gap-1 hover:bg-black/5 rounded-xl transition-colors cursor-pointer focus:outline-none relative"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle Menu"
            >
              <span className={cn(
                "w-4.5 h-[1.8px] bg-[#111111] transition-all duration-300 transform rounded-full",
                isOpen && "rotate-45 translate-y-[4px]"
              )} />
              <span className={cn(
                "w-4.5 h-[1.8px] bg-[#111111] transition-all duration-300 transform rounded-full",
                isOpen && "-rotate-45 -translate-y-[2.8px]"
              )} />
            </button>
          </div>
        </div>
      </nav>

      {/* Cinematic Full-Screen Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 md:hidden bg-[#F7F7F5] z-40 pt-36 px-6 flex flex-col justify-between pb-10"
          >
            {/* Ambient glows inside menu */}
            <div className="absolute top-[10%] left-[-15%] w-[65%] h-[40%] bg-[#6E56CF]/4 blur-[100px] rounded-full pointer-events-none" />
            
            <div className="flex flex-col gap-8 text-left relative z-10">
              <span className="text-[10px] font-bold text-[#71717A] uppercase tracking-[0.2em]">Platform Index</span>
              
              <div className="flex flex-col gap-6">
                {navLinks.map((link, idx) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * idx, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      to={link.href}
                      onClick={(e) => {
                        handleNavClick(e, link.href);
                        setIsOpen(false);
                      }}
                      className="text-4xl sm:text-5xl font-bold tracking-tight text-[#111111] hover:text-[#6E56CF] transition-colors font-sans block"
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Bottom details inside drawer */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="border-t border-black/[0.06] pt-8 flex flex-col gap-4 text-left relative z-10"
            >
              <div className="flex flex-col gap-1">
                <span className="text-[8px] font-bold text-[#71717A] uppercase tracking-widest">Inquiries</span>
                <a href="mailto:hello@creativecore.com" className="text-base font-bold text-[#111111] hover:text-[#6E56CF] transition-colors">
                  hello@creativecore.com
                </a>
              </div>
              <p className="text-[10px] font-bold text-[#71717A] uppercase tracking-[0.15em]">
                © {new Date().getFullYear()} CREATIVECORE® STUDIO
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
