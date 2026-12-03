'use client';

import { getAllBlogPosts } from '../data/blogData';
import BlogCard from '../components/BlogCard';
import Image from 'next/image';
import Link from 'next/link';
import { useState, useRef, useEffect } from 'react';
import MailchimpNewsletter from '../components/MailchimpNewsletter';

export default function BlogPage() {
  const posts = getAllBlogPosts();
  const [visiblePosts, setVisiblePosts] = useState(6);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [currentSlide, setCurrentSlide] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  // Get unique categories
  const categories = ['All', ...new Set(posts.map(post => post.category))];

  // Get featured article (most recent)
  const featuredPost = posts[0];
  
  // Get latest articles (excluding featured)
  const latestPosts = posts.slice(1, visiblePosts);
  
  // Filter posts for carousel
  const carouselPosts = posts;

  const loadMore = () => {
    setVisiblePosts(prev => Math.min(prev + 3, posts.length));
  };

  const hasMore = visiblePosts < posts.length;

  // Carousel navigation - responsive items per view
  const getItemsPerView = () => {
    if (typeof window === 'undefined') return 5;
    if (window.innerWidth < 640) return 2;
    if (window.innerWidth < 768) return 3;
    if (window.innerWidth < 1024) return 4;
    return 5;
  };

  const [itemsPerView, setItemsPerView] = useState(5);

  useEffect(() => {
    const handleResize = () => {
      setItemsPerView(getItemsPerView());
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const nextSlide = () => {
    if (currentSlide < carouselPosts.length - itemsPerView) {
      setCurrentSlide(prev => prev + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(prev => prev - 1);
    }
  };

  return (
    <main className="min-h-screen bg-navy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 lg:py-24">
        {/* Hero Card - Clean blog intro */}
        <div className="mb-12 md:mb-16 bg-light-navy rounded-xl md:rounded-2xl border border-lightest-navy p-6 md:p-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 md:w-96 h-64 md:h-96 bg-green/5 rounded-full blur-3xl"></div>
          <div className="relative">
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 text-xs font-mono bg-green-tint text-green rounded-full">
                BLOG
              </span>
              <span className="text-sm text-slate font-mono">
                 Articles
              </span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-green mb-3 md:mb-4">
              Thoughts & Insights
            </h1>
            
            <p className="text-base sm:text-lg md:text-xl text-slate max-w-2xl">
              Exploring software development, cybersecurity, and career growth. 
              Real experiences, practical insights, and lessons learned.
            </p>
          </div>
        </div>

        {/* Category Filter - Responsive */}
        <div className="flex flex-wrap gap-2 md:gap-3 mb-10 md:mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-3 md:px-4 py-1.5 md:py-2 text-xs md:text-sm font-mono rounded-full transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-green text-white shadow-[0_0_15px_rgba(255,109,0,0.3)]'
                  : 'bg-light-navy text-slate hover:bg-green-tint hover:text-green border border-lightest-navy'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Featured Article */}
        {featuredPost && selectedCategory === 'All' && (
          <div className="mb-16 md:mb-20">
            <div className="flex items-center gap-3 mb-6 md:mb-8">
              <h2 className="text-xl md:text-2xl font-mono text-green">Featured Article</h2>
              <div className="h-px flex-1 bg-lightest-navy"></div>
            </div>
            
            <div className="relative group">
              <div className="absolute -inset-1 bg-green/20 rounded-lg blur-lg opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative">
                <BlogCard post={featuredPost} featured={true} />
              </div>
            </div>
          </div>
        )}

        {/* Latest Articles */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-6 md:mb-8">
            <h2 className="text-xl md:text-2xl font-mono text-green">Latest Articles</h2>
            <div className="h-px flex-1 bg-lightest-navy"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {latestPosts
              .filter(post => selectedCategory === 'All' || post.category === selectedCategory)
              .map((post, index) => (
                <div 
                  key={post.id} 
                  className="animate-fadeIn h-full"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <BlogCard post={post} />
                </div>
              ))}
          </div>

          {/* Load More Button */}
          {hasMore && (
            <div className="flex justify-center mt-8 md:mt-10">
              <button
                onClick={loadMore}
                className="px-6 md:px-8 py-2.5 md:py-3 border border-green text-green rounded-lg hover:bg-green-tint transition-colors font-mono text-xs md:text-sm inline-flex items-center gap-2 group"
              >
                <span>Load More Articles</span>
                <svg className="w-4 h-4 group-hover:translate-y-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7-7-7m14-6l-7 7-7-7" />
                </svg>
              </button>
            </div>
          )}
        </div>

        {/* Newsletter Card - Well positioned */}
         <MailchimpNewsletter />

        {/* You May Also Like - Carousel */}
        <div>
          <div className="flex items-center gap-3 mb-6 md:mb-8">
            <h2 className="text-xl md:text-2xl font-mono text-green">You May Also Like</h2>
            <div className="h-px flex-1 bg-lightest-navy"></div>
            
            {/* Carousel Controls - Hidden on mobile */}
            <div className="hidden sm:flex gap-2">
              <button
                onClick={prevSlide}
                disabled={currentSlide === 0}
                className={`p-2 rounded-full transition-colors ${
                  currentSlide === 0 
                    ? 'text-slate-dark cursor-not-allowed' 
                    : 'text-green hover:bg-green-tint'
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={nextSlide}
                disabled={currentSlide >= carouselPosts.length - itemsPerView}
                className={`p-2 rounded-full transition-colors ${
                  currentSlide >= carouselPosts.length - itemsPerView
                    ? 'text-slate-dark cursor-not-allowed'
                    : 'text-green hover:bg-green-tint'
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          {/* Carousel Container */}
          <div className="relative overflow-hidden px-1" ref={carouselRef}>
            <div 
              className="flex transition-transform duration-500 ease-in-out gap-3 md:gap-4"
              style={{ transform: `translateX(-${currentSlide * (100 / itemsPerView)}%)` }}
            >
              {carouselPosts.map((post) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="group flex-shrink-0"
                  style={{ width: `calc(${100 / itemsPerView}% - ${(itemsPerView - 1) * 16 / itemsPerView}px)` }}
                >
                  <div className="bg-light-navy rounded-lg overflow-hidden border border-lightest-navy hover:border-green/30 transition-all duration-300 h-full">
                    {/* Responsive image height */}
                    <div className="relative w-full pt-[60%] sm:pt-[56.25%] md:pt-[60%] overflow-hidden">
                      <Image
                        src={post.coverImage || '/images/placeholder.jpg'}
                        alt={post.title}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-2 md:p-3">
                      <div className="flex items-center gap-1 md:gap-2 text-xs text-slate mb-1 flex-wrap">
                        <span className="text-green font-medium text-[10px] md:text-xs">{post.category}</span>
                        <span>•</span>
                        <span className="text-[10px] md:text-xs">{post.readTime}</span>
                      </div>
                      <h4 className="text-xs sm:text-sm font-bold text-lightest-slate group-hover:text-green transition-colors line-clamp-2">
                        {post.title}
                      </h4>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Mobile Carousel Indicators */}
          <div className="flex sm:hidden justify-center gap-2 mt-4">
            {Array.from({ length: Math.max(0, Math.ceil(carouselPosts.length / itemsPerView)) }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index * itemsPerView)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  Math.floor(currentSlide / itemsPerView) === index
                    ? 'w-6 bg-green'
                    : 'w-1.5 bg-lightest-navy hover:bg-green/50'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </main>
  );
}