import { getAllBlogPosts, getBlogPostBySlug } from '@/app/data/blogData';
import { notFound } from 'next/navigation';
import BlogPostClient from './BlogPostClient';

export async function generateStaticParams() {
  const posts = getAllBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

// Make page async
export default async function Page({ params }: { params: { slug: string } | Promise<{ slug: string }> }) {
  // unwrap params if it's a Promise
  const resolvedParams = await params;
  const post = getBlogPostBySlug(resolvedParams.slug);

  if (!post) return notFound();

  return <BlogPostClient post={post} />;
}
