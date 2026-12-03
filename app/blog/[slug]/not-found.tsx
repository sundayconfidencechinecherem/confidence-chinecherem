import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-green mb-4">404</h1>
        <h2 className="text-3xl font-bold text-lightest-slate dark:text-white-dark mb-6">
          Blog Post Not Found
        </h2>
        <p className="text-slate dark:text-slate-dark mb-8 max-w-md">
          The article you re looking for doesn t exist or has been moved.
        </p>
        <Link 
          href="/blog"
          className="inline-flex items-center gap-2 px-6 py-3 border-2 border-green text-green rounded font-mono hover:bg-green-tint transition-colors"
        >
          ← Back to Blog
        </Link>
      </div>
    </div>
  );
}