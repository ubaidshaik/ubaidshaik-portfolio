import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Shield, Wifi, Search, Eye, Lock } from 'lucide-react';

const terminalLines = [
  { delay: 0, text: '$ sudo nmap -sV -p 1-65535 target.host', type: 'cmd' },
  { delay: 0.8, text: 'Starting Nmap 7.94 ( https://nmap.org )', type: 'info' },
  { delay: 1.2, text: 'Scanning target.host [65535 ports]...', type: 'info' },
  { delay: 2.0, text: 'PORT     STATE  SERVICE   VERSION', type: 'header' },
  { delay: 2.4, text: '22/tcp   open   ssh       OpenSSH 8.9', type: 'open' },
  { delay: 2.7, text: '80/tcp   open   http      Apache 2.4', type: 'open' },
  { delay: 3.0, text: '443/tcp  open   ssl/http  nginx 1.24', type: 'open' },
  { delay: 3.4, text: '$ wireshark -i eth0 -f "port 80"', type: 'cmd' },
  { delay: 4.0, text: '[CAPTURE] Packets captured: 1,247', type: 'success' },
  { delay: 4.5, text: '[ANALYSIS] HTTP GET /admin — 401 Unauthorized', type: 'warn' },
  { delay: 5.0, text: '[ANALYSIS] Unusual traffic pattern detected', type: 'warn' },
  { delay: 5.5, text: '$ python3 exploit_check.py --mode passive', type: 'cmd' },
  { delay: 6.2, text: '[INFO] Running passive reconnaissance...', type: 'info' },
  { delay: 6.8, text: '[OK] No active intrusion — analysis complete.', type: 'success' },
];

const cyberTools = [
  { icon: Terminal, name: 'Linux', desc: 'Command-line mastery', color: '#00d4ff' },
  { icon: Search, name: 'Nmap', desc: 'Network scanning & port discovery', color: '#7c3aed' },
  { icon: Wifi, name: 'Wireshark', desc: 'Packet analysis & forensics', color: '#10b981' },
  { icon: Shield, name: 'Ethical Hacking', desc: 'Offensive security research', color: '#f59e0b' },
  { icon: Eye, name: 'Network Analysis', desc: 'Traffic monitoring & anomaly detection', color: '#ef4444' },
  { icon: Lock, name: 'Security Research', desc: 'CVE research & vulnerability assessment', color: '#00d4ff' },
];

function TerminalLine({ line, show }: { line: typeof terminalLines[0]; show: boolean }) {
  const colorMap = {
    cmd: '#00d4ff',
    info: '#a0a0a0',
    header: '#ffffff',
    open: '#10b981',
    success: '#10b981',
    warn: '#f59e0b',
  };

  if (!show) return null;

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
      className="font-mono text-sm leading-6"
      style={{ color: colorMap[line.type as keyof typeof colorMap] || '#a0a0a0' }}
    >
      {line.text}
    </motion.div>
  );
}

export function CyberLab() {
  const [visibleLines, setVisibleLines] = useState<number>(0);
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isInView) {
          setIsInView(true);
        }
      },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [isInView]);

  useEffect(() => {
    if (!isInView) return;
    let timeouts: ReturnType<typeof setTimeout>[] = [];
    terminalLines.forEach((line, idx) => {
      const t = setTimeout(() => setVisibleLines(idx + 1), line.delay * 1000);
      timeouts.push(t);
    });
    return () => timeouts.forEach(clearTimeout);
  }, [isInView]);

  return (
    <section id="cyber-lab" ref={sectionRef} className="py-24 relative bg-white/[0.015]">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00d4ff]/10 border border-[#00d4ff]/20 text-[#00d4ff] mb-6">
            <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse"></span>
            <span className="text-xs font-mono uppercase tracking-widest">Offensive Security Lab</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Learning <span className="text-gradient">Offensive Security</span>
          </h2>
          <div className="w-20 h-1 bg-primary rounded-full"></div>
          <p className="text-muted-foreground mt-4 max-w-xl">
            Exploring the intersection of AI and cybersecurity — understanding attacks to build better defenses.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Terminal */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="cyber-terminal rounded-2xl overflow-hidden"
          >
            <div className="flex items-center gap-2 px-4 py-3 border-b border-[#00d4ff]/20 bg-black/40">
              <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
              <span className="ml-3 text-xs font-mono text-[#00d4ff]/60">ubaidulla@kali:~</span>
            </div>
            <div className="p-6 space-y-1 min-h-[380px]">
              {terminalLines.map((line, idx) => (
                <TerminalLine key={idx} line={line} show={idx < visibleLines} />
              ))}
              {visibleLines > 0 && visibleLines <= terminalLines.length && (
                <span className="inline-block w-2 h-4 bg-[#00d4ff] animate-pulse ml-1"></span>
              )}
            </div>
          </motion.div>

          {/* Tool Cards */}
          <div className="grid grid-cols-2 gap-4">
            {cyberTools.map((tool, idx) => (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="glass-panel rounded-xl p-5 flex flex-col gap-3 group hover:-translate-y-1 transition-all duration-300"
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${tool.color}15`, border: `1px solid ${tool.color}30` }}
                >
                  <tool.icon className="w-5 h-5" style={{ color: tool.color }} />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm mb-1">{tool.name}</h4>
                  <p className="text-xs text-muted-foreground leading-snug">{tool.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
