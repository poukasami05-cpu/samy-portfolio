import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Services', href: '#services' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-40 transition-all duration-300 pointer-events-none",
          scrolled ? "py-4" : "py-6"
        )}
      >
        <div className="container mx-auto px-6 md:px-12 pointer-events-auto">
          <div className={cn(
            "flex items-center justify-between mx-auto max-w-7xl rounded-full transition-all duration-500",
            scrolled ? "bg-[#0a0a0a]/80 backdrop-blur-md border border-white/10 px-6 py-3 shadow-2xl shadow-black/50" : "bg-transparent px-2 py-2 border border-transparent"
          )}>
            <a href="#" className="flex items-center gap-2 hoverable group">
              <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-lg group-hover:scale-105 transition-transform overflow-hidden">
                <img 
                  src="https://imgs.search.brave.com/3r61shn2KVrLru-yDoL_wUGJ20ufoX8EEV8x1Q7DCfc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJjYXZlLmNv/bS93cC93cDE1Njgw/NzcwLmpwZw" 
                  alt="Samy El Akkouchi Logo"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-display font-semibold tracking-wide hidden sm:block opacity-90 group-hover:opacity-100 transition-opacity text-sm">
                SAMY EL AKKOUCHI
              </span>
            </a>

            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-xs font-medium uppercase tracking-widest text-white/60 hover:text-white transition-colors hoverable relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[1px] after:bg-white after:transition-all hover:after:w-full"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            <button 
              className="md:hidden text-white/80 hover:text-white hoverable p-2"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#050505]/95 backdrop-blur-xl flex flex-col justify-center items-center"
          >
            <button 
              className="absolute top-8 right-8 text-white/50 hover:text-white p-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              <X size={32} />
            </button>

            <div className="flex flex-col items-center gap-8">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-3xl font-display font-medium text-white hover:text-white/70 transition-colors"
                >
                  {link.name}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
