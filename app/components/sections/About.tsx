'use client';

import { about, skills } from '@/app/lib/data';
import SectionHeading from '../ui/SectionHeading';
import Image from 'next/image';

export default function About() {
  // Find project links for easy reference
  const excellentProperty = about.projects.find(p => p.name === 'Excellent Property');
  const craveo = about.projects.find(p => p.name === 'Craveo');

  return (
    <section id="about" className="py-24 max-w-7xl mx-auto px-6">
      <SectionHeading number="01" title="About Me" />

      <div className="grid md:grid-cols-3 gap-12">
        {/* Left Column - Text Content */}
        <div className="md:col-span-2 flex flex-col justify-center">


          {/* Paragraphs with linked mentions */}
          <div className="space-y-4">
            {/* Education paragraph */}
            <p className="text-slate leading-relaxed">
              I'm a Software Engineer with a unique blend of academic rigor and hands-on training. 
              Currently pursuing a{' '}
              Postgraduate Diploma in Computer Science at 
              <a 
                href={about.education.universityLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-green hover:underline font-medium"
              >  ESUT
              </a>
              , I combine theoretical foundations with practical expertise gained from rigorous programs at{' '}
              <a 
                href={about.education.bootcamps[0].link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-green hover:underline font-medium"
              >
                Codetrain Africa Ghana
              </a>{' '}
              and{' '}
              <a 
                href={about.education.bootcamps[1].link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-green hover:underline font-medium"
              >
                ALX ProDev Software Engineering
              </a>.
            </p>

            {/* Projects paragraph */}
            <p className="text-slate leading-relaxed">
              I've guided projects from initial wireframes to successful deployments, including{' '}
              <a 
                href={excellentProperty?.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-green hover:underline font-medium"
              >
                real estate platforms
              </a>
              ,{' '}
              <a 
                href={craveo?.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-green hover:underline font-medium"
              >
                food ordering systems
              </a>
              , and educational tech platforms. Each project is built with a focus on accessibility, performance, and user experience.
            </p>

            {/* Value proposition paragraph */}
            <p className="text-slate leading-relaxed">
              What sets me apart is my ability to break complex problems into clear, actionable solutions—delivering products that don't just function, but truly serve their users.
            </p>
          </div>

          {/* Technologies Section */}
          <div className="mt-8">
            <h3 className="text-lightest-slate font-mono text-sm mb-4">
              Technologies I work with:
            </h3>
            <ul className="grid grid-cols-2 gap-2 font-mono text-sm">
              {skills.development.slice(0, 8).map((skill) => (
                <li key={skill} className="text-slate flex items-center gap-2">
                  <span className="text-green">▹</span>
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Profile Image - Desktop */}
        <div className="hidden md:block relative">
          <div className="relative w-80 h-80 mx-auto">
            <div className="absolute inset-0 bg-green/20 rounded-lg transform translate-x-4 translate-y-4" />
            <div className="absolute inset-0 border-2 border-green rounded-lg transform -translate-x-4 -translate-y-4" />
            <div className="absolute inset-0 bg-light-navy rounded-lg flex items-center justify-center overflow-hidden">
              <Image
                src={'/images/confidence03.jpg'}
                width={240}
                height={240}
                alt="Confidence Chinecherem"
                className="object-cover w-full h-full rounded-lg"
              />
            </div>
          </div>
        </div>

        {/* Profile Image - Mobile */}
        <div className="block md:hidden mt-8 mb-8">
          <div className="relative w-64 h-64 mx-auto">
            <div className="absolute inset-0 bg-green/20 rounded-lg transform translate-x-3 translate-y-3" />
            <div className="absolute inset-0 border-2 border-green rounded-lg transform -translate-x-3 -translate-y-3" />
            <div className="absolute inset-0 bg-light-navy rounded-lg flex items-center justify-center overflow-hidden">
              <Image
                src={'/images/confidence03.jpg'}
                width={240}
                height={240}
                alt="Confidence Chinecherem"
                className="object-cover w-full h-full rounded-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}