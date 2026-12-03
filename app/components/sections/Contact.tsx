'use client';

import { contact } from '@/app/lib/data';
import SectionHeading from '../ui/SectionHeading';
import { useState, FormEvent } from 'react';
import { Calendar, Mail } from 'lucide-react';

// Formspree integration - replace with your actual Formspree endpoint
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xzdaeokn';

// Social Icons
const GithubIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.205 11.387.6.113.82-.26.82-.58 0-.287-.01-1.05-.015-2.06-3.338.726-4.042-1.61-4.042-1.61-.546-1.39-1.335-1.76-1.335-1.76-1.09-.746.082-.73.082-.73 1.205.086 1.84 1.24 1.84 1.24 1.07 1.835 2.807 1.305 3.492.998.108-.776.418-1.306.762-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.468-2.38 1.235-3.22-.123-.3-.535-1.52.117-3.16 0 0 1.008-.322 3.3 1.23.96-.267 1.98-.4 3-.405 1.02.005 2.04.138 3 .405 2.29-1.552 3.297-1.23 3.297-1.23.653 1.64.24 2.86.118 3.16.768.84 1.233 1.91 1.233 3.22 0 4.61-2.804 5.62-5.476 5.92.43.37.824 1.102.824 2.22 0 1.602-.015 2.894-.015 3.287 0 .322.216.698.83.578C20.565 21.795 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
);

const LinkedInIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451c.98 0 1.778-.773 1.778-1.729V1.729C24 .774 23.204 0 22.225 0z"/>
  </svg>
);

const XIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const WebsiteIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
  </svg>
);

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        const data = await response.json();
        setStatus('error');
        setErrorMessage(data.error || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      setStatus('error');
      setErrorMessage('Failed to send message. Please try again later.');
    }
  };

  return (
    <section id="contact" className="py-24 max-w-7xl mx-auto px-6">
      <SectionHeading number="04" title="Get In Touch" />
      
      <div className="grid md:grid-cols-2 gap-12 mt-12">
        {/* Left Column - Contact Info */}
        <div className="space-y-8">
          <div>
            <h2 className="text-lightest-slate text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Let's <span className="text-green">Work Together</span>
            </h2>
            
            <p className="text-slate text-lg leading-relaxed">
              I'm currently looking for new opportunities as a frontend engineer.
              Whether you have a question or just want to say hi, I'll do my best
              to get back to you!
            </p>
          </div>

          {/* Quick Contact Options */}
          <div className="space-y-4">
        

            <a
              href={contact.calendly}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 bg-light-navy rounded-lg border border-lightest-navy hover:border-green transition-colors group"
            >
              <div className="w-10 h-10 bg-green-tint rounded-full flex items-center justify-center text-green text-xl">
                <Calendar />
              </div>
              <div>
                <div className="text-sm text-slate font-mono">Schedule a   30-min Call</div>
      
              </div>
            </a>
          </div>

          {/* Social Links with Real Icons */}
          <div>
            <h3 className="text-lightest-slate font-bold font-mono mb-4">Connect With Me</h3>
            <div className="flex gap-4">
              <a
                href="mailto:dev.confidencechinecherem.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-light-navy rounded-full flex items-center justify-center text-slate hover:text-green hover:border-green border border-lightest-navy transition-all"
                aria-label="GitHub"
              >
                <Mail className="w-5 h-5" />
              </a>
              <a
                href="https://github.com/sundayconfidencechinecherem"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-light-navy rounded-full flex items-center justify-center text-slate hover:text-green hover:border-green border border-lightest-navy transition-all"
                aria-label="GitHub"
              >
                <GithubIcon className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com/in/confidencechinecherem"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-light-navy rounded-full flex items-center justify-center text-slate hover:text-green hover:border-green border border-lightest-navy transition-all"
                aria-label="LinkedIn"
              >
                <LinkedInIcon className="w-5 h-5" />
              </a>
              <a
                href="https://x.com/scchinecherem"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-light-navy rounded-full flex items-center justify-center text-slate hover:text-green hover:border-green border border-lightest-navy transition-all"
                aria-label="X (Twitter)"
              >
                <XIcon className="w-5 h-5" />
              </a>
              <a
                href="https://confidencechinecherem.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-light-navy rounded-full flex items-center justify-center text-slate hover:text-green hover:border-green border border-lightest-navy transition-all"
                aria-label="Personal Website"
              >
                <WebsiteIcon className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column - Contact Form */}
        <div className="bg-light-navy p-8 rounded-2xl border border-lightest-navy">
          <h3 className="text-2xl font-bold text-lightest-slate mb-6">Send a Message</h3>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Success Message */}
            {status === 'success' && (
              <div className="p-4 bg-green-tint border border-green rounded-lg">
                <p className="text-green text-center">
                 Message sent successfully! I'll get back to you soon.
                </p>
              </div>
            )}

            {/* Error Message */}
            {status === 'error' && (
              <div className="p-4 bg-red-500/10 border border-red-500 rounded-lg">
                <p className="text-red-500 text-center">
                  {errorMessage || 'Failed to send message. Please try again.'}
                </p>
              </div>
            )}

            {/* Name Field */}
            <div>
              <label 
                htmlFor="name" 
                className="block text-lightest-slate font-mono text-sm mb-2"
              >
                Name <span className="text-green">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="John Doe"
                className="w-full px-4 py-3 bg-navy border border-lightest-navy rounded-lg text-lightest-slate placeholder-slate/50 focus:outline-none focus:border-green transition-colors"
                disabled={status === 'loading'}
              />
            </div>

            {/* Email Field */}
            <div>
              <label 
                htmlFor="email" 
                className="block text-lightest-slate font-mono text-sm mb-2"
              >
                Email <span className="text-green">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="john@example.com"
                className="w-full px-4 py-3 bg-navy border border-lightest-navy rounded-lg text-lightest-slate placeholder-slate/50 focus:outline-none focus:border-green transition-colors"
                disabled={status === 'loading'}
              />
            </div>

            {/* Message Field */}
            <div>
              <label 
                htmlFor="message" 
                className="block text-lightest-slate font-mono text-sm mb-2"
              >
                Message <span className="text-green">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                placeholder="Tell me about your project or opportunity..."
                className="w-full px-4 py-3 bg-navy border border-lightest-navy rounded-lg text-lightest-slate placeholder-slate/50 focus:outline-none focus:border-green transition-colors resize-none"
                disabled={status === 'loading'}
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full px-8 py-4 bg-green text-white rounded-lg font-mono text-sm hover:bg-opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2"
            >
              {status === 'loading' ? (
                <>
                  <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Sending...</span>
                </>
              ) : (
                'Send Message'
              )}
            </button>
          </form>
        </div>
      </div>



    </section>
  );
}