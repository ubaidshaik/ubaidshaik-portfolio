import React from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';

const certs = [
  {
    title: 'AI Internship',
    issuer: 'TechSaksham (Microsoft & SAP)',
    category: 'Artificial Intelligence',
    color: '#00d4ff',
    year: '2024',
  },
  {
    title: 'Generative AI Internship',
    issuer: 'Saredufy Web Plus Academy Pvt. Ltd.',
    category: 'Generative AI & LLMs',
    color: '#7c3aed',
    year: '2025',
  },
  {
    title: 'Video Editing Internship',
    issuer: 'Marvel Geospatial Solutions',
    category: 'Creative Media',
    color: '#10b981',
    year: '2023',
  },
  {
    title: 'Content Writing Internship',
    issuer: 'InAmigos Foundation',
    category: 'Communication',
    color: '#f59e0b',
    year: '2023',
  },
];

export function Certifications() {
  return (
    <section id="certifications" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Achievements & <span className="text-gradient">Certifications</span>
          </h2>
          <div className="w-20 h-1 bg-primary rounded-full mx-auto"></div>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certs.map((cert, idx) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="glass-panel rounded-2xl p-6 flex flex-col gap-4 relative overflow-hidden group"
            >
              {/* Glow background */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: `radial-gradient(ellipse at top left, ${cert.color}15, transparent 60%)`
                }}
              />

              {/* Top line accent */}
              <div
                className="absolute top-0 left-0 right-0 h-0.5"
                style={{ background: `linear-gradient(90deg, ${cert.color}, transparent)` }}
              />

              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: `${cert.color}15`, border: `1px solid ${cert.color}30` }}
              >
                <Award className="w-6 h-6" style={{ color: cert.color }} />
              </div>

              <div>
                <span
                  className="text-xs font-mono uppercase tracking-wider block mb-2"
                  style={{ color: cert.color }}
                >
                  {cert.category}
                </span>
                <h3 className="font-bold text-white text-lg leading-snug mb-2">{cert.title}</h3>
                <p className="text-sm text-muted-foreground">{cert.issuer}</p>
              </div>

              <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
                <span className="text-xs font-mono text-muted-foreground">{cert.year}</span>
                <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
