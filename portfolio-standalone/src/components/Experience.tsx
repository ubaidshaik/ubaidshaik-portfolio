import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

const experiences = [
  {
    role: "Generative AI Intern",
    company: "Saredufy Web Plus Academy Pvt. Ltd.",
    period: "June 2025 – Aug 2025",
    location: "Remote",
    desc: "8-week certified internship focusing on Generative AI, prompt engineering, and LLM usage utilizing the Google Gemini API.",
    tags: ["Generative AI", "Prompt Engineering", "LLMs", "Gemini API"]
  },
  {
    role: "Resume Screening Intern",
    company: "TechSaksham (Microsoft & SAP, Edunet Foundation)",
    period: "Feb 2024 – Mar 2024",
    location: "Remote",
    desc: "4-week national CSR initiative. Built AI-powered resume screening, NLP pipelines, keyword extraction, and entity recognition.",
    tags: ["NLP", "Machine Learning", "Python", "Entity Recognition"]
  },
  {
    role: "Video Editing Intern",
    company: "Marvel Geospatial Solutions",
    period: "June 2023 – Dec 2023",
    location: "Hyderabad",
    desc: "Edited drone footage for NHAI highway projects, collaborating closely with engineers to deliver precise visual data.",
    tags: ["Adobe Premiere Pro", "Video Editing", "Collaboration"]
  }
];

export function Experience() {
  return (
    <section id="experience" className="py-24 relative bg-white/[0.02]">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 flex flex-col items-center text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Professional <span className="text-gradient">Experience</span></h2>
          <div className="w-20 h-1 bg-primary rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-panel rounded-2xl p-8 flex flex-col h-full group hover:-translate-y-2 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                <Briefcase className="w-6 h-6" />
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-2">{exp.role}</h3>
              <p className="text-lg text-primary/80 mb-4">{exp.company}</p>
              
              <div className="flex flex-col gap-2 mb-6 text-sm text-muted-foreground font-mono">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>{exp.period}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>{exp.location}</span>
                </div>
              </div>
              
              <p className="text-white/70 mb-8 flex-grow leading-relaxed">
                {exp.desc}
              </p>
              
              <div className="flex flex-wrap gap-2 mt-auto">
                {exp.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-white/5 border border-white/10 rounded-md text-xs text-white/90">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
