import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Github } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: "Aura Payments",
      category: "Fintech Platform",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop",
      description: "A secure, developer-friendly payment gateway with a modern dashboard inspired by Stripe.",
      tech: ["Next.js", "TypeScript", "TailwindCSS", "Prisma"],
      link: "#",
      github: "#"
    },
    {
      title: "Nexus UI",
      category: "Component Library",
      image: "https://images.unsplash.com/photo-1507238692062-5a042e9eec73?q=80&w=1000&auto=format&fit=crop",
      description: "A premium, accessible component library for React developers featuring glassmorphism and smooth animations.",
      tech: ["React", "Framer Motion", "Storybook", "Radix UI"],
      link: "#",
      github: "#"
    },
    {
      title: "Flow Workspace",
      category: "SaaS Application",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1000&auto=format&fit=crop",
      description: "A collaborative workspace tool combining notes, tasks, and real-time chat in a beautiful interface.",
      tech: ["React", "Node.js", "Socket.io", "MongoDB"],
      link: "#",
      github: "#"
    },
    {
      title: "Lumina AI",
      category: "Artificial Intelligence",
      image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1000&auto=format&fit=crop",
      description: "An AI-powered content generation suite with a dark-mode focused, immersive user experience.",
      tech: ["Next.js", "OpenAI API", "PostgreSQL", "Stripe"],
      link: "#",
      github: "#"
    }
  ];

  return (
    <section className="py-24 relative" id="projects">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
          <div>
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4 tracking-tight">
              Selected <span className="text-white/40">Works</span>.
            </h2>
            <div className="w-20 h-1 bg-white/20" />
          </div>
          <a href="#" className="hidden md:inline-flex items-center gap-2 text-sm font-mono uppercase tracking-widest text-white/50 hover:text-white transition-colors hoverable group">
            View All Projects
            <ArrowUpRight className="w-4 h-4 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden glass mb-6">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-in-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-60" />
                
                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 backdrop-blur-sm z-10">
                  <a href={project.link} className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 transition-transform">
                    <ArrowUpRight className="w-5 h-5" />
                  </a>
                  <a href={project.github} className="w-12 h-12 rounded-full glass border border-white/20 flex items-center justify-center hover:scale-110 transition-transform text-white">
                    <Github className="w-5 h-5" />
                  </a>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-2xl font-bold font-display">{project.title}</h3>
                  <span className="text-xs font-mono uppercase tracking-wider text-white/40">{project.category}</span>
                </div>
                <p className="text-white/60 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t, i) => (
                    <span key={i} className="px-3 py-1 text-xs font-mono rounded-full bg-white/5 border border-white/10 text-white/50">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center md:hidden">
          <a href="#" className="inline-flex items-center gap-2 text-sm font-mono uppercase tracking-widest text-white/50 hover:text-white transition-colors hoverable group">
            View All Projects
            <ArrowUpRight className="w-4 h-4 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}
