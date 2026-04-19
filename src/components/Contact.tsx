import React from 'react';
import { motion } from 'motion/react';
import { Send } from 'lucide-react';

export default function Contact() {
  return (
    <section className="py-24 relative" id="contact">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[400px] bg-white/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-6 md:px-12 max-w-7xl relative z-10">
        <div className="glass-card rounded-[2.5rem] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            
            {/* Left Info Side */}
            <div className="p-10 md:p-16 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-4xl md:text-6xl font-display font-bold mb-6 tracking-tight">
                  Let's create <br />
                  <span className="text-white/40">something great.</span>
                </h2>
                <p className="text-white/60 text-lg max-w-sm mb-12">
                  I'm currently available for freelance work and new opportunities. If you have a project that needs some creative juice, hit me up.
                </p>
                
                <div className="space-y-6">
                  <div>
                    <p className="text-white/40 font-mono text-xs uppercase tracking-widest mb-1">Email</p>
                    <a href="mailto:hello@samy.dev" className="text-xl hover:text-white/80 transition-colors hoverable">hello@samy.dev</a>
                  </div>
                  <div>
                    <p className="text-white/40 font-mono text-xs uppercase tracking-widest mb-1">Socials</p>
                    <div className="flex gap-6 mt-2">
                      <a href="#" className="hover:text-white/80 transition-colors hoverable">Twitter/X</a>
                      <a href="#" className="hover:text-white/80 transition-colors hoverable">LinkedIn</a>
                      <a href="https://github.com/poukasami05-cpu" target="_blank" rel="noopener noreferrer" className="hover:text-white/80 transition-colors hoverable">GitHub</a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right Form Side */}
            <div className="p-10 md:p-16 bg-white/[0.02]">
              <motion.form 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex flex-col gap-8"
                onSubmit={(e) => e.preventDefault()}
              >
                <div className="grid grid-cols-1 gap-8">
                  <div className="flex flex-col gap-2 relative group">
                    <label htmlFor="name" className="text-sm font-medium text-white/50 group-focus-within:text-white transition-colors">Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      placeholder="John Doe"
                      className="bg-transparent border-b border-white/20 pb-2 text-white focus:outline-none focus:border-white transition-colors placeholder:text-white/20"
                    />
                  </div>
                  <div className="flex flex-col gap-2 relative group">
                    <label htmlFor="email" className="text-sm font-medium text-white/50 group-focus-within:text-white transition-colors">Email</label>
                    <input 
                      type="email" 
                      id="email" 
                      placeholder="john@example.com"
                      className="bg-transparent border-b border-white/20 pb-2 text-white focus:outline-none focus:border-white transition-colors placeholder:text-white/20"
                    />
                  </div>
                  <div className="flex flex-col gap-2 relative group">
                    <label htmlFor="message" className="text-sm font-medium text-white/50 group-focus-within:text-white transition-colors">Message</label>
                    <textarea 
                      id="message" 
                      rows={4}
                      placeholder="Tell me about your project..."
                      className="bg-transparent border-b border-white/20 pb-2 text-white focus:outline-none focus:border-white transition-colors placeholder:text-white/20 resize-none"
                    />
                  </div>
                </div>

                <button 
                  type="submit"
                  className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-black font-medium rounded-full overflow-hidden hoverable mt-4 w-fit"
                >
                  <span className="relative z-10 transition-transform group-hover:-translate-x-1">Send Message</span>
                  <Send size={18} className="relative z-10 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  <div className="absolute inset-0 bg-gray-200 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
                </button>
              </motion.form>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
}
