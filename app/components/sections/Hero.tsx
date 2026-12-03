'use client';

import { personalInfo, hero } from '@/app/lib/data';
import Button from '../ui/Button';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section id="top" className="min-h-screen flex items-center py-32">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span
            className="font-mono text-lg mb-5 block"
            style={{ color: 'var(--color-green)' }}
          >
            {hero.greeting}
          </span>

          <h1
            className="text-5xl md:text-7xl font-bold mb-4"
            style={{ color: 'var(--color-lightest-slate)' }}
          >
            {personalInfo.name}.
          </h1>

          <h2
            className="text-4xl md:text-6xl font-bold mb-6"
            style={{ color: 'var(--color-green)' }}
          >
            {personalInfo.title}.
          </h2>

          <p
            className="text-lg md:text-xl max-w-2xl mb-8"
            style={{ color: 'var(--color-slate)' }}
          >
            {hero.oneLiner}
            <br />

            <span style={{ color: 'var(--color-light-slate)' }}>
              {hero.descriptionBefore}

              <a
                href={hero.companyLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white font-semibold hover:underline"
              >
                {hero.companyName}
              </a>

              {hero.descriptionAfter}
            </span>
          </p>

          <div className="flex gap-4">
            <Button href="#contact">Get In Touch</Button>
            <Button href="#projects" variant="secondary">
              View Projects
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
