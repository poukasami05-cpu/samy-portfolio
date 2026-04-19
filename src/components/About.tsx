import React from 'react';
import { motion } from 'motion/react';
import { Code2, Cpu, Globe, Layout, Server, Sparkles } from 'lucide-react';

export default function About() {
  const skills = [
    { name: 'Frontend', items: 'React, Next.js, TailwindCSS, TypeScript', icon: <Layout className="w-5 h-5" /> },
    { name: 'Backend', items: 'Node.js, Express, NestJS, Python', icon: <Server className="w-5 h-5" /> },
    { name: 'Database', items: 'PostgreSQL, MongoDB, Redis, Prisma', icon: <Cpu className="w-5 h-5" /> },
  ];

  return (
    <section className="py-24 relative" id="about">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
          <div>
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4 tracking-tight">
              About <span className="text-white/40">Me</span>.
            </h2>
            <div className="w-20 h-1 bg-white/20" />
          </div>
          <p className="text-white/50 max-w-md text-lg font-light leading-relaxed">
            I am a software engineer focused on building robust, scalable, and visually stunning web applications.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 glass-card rounded-3xl p-8 md:p-10"
          >
            <div className="w-12 h-12 rounded-full glass flex items-center justify-center mb-8">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-2xl font-display font-semibold mb-6">Designing the future of the web.</h3>
            <p className="text-white/60 leading-relaxed mb-6">
              With a background in both design and engineering, I bridge the gap between creative vision and technical implementation.
              I believe that great software should be as beautiful under the hood as it is on the screen.
            </p>
            <p className="text-white/60 leading-relaxed">
              When I'm not coding, I'm exploring new technologies, contributing to open-source, or refining my design skills to create intuitive user interfaces.
            </p>
          </motion.div>

          <div className="lg:col-span-7 flex flex-col gap-4">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-6 group hover:bg-white/5 transition-colors"
              >
                <div className="w-14 h-14 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-white/60 group-hover:text-white transition-colors">
                  {skill.icon}
                </div>
                <div className="flex-1">
                  <h4 className="text-xl font-medium mb-1">{skill.name}</h4>
                  <p className="text-white/40 font-mono text-sm uppercase tracking-wide">{skill.items}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
