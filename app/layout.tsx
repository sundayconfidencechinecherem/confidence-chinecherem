// app/layout.tsx
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Navbar from './components/layout/Navbar' 
import Footer from './components/layout/Footer' 
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL('https://confidencechinecherem.com'),
  title: {
    default: 'Confidence Chinecherem - Software Engineer',
    template: '%s | Confidence Chinecherem'
  },
  description: 'Software engineer focused on building accessible, high-performance solutions for startups, professionals, and growing businesses.',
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Theme script to prevent flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const savedTheme = localStorage.getItem('theme');
                  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  
                  if (savedTheme === 'light') {
                    document.documentElement.setAttribute('data-theme', 'light');
                  } else if (savedTheme === 'dark') {
                    document.documentElement.setAttribute('data-theme', 'dark');
                  } else if (systemPrefersDark) {
                    document.documentElement.setAttribute('data-theme', 'dark');
                  } else {
                    document.documentElement.setAttribute('data-theme', 'light');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body className={inter.className}>
        <Navbar /> 
        {children}
        <Footer /> 
      </body>
    </html>
  )
}