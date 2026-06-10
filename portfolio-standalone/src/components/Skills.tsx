import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const skillGroups = [
  {
    category: 'AI / Machine Learning',
    color: '#00d4ff',
    skills: ['Python', 'NLP', 'Machine Learning', 'Prompt Engineering', 'Generative AI', 'LLMs', 'Gemini API', 'Streamlit']
  },
  {
    category: 'Cybersecurity',
    color: '#7c3aed',
    skills: ['Network Analysis', 'Wireshark', 'Nmap', 'Linux', 'Ethical Hacking', 'Security Research', 'Threat Analysis']
  },
  {
    category: 'Languages',
    color: '#10b981',
    skills: ['Python', 'JavaScript', 'Java', 'C', 'C++', 'HTML', 'CSS']
  },
  {
    category: 'Web & Tools',
    color: '#f59e0b',
    skills: ['MySQL', 'Firebase', 'XAMPP', 'Adobe Premiere Pro', 'Git', 'React', 'Gradio']
  }
];

const allSkills = [
  { name: 'Python', level: 95, group: 'AI / ML' },
  { name: 'NLP', level: 88, group: 'AI / ML' },
  { name: 'Machine Learning', level: 85, group: 'AI / ML' },
  { name: 'Prompt Engineering', level: 90, group: 'AI / ML' },
  { name: 'Generative AI', level: 88, group: 'AI / ML' },
  { name: 'JavaScript', level: 80, group: 'Web' },
  { name: 'React', level: 75, group: 'Web' },
  { name: 'HTML/CSS', level: 92, group: 'Web' },
  { name: 'Java', level: 78, group: 'Languages' },
  { name: 'C/C++', level: 72, group: 'Languages' },
  { name: 'MySQL', level: 85, group: 'Tools' },
  { name: 'Linux', level: 80, group: 'Cybersecurity' },
  { name: 'Wireshark', level: 75, group: 'Cybersecurity' },
  { name: 'Nmap', level: 70, group: 'Cybersecurity' },
  { name: 'Firebase', level: 72, group: 'Tools' },
  { name: 'Video Editing', level: 88, group: 'Creative' },
];

export function Skills() {
  const [activeGroup, setActiveGroup] = useState<string | null>(null);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.05 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 }
  };

  return (
    <section id="skills" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Skills & <span className="text-gradient">Expertise</span>
          </h2>
          <div className="w-20 h-1 bg-primary rounded-full"></div>
          <p className="text-muted-foreground mt-4 max-w-lg">A constellation of capabilities — from intelligent systems to secure networks.</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Skill Bars */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-5"
          >
            {allSkills.map((skill) => (
              <motion.div key={skill.name} variants={itemVariants} className="group">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-white/90">{skill.name}</span>
                  <span className="text-xs font-mono text-primary">{skill.level}%</span>
                </div>
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
                    className="h-full rounded-full"
                    style={{
                      background: 'linear-gradient(90deg, #00d4ff, #7c3aed)'
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Skill Groups */}
          <div className="space-y-6">
            {skillGroups.map((group, idx) => (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-panel rounded-2xl p-6 cursor-pointer hover:border-primary/30 transition-all"
                onClick={() => setActiveGroup(activeGroup === group.category ? null : group.category)}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-white" style={{ color: group.color }}>{group.category}</h3>
                  <span className="text-xs font-mono text-muted-foreground">{group.skills.length} skills</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-full text-xs font-medium border transition-all"
                      style={{
                        borderColor: `${group.color}30`,
                        backgroundColor: `${group.color}10`,
                        color: group.color
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
