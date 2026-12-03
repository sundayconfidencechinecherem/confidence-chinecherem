'use client';

import { useState, useEffect } from 'react';
import { navigation } from '@/app/lib/data';
import ThemeToggle from '../ui/ThemeToggle';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const isHomePage = pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Determine the correct href for each navigation item
  const getItemHref = (itemId: string) => {
    // Pages (full routes)
    if (itemId === 'about') return '/#about';
    if (itemId === 'projects') return '/#projects';
    if (itemId === 'contact') return '/#contact';
    if (itemId === 'blog') return '/blog';
    
    // Sections (anchors on homepage only)
    return isHomePage ? `#${itemId}` : '/#${itemId}';
  };

  // Handle click for anchor links on homepage
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, itemId: string) => {
    const isSection = ['experience'].includes(itemId); // Only experience stays as section
    
    if (isHomePage && isSection) {
      e.preventDefault();
      const element = document.getElementById(itemId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsOpen(false);
  };

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled ? 'py-5 backdrop-blur-sm bg-navy/90 shadow-lg' : 'py-8'
    }`}>
      <nav className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo - Always goes to homepage */}
        <Link 
          href="/"
          className="text-green font-mono text-2xl font-bold hover:text-green/80 transition-all duration-300"
        >
          <span className="md:hidden">CC</span>
          <span className="hidden md:inline">Confidence Chinecherem</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navigation.map((item) => {
            // Experience stays as anchor on homepage, others go to pages
            if (item.id === 'experience') {
              return (
                <a
                  key={item.id}
                  href={isHomePage ? '#experience' : '/#experience'}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className="font-mono text-sm text-lightest-slate hover:text-green transition-colors duration-300"
                >
                  {item.label}
                </a>
              );
            } else {
              // About, Projects, Blog, Contact -> go to pages
              return (
                <Link
                  key={item.id}
                  href={getItemHref(item.id)}
                  onClick={() => setIsOpen(false)}
                  className="font-mono text-sm text-lightest-slate hover:text-green transition-colors duration-300"
                >
                  {item.label}
                </Link>
              );
            }
          })}
          
          {/* Theme Toggle */}
          <ThemeToggle />
          
          {/* CTA Button - Goes to Contact page */}
          <Link
            href="/#contact"
            className="px-4 py-2 border border-green text-green font-mono text-sm rounded hover:bg-green-tint transition-colors duration-300"
          >
            Contact Me
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center gap-3 md:hidden">
          <ThemeToggle />
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-lightest-slate hover:text-green transition-colors"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-light-navy/95 backdrop-blur-sm border-t border-lightest-navy">
          <div className="flex flex-col items-center py-8 gap-6">
            {navigation.map((item) => {
              // Experience stays as anchor on mobile
              if (item.id === 'experience') {
                return (
                  <a
                    key={item.id}
                    href={isHomePage ? '#experience' : '/#experience'}
                    onClick={(e) => {
                      handleNavClick(e, item.id);
                      setIsOpen(false);
                    }}
                    className="font-mono text-lightest-slate hover:text-green transition-colors text-lg"
                  >
                    {item.label}
                  </a>
                );
              } else {
                // About, Projects, Blog, Contact -> go to pages
                return (
                  <Link
                    key={item.id}
                    href={getItemHref(item.id)}
                    onClick={() => setIsOpen(false)}
                    className="font-mono text-lightest-slate hover:text-green transition-colors text-lg"
                  >
                    {item.label}
                  </Link>
                );
              }
            })}
            
            {/* Mobile CTA Button - Goes to Contact page */}
            <Link
              href="/#contact"
              onClick={() => setIsOpen(false)}
              className="px-4 py-2 border border-green text-green font-mono text-sm rounded hover:bg-green-tint transition-colors"
            >
              Contact Me
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}