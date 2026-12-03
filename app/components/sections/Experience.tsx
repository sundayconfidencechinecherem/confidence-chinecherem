'use client';

import { useState } from 'react';
import { experience } from '@/app/lib/data';
import SectionHeading from '../ui/SectionHeading';
import { motion, AnimatePresence } from 'framer-motion';

export default function Experience() {
  const [active, setActive] = useState(0);

  return (
    <section id="experience" className="py-16 md:py-24 max-w-7xl mx-auto px-6">
      <SectionHeading number="02" title="Where I've Worked" />
      
      <div className="flex flex-col md:flex-row gap-6 md:gap-8 mt-6 md:mt-8">
        {/* Company tabs - Now with 4 items */}
        <div className="flex md:flex-col overflow-x-auto md:overflow-x-visible border-b md:border-b-0 md:border-l"
             style={{ borderColor: 'var(--color-lightest-navy)' }}>
          {experience.map((job, index) => (
            <button
              key={job.company}
              onClick={() => setActive(index)}
              className={`px-4 md:px-5 py-2 md:py-3 font-mono text-xs md:text-sm text-left whitespace-nowrap border-b-2 md:border-b-0 md:border-l-2 transition-all duration-300
                ${active === index 
                  ? 'border-green text-green bg-green-tint' 
                  : 'border-lightest-navy text-slate hover:bg-light-navy'
                }`}
              style={{
                borderColor: active === index 
                  ? 'var(--color-green)' 
                  : 'var(--color-lightest-navy)',
                color: active === index 
                  ? 'var(--color-green)' 
                  : 'var(--color-slate)',
                backgroundColor: active === index 
                  ? 'var(--color-green-tint)' 
                  : 'transparent'
              }}
              onMouseEnter={(e) => {
                if (active !== index) {
                  e.currentTarget.style.backgroundColor = 'var(--color-light-navy)';
                  e.currentTarget.style.color = 'var(--color-light-slate)';
                }
              }}
              onMouseLeave={(e) => {
                if (active !== index) {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.color = 'var(--color-slate)';
                }
              }}
            >
              {job.company}
            </button>
          ))}
        </div>

        {/* Job description */}
        <div className="flex-1 min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <h3 className="text-lg md:text-xl font-medium mb-1 md:mb-2"
                  style={{ color: 'var(--color-lightest-slate)' }}>
                {experience[active].role}{' '}
                <span style={{ color: 'var(--color-green)' }}>
                  @ {experience[active].company}
                </span>
              </h3>
              
              <p className="font-mono text-xs md:text-sm mb-4 md:mb-6"
                 style={{ color: 'var(--color-slate)' }}>
                {experience[active].period}
              </p>
              
              <ul className="space-y-3 md:space-y-4">
                {experience[active].description.map((item, i) => (
                  <li key={i} className="flex gap-2 md:gap-3 text-sm md:text-base"
                      style={{ color: 'var(--color-slate)' }}>
                    <span className="block mt-1 text-base md:text-lg flex-shrink-0"
                          style={{ color: 'var(--color-green)' }}>
                      ▹
                    </span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}