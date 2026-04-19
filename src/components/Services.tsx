import React from 'react';
import { motion } from 'motion/react';
import { Code, Figma, Palette, TerminalSquare } from 'lucide-react';

export default function Services() {
  const services = [
    {
      title: "Full Stack Development",
      description: "End-to-end web application development using modern frameworks like React, Next.js, and Node.js. Focused on performance and scalability.",
      icon: <Code className="w-6 h-6" />
    },
    {
      title: "UI/UX Design",
      description: "Crafting intuitive and engaging user interfaces. From wireframes and dark mode aesthetics to high-fidelity prototypes.",
      icon: <Figma className="w-6 h-6" />
    },
    {
      title: "SaaS Architecture",
      description: "Designing robust systems for Software as a Service products. Implementing authentication, payments, and multi-tenant databases.",
      icon: <TerminalSquare className="w-6 h-6" />
    },
    {
      title: "Premium Landing Pages",
      description: "High-converting, animation-rich, and visually striking marketing websites tailored for premium brands and startups.",
      icon: <Palette className="w-6 h-6" />
    }
  ];

  return (
    <section className="py-24 relative" id="services">
      <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4 tracking-tight">
            What I <span className="text-white/40">Do</span>.
          </h2>
          <p className="text-white/50 max-w-xl mx-auto text-lg font-light">
            Bringing ideas to life through robust engineering and thoughtful design.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass p-8 rounded-3xl flex flex-col group hover:bg-white/5 transition-colors border-white/5 hover:border-white/20 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-white/5 rounded-full blur-2xl group-hover:bg-white/10 transition-colors" />
              
              <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center mb-6 text-white/70 group-hover:text-white transition-colors group-hover:scale-110 duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-medium mb-3">{service.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed flex-1">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
