// app/components/projects/ProjectsCaseStudies.tsx
'use client';

import { projects } from '@/app/lib/data';
import Image from 'next/image';
import Link from 'next/link';
import Button from '../ui/Button';

export default function ProjectsCaseStudies() {
  // Use featured projects as case studies
  const caseStudies = projects.filter(p => p.featured);

  return (
    <section id="case-studies" className="py-16 max-w-7xl mx-auto px-6">
      <div className="flex items-center gap-3 mb-8">
        <span className="text-green font-mono">03.</span>
        <h2 className="text-2xl font-bold text-lightest-slate font-mono">Case Studies</h2>
        <div className="h-px flex-1 bg-lightest-navy"></div>
      </div>

      <div className="space-y-12">
        {caseStudies.map((project, index) => (
          <div
            key={project.title}
            className="bg-light-navy rounded-2xl border border-lightest-navy overflow-hidden"
          >
            <div className="grid md:grid-cols-2">
              {/* Case Study Content */}
              <div className="p-8 md:p-10">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-mono text-green">Case Study</span>
                  <span className="text-slate">·</span>
                  <span className="text-xs font-mono text-slate">2024</span>
                </div>
                
                <h3 className="text-2xl md:text-3xl font-bold text-lightest-slate mb-4">
                  {project.title}
                </h3>
                
                <p className="text-slate mb-6 leading-relaxed">
                  {project.description}
                </p>

                {/* Key Achievements from points */}
                <div className="mb-6">
                  <h4 className="text-sm font-mono text-lightest-slate mb-3">Key Achievements</h4>
                  <ul className="space-y-2">
                    {project.points?.map((point, i) => (
                      <li key={i} className="flex gap-2 text-sm text-slate">
                        <span className="text-green mt-1">▹</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack */}
                <div className="mb-6">
                  <h4 className="text-sm font-mono text-lightest-slate mb-2">Technologies</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span key={tech} className="text-xs bg-navy text-slate px-3 py-1.5 rounded-full border border-lightest-navy">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Links */}
                <div className="flex gap-4">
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

              {/* Case Study Image */}
              <div className="relative min-h-[300px] md:min-h-full bg-navy">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-6xl text-green/20 font-mono">
                      {project.title.charAt(0)}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}