import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import imgResume from '@/assets/projects/resume-screening.png';
import imgStory from '@/assets/projects/story-gen.png';
import imgTravel from '@/assets/projects/travel-portal.png';

const projects = [
  {
    title: "Automated Resume Screening System",
    period: "Feb 2024 – Mar 2024",
    desc: "An intelligent platform that shortlists resumes by job role using NLP and ML classification & ranking.",
    image: imgResume,
    tags: ["Python", "Streamlit", "NLP", "Machine Learning"],
    links: { github: "#", live: "#" }
  },
  {
    title: "AI Story & Poem Generator",
    period: "June 2025",
    desc: "Creative application leveraging generative models to produce stories and poetry in real-time based on engineered prompts.",
    image: imgStory,
    tags: ["Python", "Google Gemini API", "Gradio", "Generative AI"],
    links: { github: "#", live: "#" }
  },
  {
    title: "Tourism Management System",
    period: "Dec 2023 – Apr 2024",
    desc: "A full-stack travel portal facilitating seamless destination browsing and integrated booking experiences.",
    image: imgTravel,
    tags: ["HTML/CSS/JS", "MySQL", "XAMPP", "Full-stack"],
    links: { github: "#", live: "#" }
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-primary rounded-full"></div>
        </motion.div>

        <div className="grid gap-12 lg:gap-24">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className={`flex flex-col lg:flex-row gap-8 lg:gap-16 items-center ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
            >
              <div className="w-full lg:w-3/5 group relative rounded-2xl overflow-hidden glass-panel aspect-video">
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 mix-blend-overlay"></div>
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
              
              <div className="w-full lg:w-2/5 space-y-6">
                <span className="text-primary font-mono text-sm tracking-wider uppercase">{project.period}</span>
                <h3 className="text-3xl md:text-4xl font-bold text-white">{project.title}</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {project.desc}
                </p>
                
                <div className="flex flex-wrap gap-3">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm font-medium text-white/90">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center gap-4 pt-4">
                  <a href={project.links.github} className="flex items-center gap-2 text-white hover:text-primary transition-colors">
                    <Github className="w-5 h-5" />
                    <span className="font-medium">Source</span>
                  </a>
                  <a href={project.links.live} className="flex items-center gap-2 text-white hover:text-primary transition-colors">
                    <ExternalLink className="w-5 h-5" />
                    <span className="font-medium">Live Preview</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
