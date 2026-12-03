'use client';

import { projects } from '@/app/lib/data';
import SectionHeading from '../ui/SectionHeading';
import Button from '../ui/Button';
import Image from 'next/image';
import { useState } from 'react';

export default function Projects() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const featuredProjects = projects.filter(p => p.featured);

  return (
    <section id="projects" className="py-24 max-w-7xl mx-auto px-6">
      <SectionHeading number="03" title="Featured Projects" />
      
      <div className="space-y-24 mt-12">
        {featuredProjects.map((project, i) => (
          <div
            key={project.title}
            className={`relative grid md:grid-cols-12 gap-6 items-center ${
              i % 2 === 1 ? 'md:text-right' : ''
            }`}
            onMouseEnter={() => setHoveredIndex(i)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            {/* Project Image */}
            <div className={`relative md:col-span-7 ${
              i % 2 === 1 ? 'md:col-start-6' : ''
            }`}>
              <div className="relative aspect-video rounded-lg overflow-hidden bg-light-navy border border-lightest-navy/30 group">
                {project.image ? (
                  <>
                    <Image
                      src={project.image}
                      alt={project.imageAlt || project.title}
                      fill
                      className={`object-cover transition-all duration-700 ${
                        hoveredIndex === i ? 'scale-110' : 'scale-100'
                      }`}
                    />
                    {/* Overlay */}
                    <div className={`absolute inset-0 bg-navy/60 transition-opacity duration-300 ${
                      hoveredIndex === i ? 'opacity-0' : 'opacity-60'
                    }`} />
                  </>
                ) : (
                  // Placeholder if no image
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-6xl text-green/30 font-mono">
                      {project.title.charAt(0)}
                    </span>
                  </div>
                )}
                
              
              </div>
            </div>
            
            {/* Project Content */}
            <div className={`relative md:col-span-5 ${
              i % 2 === 1 ? 'md:col-start-1 md:row-start-1' : ''
            }`}>
              <div className={`bg-light-navy/50 p-6 rounded-lg backdrop-blur-sm ${
                i % 2 === 1 ? 'md:text-right' : ''
              }`}>
                <p className="text-green font-mono text-sm mb-2">Featured Project</p>
                <h3 className="text-lightest-slate text-2xl font-bold mb-4">
                  {project.title}
                </h3>
                
                <p className="text-slate mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                <ul className={`flex flex-wrap gap-3 font-mono text-xs text-slate mb-6 ${
                  i % 2 === 1 ? 'md:justify-end' : ''
                }`}>
                  {project.stack.map((tech) => (
                    <li key={tech} className="px-3 py-1 bg-lightest-navy/20 rounded-full">
                      {tech}
                    </li>
                  ))}
                </ul>
                
                <div className={`flex gap-4 ${
                  i % 2 === 1 ? 'md:justify-end' : ''
                }`}>
                  <Button href={project.github} variant="secondary">
                    GitHub
                  </Button>
                  {project.live && project.live !== '#' && (
                    <Button href={project.live}>
                      Live Demo
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* View All Projects Button */}
      <div className="text-center mt-16">
        <a
          href="/projects"
          className="inline-flex items-center gap-2 px-6 py-3 border border-green text-green font-mono text-sm rounded-lg hover:bg-green-tint transition-all duration-300 group"
        >
          View All Projects
          <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </a>
      </div>
    </section>
  );
}