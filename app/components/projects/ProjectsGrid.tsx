// app/components/projects/ProjectsGrid.tsx
'use client';

import { projects } from '@/app/lib/data';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

export default function ProjectsGrid() {
  const [filter, setFilter] = useState('all');
  
  const categories = ['all', 'web', 'api', 'auth'];
  
  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => {
        if (filter === 'web') return p.title.includes('Property') || p.title.includes('Craveo');
        if (filter === 'api') return p.title.includes('Craveo');
        if (filter === 'auth') return p.title.includes('SecureAuth');
        return true;
      });

  return (
    <section id="all-projects" className="py-16 max-w-7xl mx-auto px-6">
      <div className="flex items-center gap-3 mb-8">
        <span className="text-green font-mono">02.</span>
        <h2 className="text-2xl font-bold text-lightest-slate font-mono">All Projects</h2>
        <div className="h-px flex-1 bg-lightest-navy"></div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-lg font-mono text-sm capitalize transition-all
              ${filter === cat 
                ? 'bg-green text-white shadow-lg shadow-green/20' 
                : 'bg-light-navy text-slate hover:text-green border border-lightest-navy'
              }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project, index) => (
          <Link
            key={project.title}
            href={`/projects/${project.title.toLowerCase().replace(/\s+/g, '-')}`}
            className="group"
          >
            <article className="bg-light-navy rounded-lg border border-lightest-navy overflow-hidden hover:border-green transition-all h-full">
              {/* Project Image */}
              <div className="relative aspect-video overflow-hidden bg-navy">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.imageAlt || project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-4xl text-green/30 font-mono">
                      {project.title.charAt(0)}
                    </span>
                  </div>
                )}
                
                {/* Overlay with tech stack */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex flex-wrap gap-2">
                      {project.stack.slice(0, 3).map((tech) => (
                        <span key={tech} className="text-xs bg-green/20 text-green px-2 py-1 rounded-full">
                          {tech}
                        </span>
                      ))}
                      {project.stack.length > 3 && (
                        <span className="text-xs bg-light-navy text-slate px-2 py-1 rounded-full">
                          +{project.stack.length - 3}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Project Info */}
              <div className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-lg font-bold text-lightest-slate group-hover:text-green transition-colors">
                    {project.title}
                  </h3>
                  {project.featured && (
                    <span className="text-xs bg-green/20 text-green px-2 py-0.5 rounded-full">
                      Featured
                    </span>
                  )}
                </div>
                
                <p className="text-slate text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-slate">
                    {project.title.includes('Property') ? 'web' : 
                     project.title.includes('Craveo') ? 'api' : 'auth'}
                  </span>
                  <span className="text-green group-hover:translate-x-1 transition-transform inline-flex items-center gap-1 text-sm">
                    View Details
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </article>
          </Link>
        ))}
      </div>
    </section>
  );
}