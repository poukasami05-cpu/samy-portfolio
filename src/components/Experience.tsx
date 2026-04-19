import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, Calendar, GraduationCap } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      title: "Senior Full Stack Engineer",
      company: "TechNova Inc.",
      period: "2023 - Present",
      description: "Led the development of a high-performance SaaS platform. Migrated legacy architecture to Next.js and Node.js microservices.",
      icon: <Briefcase className="w-5 h-5" />
    },
    {
      title: "Frontend Developer",
      company: "Creative Digital",
      period: "2021 - 2023",
      description: "Built award-winning marketing sites and interactive web experiences using React, Three.js, and Framer Motion.",
      icon: <Briefcase className="w-5 h-5" />
    },
    {
      title: "Software Engineering Intern",
      company: "Global Systems",
      period: "2020 - 2021",
      description: "Assisted in building internal tools and dashboards using React and Python out of a monolithic architecture.",
      icon: <Briefcase className="w-5 h-5" />
    },
    {
      title: "BSc Computer Science",
      company: "University of Technology",
      period: "2017 - 2021",
      description: "Graduated with honors. Specialized in human-computer interaction and distributed systems.",
      icon: <GraduationCap className="w-5 h-5" />
    }
  ];

  return (
    <section className="py-24 relative" id="experience">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4 tracking-tight">
            Journey <span className="text-white/40">&</span> Experience.
          </h2>
          <div className="w-20 h-1 bg-white/20" />
        </div>

        <div className="relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/20 before:to-transparent">
          {experiences.map((item, i) => (
            <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active mb-12 last:mb-0">
              
              {/* Timeline marker */}
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/20 bg-[#050505] shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 relative z-10">
                <span className="text-white/50 group-hover:text-white transition-colors">{item.icon}</span>
              </div>
              
              {/* Content card */}
              <motion.div 
                initial={{ opacity: 0, y: 20, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, y: 0, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] glass-card p-6 md:p-8 rounded-2xl hover:-translate-y-1 transition-transform"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-xl text-white">{item.title}</h3>
                    <p className="font-mono text-sm text-white/50">{item.company}</p>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-white/40 mt-2 sm:mt-0 bg-white/5 px-2.5 py-1 rounded-full border border-white/10 w-fit">
                    <Calendar className="w-3 h-3" />
                    {item.period}
                  </div>
                </div>
                <p className="text-white/60 leading-relaxed text-sm md:text-base">
                  {item.description}
                </p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
