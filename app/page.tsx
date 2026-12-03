import { Metadata } from 'next';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Experience from './components/sections/Experience'
import Projects from './components/sections/Projects';
import Contact from './components/sections/Contact';

export const metadata: Metadata = {
  title: 'Confidence Chinecherem - Software Engineer |  Cybersecurity Analyst | Tech Startup Founder',
  description: 'Software engineer focused on building accessible, high-performance solutions for startups, professionals, and growing businesses.',
keywords: 'software engineer, web accessibility, full stack software developer, software developer, full stack developer, software engineer in Nigeria, Software Engineer in Ghana, cybersecurity Professional, Cybersecurity Analyst in Nigeria, Tech Founder in Enugu, Founders in Nigeria, Confidence Chinecherem, mobile development, web development, Good Software Engineer in Nigeria',
  authors: [{ name: 'Confidence Chinecherem' }],
  openGraph: {
    title: 'Confidence Chinecherem - Software Engineer',
    description: 'Building accessible, high-performance solutions for startups, professionals, and growing businesses',
    url: 'https://confidencechinecherem.com',
    siteName: 'Confidence Chinecherem',
    images: [
      {
        url: '/og-image.jpg', 
        width: 1200,
        height: 630,
        alt: 'Confidence Chinecherem - Software Engineer',
      }
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Confidence Chinecherem - Software Engineer',
    description: 'Building accessible, high-performance solutions for startups, professionals, and growing businesses',
    creator: '@scchinecherem',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://confidencechinecherem.com',
  },
}

export default function Home() {
  return (
    <>
      <main> 
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>
    </>
  );
}