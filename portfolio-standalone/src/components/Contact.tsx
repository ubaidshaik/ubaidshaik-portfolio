import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Github, Linkedin, ArrowUpRight } from 'lucide-react';

const contactLinks = [
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 9392438617',
    href: 'tel:+919392438617',
    color: '#00d4ff',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'skubaid05@gmail.com',
    href: 'mailto:skubaid05@gmail.com',
    color: '#7c3aed',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/ubaidshaik',
    href: 'https://github.com/ubaidshaik',
    color: '#10b981',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/u-s-a63550253',
    href: 'https://linkedin.com/in/u-s-a63550253',
    color: '#f59e0b',
  },
];

export function Contact() {
  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(0,212,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.5) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Radial glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div
          className="w-[600px] h-[600px] rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #00d4ff, #7c3aed, transparent 70%)' }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <span className="text-sm font-mono text-primary tracking-widest uppercase block mb-4">Get In Touch</span>
          <h2 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
            Let's Build Something
            <br />
            <span className="text-gradient">Extraordinary</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Open to exciting opportunities in AI engineering, cybersecurity, and full-stack development.
            Let's connect and create something impactful.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {contactLinks.map((link, idx) => (
            <motion.a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="glass-panel rounded-2xl p-6 flex flex-col gap-4 group relative overflow-hidden"
              data-testid={`contact-link-${link.label.toLowerCase()}`}
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: `radial-gradient(ellipse at top, ${link.color}12, transparent 60%)` }}
              />
              <div
                className="absolute top-0 left-0 right-0 h-px transition-all duration-500"
                style={{ background: `linear-gradient(90deg, transparent, ${link.color}, transparent)` }}
              />

              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: `${link.color}15`, border: `1px solid ${link.color}30` }}
              >
                <link.icon className="w-5 h-5" style={{ color: link.color }} />
              </div>

              <div className="flex-1">
                <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-1">{link.label}</p>
                <p className="text-sm text-white/90 font-medium leading-tight break-all">{link.value}</p>
              </div>

              <ArrowUpRight
                className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300 self-end"
              />
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="text-center mt-20 text-muted-foreground text-sm font-mono"
        >
          <p>Designed & built by Kamalapuram Shaik Ubaidulla &nbsp;·&nbsp; {new Date().getFullYear()}</p>
        </motion.div>
      </div>
    </section>
  );
}
