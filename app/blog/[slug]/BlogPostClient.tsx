'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { BlogPost, blogPosts } from '@/app/data/blogData';
import { InstagramIcon } from 'lucide-react';

// Simple icon components
const FacebookIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879v-6.99h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.99C18.343 21.128 22 16.991 22 12z"/></svg>
);

const TwitterIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
);

const LinkedInIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451c.979 0 1.771-.773 1.771-1.729V1.729C24 .774 23.204 0 22.225 0z"/></svg>
);

const LinkIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>
);

const ExpandIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" /></svg>
);

const CloseIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
);

// Helper function to get recent posts
function getRecentPosts(currentPostId: string, limit: number = 3): BlogPost[] {
  return blogPosts
    .filter(post => post.id !== currentPostId)
    .sort((a: BlogPost, b: BlogPost) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    )
    .slice(0, limit);
}

// Function to parse content with embedded images
function parseContent(content: string) {
  const lines = content.split('\n');
  const blocks: { type: 'text' | 'image'; content: string; caption?: string }[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    
    const imageMatch = line.match(/!\[(.*?)\]\((.*?)\)/);
    
    if (imageMatch) {
      const alt = imageMatch[1];
      const url = imageMatch[2];
      let caption = '';
      if (i + 1 < lines.length && lines[i + 1].trim().startsWith('*')) {
        caption = lines[i + 1].trim().replace(/^\*+|\*+$/g, '').trim();
        i += 2;
      } else {
        i += 1;
      }
      
      blocks.push({
        type: 'image',
        content: url,
        caption: caption || alt
      });
    } else {
      blocks.push({
        type: 'text',
        content: line
      });
      i++;
    }
  }

  return blocks;
}

interface BlogPostClientProps {
  post: BlogPost;
}

