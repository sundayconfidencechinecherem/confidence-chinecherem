// app/components/projects/ProjectsHero.tsx
'use client';

import Link from 'next/link';

export default function ProjectsHero() {
  return (
    <section className="pt-32 pb-16 max-w-7xl mx-auto px-6">
      <div className="max-w-4xl">
        <div className="flex items-center gap-3 text-sm mb-4">
          <span className="text-green font-mono">01.</span>
          <span className="text-slate font-mono">My Work</span>
          <div className="h-px flex-1 bg-lightest-navy"></div>
        </div>
        
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-green mb-6 leading-tight">
          Featured Projects
        </h1>
        
        <p className="text-xl text-light-slate mb-8 leading-relaxed max-w-3xl">
          A collection of web applications, APIs, and authentication systems I've built. 
          Each project focuses on accessibility, security, and performance.
        </p>
      </div>
    </section>
  );
}