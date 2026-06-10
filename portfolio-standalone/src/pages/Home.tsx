import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Experience } from '@/components/Experience';
import { Projects } from '@/components/Projects';
import { Skills } from '@/components/Skills';
import { CyberLab } from '@/components/CyberLab';
import { Certifications } from '@/components/Certifications';
import { Contact } from '@/components/Contact';
import { CustomCursor } from '@/components/CustomCursor';
import { AIAssistant } from '@/components/AIAssistant';

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <CyberLab />
        <Certifications />
        <Contact />
      </main>
      <AIAssistant />
    </div>
  );
}
