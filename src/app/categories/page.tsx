import React from 'react';
import Link from 'next/link';

export default function CategoriesPage() {
  const categories = ['Design', 'Typography', 'Engineering', 'Accessibility'];
  
  return (
    <div className="mx-auto max-w-3xl px-6 py-20">
      <h1 className="text-4xl font-extrabold tracking-tightest text-primary mb-8">Categories</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {categories.map((cat) => (
          <Link
            key={cat}
            href={`/?search=${encodeURIComponent(cat.toLowerCase())}`}
            className="flex items-center justify-between p-6 rounded-2xl border border-slate-100 bg-surface hover:bg-slate-100 transition-colors group"
          >
            <span className="font-semibold text-primary">{cat}</span>
            <span className="text-xs font-bold text-accent group-hover:translate-x-1 transition-transform">Explore →</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
