import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden" id="home">
      {/* Background gradients */}
      <div className="absolute top-[20%] left-[10%] w-[40vw] h-[40vw] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />
      <div className="absolute bottom-[10%] right-[10%] w-[30vw] h-[30vw] bg-purple-500/10 rounded-full blur-[100px] pointer-events-none mix-blend-screen" />

      <div className="container mx-auto px-6 md:px-12 relative z-10 w-full max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col items-start pt-10 lg:pt-0">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-6"
            >
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs font-mono text-white/70 uppercase tracking-wider">Available for work</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold leading-[1.05] tracking-tight mb-6"
            >
              Full Stack <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-200 via-gray-400 to-gray-600">
                Developer.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-lg md:text-xl text-white/50 max-w-md font-light leading-relaxed mb-10"
            >
              I build exceptional and accessible digital experiences for the web. Combining powerful engineering with premium design.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
            >
              <a
                href="#projects"
                className="w-full sm:w-auto group relative inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-black font-medium rounded-full overflow-hidden hoverable"
              >
                <span className="relative z-10 transition-transform group-hover:-translate-x-1">View Projects</span>
                <ArrowRight size={18} className="relative z-10 transition-transform group-hover:translate-x-1" />
                <div className="absolute inset-0 bg-gray-200 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
              </a>
              
              <a
                href="#contact"
                className="w-full sm:w-auto px-8 py-4 rounded-full border border-white/20 text-white font-medium hover:bg-white/5 transition-colors text-center hoverable"
              >
                Contact Me
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="hidden lg:flex justify-end relative h-full"
          >
            <div className="relative w-full max-w-sm aspect-[3/4] rounded-3xl overflow-hidden glass-card p-2">
              <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent z-10 rounded-3xl" />
              <img
                src="https://imgs.search.brave.com/3r61shn2KVrLru-yDoL_wUGJ20ufoX8EEV8x1Q7DCfc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJjYXZlLmNv/bS93cC93cDE1Njgw/NzcwLmpwZw"
                alt="Samy El Akkouchi"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-[1.25rem] grayscale opacity-80 mix-blend-lighten"
              />
              <div className="absolute bottom-6 left-6 right-6 z-20 flex justify-center gap-4">
                <SocialIcon href="https://github.com/poukasami05-cpu" icon={<Github size={20} />} />
                <SocialIcon href="https://linkedin.com" icon={<Linkedin size={20} />} />
                <SocialIcon href="mailto:contact@example.com" icon={<Mail size={20} />} />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SocialIcon({ href, icon }: { href: string; icon: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="w-12 h-12 rounded-full glass flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-all hoverable hover:scale-110"
    >
      {icon}
    </a>
  );
}
