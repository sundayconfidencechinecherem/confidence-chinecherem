// app/components/projects/ProjectsCTA.tsx
'use client';

import Link from 'next/link';

export default function ProjectsCTA() {
  return (
    <section className="py-16 max-w-7xl mx-auto px-6">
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
            📧 Get in Touch
          </Link>
          <Link
            href="/resume.pdf"
            className="px-8 py-4 border border-green text-green rounded-lg hover:bg-green-tint transition-all font-mono text-sm inline-flex items-center gap-2"
          >
            📄 View Resume
          </Link>
        </div>
      </div>
    </section>
  );
}