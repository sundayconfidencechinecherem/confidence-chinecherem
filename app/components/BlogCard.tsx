'use client';

import Link from 'next/link';
import Image from 'next/image';
import { BlogPost } from '../data/blogData';
import { useState } from 'react';

interface BlogCardProps {
  post: BlogPost;
  featured?: boolean;
}

export default function BlogCard({ post, featured = false }: BlogCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <article className={`
      bg-light-navy dark:bg-light-navy-dark 
      rounded-lg overflow-hidden transition-all duration-300
      hover:transform hover:-translate-y-2
      border border-transparent hover:border-green/20
      flex flex-col h-full
      ${featured ? 'md:flex-row' : ''}
    `}>
      {/* Featured Image */}
      {post.coverImage && !imageError && (
        <Link 
          href={`/blog/${post.slug}`} 
          className={`
            block relative overflow-hidden
            ${featured ? 'w-full md:w-2/5 h-56 md:h-auto' : 'w-full h-48'}
          `}
        >
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            sizes={featured ? '(max-width: 768px) 100vw, 40vw' : '(max-width: 768px) 100vw, 33vw'}
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            onError={() => setImageError(true)}
          />
          {featured && (
            <div className="absolute top-4 left-4 bg-green text-white px-3 py-1 rounded-full text-xs font-mono z-10">
              Featured
            </div>
          )}
        </Link>
      )}
      
      <div className={`
        flex flex-col flex-grow
        ${featured ? 'p-6 md:p-8 md:w-3/5' : 'p-6'}
      `}>
        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 mb-3 font-mono text-xs sm:text-sm">
          <span className="text-green font-medium">{post.category}</span>
          <span className="hidden sm:block text-lightest-navy">•</span>
          <span className="text-slate dark:text-slate-dark">
            {post.date} • {post.readTime}
          </span>
        </div>
        
        <Link href={`/blog/${post.slug}`} className="group mb-3">
          <h2 className={`
            font-bold text-lightest-slate dark:text-white-dark
            hover:text-green transition-colors
            ${featured ? 'text-2xl sm:text-3xl md:text-4xl' : 'text-xl sm:text-2xl'}
          `}>
            {post.title}
          </h2>
        </Link>
        
        <p className={`
          text-slate dark:text-slate-dark mb-4 flex-grow
          ${featured ? 'text-base sm:text-lg' : 'text-sm sm:text-base'}
        `}>
          {post.excerpt}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-6">
          {post.tags.slice(0, 3).map((tag) => (
            <span 
              key={tag}
              className="px-2 py-0.5 sm:px-3 sm:py-1 text-xs font-mono bg-green-tint text-green rounded-full"
            >
              #{tag}
            </span>
          ))}
        </div>
        
        <Link 
          href={`/blog/${post.slug}`}
          className="inline-flex items-center gap-2 text-green font-mono text-xs sm:text-sm group mt-auto w-fit"
        >
          Read More
          <span className="transform transition-transform group-hover:translate-x-1">→</span>
        </Link>
      </div>
    </article>
  );
}