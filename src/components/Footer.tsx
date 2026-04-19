import React from 'react';
import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 border-t border-white/10 mt-12 bg-[#020202]">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div className="font-display font-semibold tracking-wide text-lg">
            SAMY EL AKKOUCHI
          </div>

          <p className="text-white/40 text-sm font-mono text-center md:text-left">
            &copy; {new Date().getFullYear()} All rights reserved. <br className="md:hidden" />
            Designed & Built with passion.
          </p>

          <button 
            onClick={scrollToTop}
            className="w-12 h-12 rounded-full glass flex items-center justify-center text-white/50 hover:text-white transition-colors hoverable group"
          >
            <ArrowUp size={20} className="group-hover:-translate-y-1 transition-transform" />
          </button>
          
        </div>
      </div>
    </footer>
  );
}
