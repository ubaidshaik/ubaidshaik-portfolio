import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';

const education = [
  {
    period: 'Aug 2024 – Present',
    degree: 'B.Tech CSE (Artificial Intelligence)',
    institution: 'Madanapalle Institute of Technology and Science',
    score: null
  },
  {
    period: 'Aug 2021 – May 2024',
    degree: 'Diploma in Computer Engineering',
    institution: 'Government Polytechnic College, Proddatur',
    score: '90%'
  },
  {
    period: 'June 2011 – April 2021',
    degree: 'SSC',
    institution: 'Geethanjali High School',
    score: '100%'
  }
];

export function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            From Curiosity <br /> <span className="text-gradient">To Creation.</span>
          </h2>
          <div className="w-20 h-1 bg-primary rounded-full"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="prose prose-invert text-lg text-muted-foreground leading-relaxed"
          >
            <p>
              My journey into technology began with a deep-seated curiosity about how systems work under the hood. What started as basic programming evolved into an obsession with Artificial Intelligence and Cybersecurity — the forces shaping our digital future.
            </p>
            <p>
              Transitioning from a 90% scoring Diploma to pursuing a B.Tech in CSE specializing in AI, I've consistently pushed the boundaries of my knowledge. I don't just write code; I build intelligent pipelines, secure network architectures, and craft experiences that bridge the gap between complex algorithms and human usability.
            </p>
            <p>
              Whether it's developing NLP-powered screening systems, analyzing network packets via Wireshark, or editing cinematic drone footage, my approach remains the same: meticulous attention to detail and an unwavering commitment to quality.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="relative"
          >
            <div className="absolute left-[27px] top-2 bottom-2 w-px bg-white/10"></div>
            
            <div className="space-y-10">
              {education.map((edu, idx) => (
                <div key={idx} className="relative pl-16">
                  <div className="absolute left-4 top-1 w-[26px] h-[26px] bg-black border-2 border-primary rounded-full flex items-center justify-center shadow-[0_0_10px_rgba(0,212,255,0.3)]">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                  </div>
                  
                  <div className="glass-panel p-6 rounded-2xl hover:border-primary/30 transition-colors">
                    <span className="text-primary font-mono text-sm block mb-2">{edu.period}</span>
                    <h3 className="text-xl font-bold text-white mb-1 flex items-center gap-2">
                      {edu.degree}
                    </h3>
                    <p className="text-muted-foreground">{edu.institution}</p>
                    {edu.score && (
                      <div className="mt-3 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-white/5 text-white/80 border border-white/10">
                        Score: {edu.score}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