export default function BlogPostClient({ post }: BlogPostClientProps) {
  const [imageError, setImageError] = useState<Record<string, boolean>>({});
  const [expandedImage, setExpandedImage] = useState<string | null>(null);
  const recentPosts = getRecentPosts(post.id, 3);
  const [copySuccess, setCopySuccess] = useState(false);

  const contentBlocks = parseContent(post.content);

  // FIXED: No more ESLint warning - generate URL on demand
  const getShareUrl = () => {
    if (typeof window === 'undefined') return '';
    return `${window.location.origin}/blog/${post.slug}`;
  };

  const shareTitle = post.title;

  const shareOnFacebook = () => {
    const url = getShareUrl();
    if (!url) return;
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank', 'noopener,noreferrer,width=600,height=400');
  };

  const shareOnTwitter = () => {
    const url = getShareUrl();
    if (!url || !shareTitle) return;
    window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(shareTitle)}`, '_blank', 'noopener,noreferrer,width=600,height=400');
  };

  const shareOnLinkedIn = () => {
    const url = getShareUrl();
    if (!url) return;
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, '_blank', 'noopener,noreferrer,width=600,height=400');
  };

  const copyToClipboard = async () => {
    const url = getShareUrl();
    if (!url) return;
    try {
      await navigator.clipboard.writeText(url);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleImageError = (imageUrl: string) => {
    setImageError(prev => ({ ...prev, [imageUrl]: true }));
  };

  useEffect(() => {
    if (expandedImage) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [expandedImage]);

  return (
    <>
      {/* Expanded Image Modal */}
      {expandedImage && (
        <div 
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 md:p-8"
          onClick={() => setExpandedImage(null)}
        >
          <button
            onClick={() => setExpandedImage(null)}
            className="absolute top-4 right-4 md:top-8 md:right-8 text-white hover:text-green transition-colors z-10"
            aria-label="Close fullscreen image"
          >
            <CloseIcon className="w-6 h-6 md:w-8 md:h-8" />
          </button>
          <div className="relative w-full h-full max-w-7xl max-h-[90vh]">
            <Image
              src={expandedImage}
              alt="Expanded view"
              fill
              className="object-contain"
              sizes="100vw"
              priority
            />
          </div>
        </div>
      )}

      <main className="min-h-screen bg-navy pt-8 md:pt-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          {/* Back to Blog Link */}
          <div className="mb-8">
            <Link
              href="/blog"
              className="inline-flex items-center text-sm text-slate hover:text-green transition-colors group"
            >
              <span className="mr-2 group-hover:-translate-x-1 transition-transform">←</span>
              Back to Blog
            </Link>
          </div>

          {/* Article Header */}
          <header className="mb-8">
            <div className="flex items-center gap-3 text-sm mb-4">
              <span className="text-green font-medium uppercase tracking-wider">
                {post.category}
              </span>
              <span className="text-lightest-navy">•</span>
              <span className="text-slate">{post.date}</span>
              <span className="text-lightest-navy">•</span>
              <span className="text-slate">{post.readTime}</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-green mb-6 leading-tight">
              {post.title}
            </h1>

          
          </header>

          {/* Cover Image */}
          {post.coverImage && !imageError[post.coverImage] && (
            <div className="mb-12 group relative">
              <div 
                className="relative w-full aspect-video rounded-lg overflow-hidden cursor-pointer bg-light-navy ring-1 ring-lightest-navy" 
                onClick={() => setExpandedImage(post.coverImage!)}
              >
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 900px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  priority
                  onError={() => handleImageError(post.coverImage!)}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/60 text-white p-2 rounded-full">
                    <ExpandIcon className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </div>
          )}



          {/* Article Content */}
          <article className="prose prose-lg max-w-none prose-headings:font-bold prose-headings:text-green prose-p:text-slate prose-p:leading-relaxed prose-a:text-green prose-a:no-underline hover:prose-a:underline mb-16">
            {contentBlocks.map((block, index) => {
              if (block.type === 'image') {
                return (
                  <figure key={`img-${index}`} className="my-10">
                    <div 
                      className="relative w-full aspect-video rounded-lg overflow-hidden bg-light-navy group cursor-pointer ring-1 ring-lightest-navy"
                      onClick={() => setExpandedImage(block.content)}
                    >
                      {!imageError[block.content] ? (
                        <>
                          <Image
                            src={block.content}
                            alt={block.caption || `Blog image ${index + 1}`}
                            fill
                            sizes="(max-width: 768px) 100vw, 800px"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                            onError={() => handleImageError(block.content)}
                          />
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                            <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/60 text-white p-2 rounded-full">
                              <ExpandIcon className="w-4 h-4" />
                            </div>
                          </div>
                        </>
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-light-navy text-slate">
                          <span>Image not available</span>
                        </div>
                      )}
                    </div>
                    {block.caption && (
                      <figcaption className="text-center text-sm text-slate mt-3 italic">
                        {block.caption}
                      </figcaption>
                    )}
                  </figure>
                );
              } else {
                const line = block.content;
                
                if (line.match(/!\[.*\]\(.*\)/)) {
                  return null;
                }
                
                if (line.startsWith('# ')) {
                  return <h1 key={`text-${index}`} className="text-3xl font-bold text-green mt-12 mb-6">{line.slice(2)}</h1>;
                }
                if (line.startsWith('## ')) {
                  return <h2 key={`text-${index}`} className="text-2xl font-bold text-green mt-10 mb-4">{line.slice(3)}</h2>;
                }
                if (line.startsWith('### ')) {
                  return <h3 key={`text-${index}`} className="text-xl font-bold text-green mt-8 mb-3">{line.slice(4)}</h3>;
                }
                if (line.startsWith('- ')) {
                  return <li key={`text-${index}`} className="ml-6 text-slate mb-2 list-disc">{line.slice(2)}</li>;
                }
                if (line.startsWith('> ')) {
                  return <blockquote key={`text-${index}`} className="border-l-4 border-green pl-6 my-6 italic text-slate bg-green-tint/30 py-2 pr-4 rounded-r">{line.slice(2)}</blockquote>;
                }
                if (line.startsWith('1. ')) {
                  return <li key={`text-${index}`} className="ml-6 text-slate mb-2 list-decimal">{line.slice(3)}</li>;
                }
                if (line.trim() === '') {
                  return <div key={`text-${index}`} className="h-6" />;
                }
                
                return <p key={`text-${index}`} className="text-slate leading-relaxed mb-6">{line}</p>;
              }
            })}
          </article>

      

          {/* Author Bio Card */}
          <div className="bg-light-navy p-8 rounded-lg mb-12 border border-lightest-navy">
            <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start">
              <div className="relative w-20 h-20 rounded-full overflow-hidden shrink-0 bg-lightest-navy ring-2 ring-green/20">
                {!imageError[post.author.image] ? (
                  <Image
                    src={post.author.image}
                    alt={post.author.name}
                    fill
                    sizes="80px"
                    className="object-cover"
                    onError={() => handleImageError(post.author.image)}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate text-2xl">
                    <span>{post.author.name.charAt(0)}</span>
                  </div>
                )}
              </div>
              <div className="text-center sm:text-left">
                <h3 className="text-xl font-bold text-green mb-2">
                  About {post.author.name}
                </h3>
                <p className="text-slate mb-4">
                  {post.author.bio}
                </p>
                <div className="flex gap-4 justify-center sm:justify-start">
                  <div className="flex items-center gap-4 mb-10">
  <span className="text-sm font-medium text-slate">Connect With me:</span>
  
  {/* Facebook */}
  <a 
    href="https://facebook.com/sconfidencechinecherem" 
    target="_blank" 
    rel="noopener noreferrer"
    className="text-slate hover:text-green transition-colors"
    aria-label="Facebook"
  >
    <FacebookIcon className="w-5 h-5" />
  </a>

  {/* Twitter/X */}
  <a 
    href="https://twitter.com/scchinecherem" 
    target="_blank" 
    rel="noopener noreferrer"
    className="text-slate hover:text-green transition-colors"
    aria-label="X (Twitter)"
  >
    <TwitterIcon className="w-5 h-5" />
  </a>

  {/* Instagram */}
  <a 
    href="https://instagram.com/sconfidencechinecherem" 
    target="_blank" 
    rel="noopener noreferrer"
    className="text-slate hover:text-green transition-colors"
    aria-label="Instagram"
  >
    <InstagramIcon className="w-5 h-5" />
  </a>


</div>
                 </div>
              </div>
            </div>
          </div>

          {/* Recent Posts */}
          <div>
            <h2 className="text-2xl font-bold text-green mb-6">You May Also Like</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {recentPosts.map((recentPost) => (
                <Link key={recentPost.id} href={`/blog/${recentPost.slug}`} className="group">
                  <article>
                    {recentPost.coverImage && (
                      <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-light-navy mb-3 ring-1 ring-lightest-navy">
                        <Image
                          src={recentPost.coverImage}
                          alt=""
                          fill
                          sizes="(max-width: 768px) 100vw, 250px"
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    )}
                    <div>
                      <div className="flex items-center gap-2 text-xs text-slate mb-1">
                        <span>{recentPost.date}</span>
                        <span>•</span>
                        <span>{recentPost.readTime}</span>
                      </div>
                      <h3 className="font-bold text-lightest-slate group-hover:text-green transition-colors line-clamp-2">
                        {recentPost.title}
                      </h3>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </div>

          {/* Bottom Social Share */}
          <div className="mt-12 flex items-center gap-4 pt-6 border-t border-lightest-navy">
            <span className="text-sm font-medium text-slate">Share this article:</span>
            <button onClick={shareOnFacebook} className="text-slate hover:text-green transition-colors">
              <FacebookIcon className="w-5 h-5" />
            </button>
            <button onClick={shareOnTwitter} className="text-slate hover:text-green transition-colors">
              <TwitterIcon className="w-5 h-5" />
            </button>
            <button onClick={shareOnLinkedIn} className="text-slate hover:text-green transition-colors">
              <LinkedInIcon className="w-5 h-5" />
            </button>
            <button
              onClick={copyToClipboard}
              className="text-slate hover:text-green transition-colors relative"
              aria-label="Copy link"
            >
              <LinkIcon className="w-5 h-5" />
              {copySuccess && (
                <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-green text-white text-xs py-1 px-2 rounded whitespace-nowrap">
                  Copied!
                </span>
              )}
            </button>
          </div>
        </div>
      </main>
    </>
  );
}