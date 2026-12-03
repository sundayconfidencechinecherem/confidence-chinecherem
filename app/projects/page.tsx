// app/projects/page.tsx
'use client';

import { projects } from '@/app/lib/data';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

export default function ProjectsPage() {
  const [activeProject, setActiveProject] = useState(0);
  const [showCaseStudy, setShowCaseStudy] = useState(false);
  
  // Get all projects
  const allProjects = projects;

  return (
    <main className="min-h-screen bg-navy pt-32 pb-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 text-sm mb-4">
            <span className="text-slate font-mono">My Work</span>
            <div className="h-px flex-1 bg-lightest-navy"></div>
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-green mb-6 leading-tight">
            Featured Projects
          </h1>
          
          <p className="text-xl text-light-slate leading-relaxed max-w-3xl">
            A collection of web applications, APIs, and mobile apps I've built. 
            Each project focuses on accessibility, security, and performance.
          </p>
        </div>

        {/* View Toggle */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setShowCaseStudy(false)}
            className={`px-4 py-2 font-mono text-sm transition-colors ${
              !showCaseStudy 
                ? 'text-green border-b-2 border-green' 
                : 'text-slate hover:text-light-slate'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setShowCaseStudy(true)}
            className={`px-4 py-2 font-mono text-sm transition-colors ${
              showCaseStudy 
                ? 'text-green border-b-2 border-green' 
                : 'text-slate hover:text-light-slate'
            }`}
          >
            Case Study
          </button>
        </div>

        {/* Projects Section with Tabs */}
        <section id="projects" className="py-8 md:py-12">
          <div className="flex flex-col md:flex-row gap-6 md:gap-8">
            {/* Project tabs */}
            <div className="flex md:flex-col overflow-x-auto md:overflow-x-visible border-b md:border-b-0 md:border-l"
                 style={{ borderColor: 'var(--color-lightest-navy)' }}>
              {allProjects.map((project, index) => (
                <button
                  key={project.title}
                  onClick={() => {
                    setActiveProject(index);
                    setShowCaseStudy(false); // Reset to overview when switching projects
                  }}
                  className={`px-4 md:px-5 py-2 md:py-3 font-mono text-xs md:text-sm text-left whitespace-nowrap border-b-2 md:border-b-0 md:border-l-2 transition-all duration-300
                    ${activeProject === index 
                      ? 'border-green text-green bg-green-tint' 
                      : 'border-lightest-navy text-slate hover:bg-light-navy'
                    }`}
                  style={{
                    borderColor: activeProject === index 
                      ? 'var(--color-green)' 
                      : 'var(--color-lightest-navy)',
                    color: activeProject === index 
                      ? 'var(--color-green)' 
                      : 'var(--color-slate)',
                    backgroundColor: activeProject === index 
                      ? 'var(--color-green-tint)' 
                      : 'transparent'
                  }}
                  onMouseEnter={(e) => {
                    if (activeProject !== index) {
                      e.currentTarget.style.backgroundColor = 'var(--color-light-navy)';
                      e.currentTarget.style.color = 'var(--color-light-slate)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (activeProject !== index) {
                      e.currentTarget.style.backgroundColor = 'transparent';
                      e.currentTarget.style.color = 'var(--color-slate)';
                    }
                  }}
                >
                  {project.title}
                </button>
              ))}
            </div>

            {/* Project Details */}
            <div className="flex-1 min-w-0">
              <AnimatePresence mode="wait">
                <motion.div
                  key={showCaseStudy ? `case-${activeProject}` : `overview-${activeProject}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  {/* Project Header */}
                  <div className="mb-6">
                    <h3 className="text-lg md:text-xl font-medium mb-1 md:mb-2"
                        style={{ color: 'var(--color-lightest-slate)' }}>
                      {allProjects[activeProject].title}
                    </h3>
                    
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      <span className="px-2 py-1 bg-light-navy text-green rounded text-xs font-mono border border-lightest-navy">
                        {allProjects[activeProject].category}
                      </span>
                      <span className="text-green font-mono text-xs">
                        ★ {allProjects[activeProject].stars} stars
                      </span>
                    </div>
                  </div>

                  {/* Project Image */}
                  {allProjects[activeProject].image && (
                    <div className="relative aspect-video rounded-lg overflow-hidden bg-light-navy mb-6 border border-lightest-navy">
                      <Image
                        src={allProjects[activeProject].image}
                        alt={allProjects[activeProject].imageAlt || allProjects[activeProject].title}
                        fill
                        className="object-cover hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}

                  {/* Case Study or Overview Content */}
                  {showCaseStudy && allProjects[activeProject].details ? (
                    <div className="space-y-6">
                      {/* Overview */}
                      <div>
                        <h4 className="text-sm font-mono text-green mb-2">Overview</h4>
                        <p className="text-slate text-sm md:text-base leading-relaxed">
                          {allProjects[activeProject].details.overview}
                        </p>
                      </div>

                      {/* Problem */}
                      <div>
                        <h4 className="text-sm font-mono text-green mb-2">The Problem</h4>
                        <p className="text-slate text-sm md:text-base leading-relaxed">
                          {allProjects[activeProject].details.problem}
                        </p>
                      </div>

                      {/* Solution */}
                      <div>
                        <h4 className="text-sm font-mono text-green mb-2">The Solution</h4>
                        <p className="text-slate text-sm md:text-base leading-relaxed">
                          {allProjects[activeProject].details.solution}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <>
                      {/* Project Description */}
                      <p className="text-slate text-sm md:text-base mb-6 leading-relaxed">
                        {allProjects[activeProject].description}
                      </p>

                      {/* Key Features */}
                      <div className="mb-6">
                        <h4 className="text-sm font-mono text-green mb-3">Key Features</h4>
                        <ul className="space-y-2">
                          {allProjects[activeProject].points?.map((point, i) => (
                            <li key={i} className="flex gap-2 md:gap-3 text-sm md:text-base"
                                style={{ color: 'var(--color-slate)' }}>
                              <span className="block mt-1 text-base md:text-lg flex-shrink-0"
                                    style={{ color: 'var(--color-green)' }}>
                                ▹
                              </span>
                              <span className="leading-relaxed">{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </>
                  )}

                  {/* Tech Stack */}
                  <div className="mb-6">
                    <h4 className="text-sm font-mono text-green mb-3">Technologies</h4>
                    <div className="flex flex-wrap gap-2">
                      {allProjects[activeProject].stack.map((tech) => (
                        <span key={tech} 
                              className="px-3 py-1 bg-light-navy text-slate rounded-full text-xs border border-lightest-navy">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Links */}
                  <div className="flex gap-4">
                    {allProjects[activeProject].github && allProjects[activeProject].github !== '#' && (
                      <a
                        href={allProjects[activeProject].github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm text-slate hover:text-green transition-colors"
                      >
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.205 11.387.6.113.82-.26.82-.58 0-.287-.01-1.05-.015-2.06-3.338.726-4.042-1.61-4.042-1.61-.546-1.39-1.335-1.76-1.335-1.76-1.09-.746.082-.73.082-.73 1.205.086 1.84 1.24 1.84 1.24 1.07 1.835 2.807 1.305 3.492.998.108-.776.418-1.306.762-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.468-2.38 1.235-3.22-.123-.3-.535-1.52.117-3.16 0 0 1.008-.322 3.3 1.23.96-.267 1.98-.4 3-.405 1.02.005 2.04.138 3 .405 2.29-1.552 3.297-1.23 3.297-1.23.653 1.64.24 2.86.118 3.16.768.84 1.233 1.91 1.233 3.22 0 4.61-2.804 5.62-5.476 5.92.43.37.824 1.102.824 2.22 0 1.602-.015 2.894-.015 3.287 0 .322.216.698.83.578C20.565 21.795 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                        </svg>
                        GitHub
                      </a>
                    )}
                    {allProjects[activeProject].live && allProjects[activeProject].live !== '#' && (
                      <a
                        href={allProjects[activeProject].live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm text-slate hover:text-green transition-colors"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                        Live Demo
                      </a>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16">
          <div className="bg-light-navy rounded-2xl border border-lightest-navy p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-lightest-slate mb-4">
              Have a Project in Mind?
            </h2>
            
            <p className="text-slate text-lg mb-8 max-w-2xl mx-auto">
              I'm always interested in hearing about new opportunities and exciting projects.
              Let's build something amazing together.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="px-8 py-4 bg-green text-white rounded-lg font-mono text-sm hover:bg-opacity-90 transition-all inline-flex items-center gap-2"
              >
                Get in Touch
              </Link>
              <Link
                href="/resume.pdf"
                className="px-8 py-4 border border-green text-green rounded-lg hover:bg-green-tint transition-all font-mono text-sm inline-flex items-center gap-2"
              >
                View Resume
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}