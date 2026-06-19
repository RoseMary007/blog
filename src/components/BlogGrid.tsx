'use client';

import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Post } from '../types/blog';
import SearchBar from './SearchBar';
import BlogCard from './BlogCard';

interface BlogGridProps {
  initialPosts: Post[];
  defaultSearch?: string;
}

export default function BlogGrid({ initialPosts, defaultSearch = '' }: BlogGridProps) {
  const [search, setSearch] = useState(defaultSearch);

  // Sync search state and update browser URL without full-page reloads
  const handleSearchChange = (value: string) => {
    setSearch(value);
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (value.trim()) {
        params.set('search', value);
      } else {
        params.delete('search');
      }
      const newRelativePathQuery = window.location.pathname + (params.toString() ? `?${params.toString()}` : '');
      window.history.replaceState(null, '', newRelativePathQuery);
    }
  };

  // Fetch posts from local API route with active query key dependency
  const { data: posts = [], isLoading, isFetching } = useQuery<Post[]>({
    queryKey: ['posts', search],
    queryFn: async () => {
      if (!search.trim()) return initialPosts;
      const res = await fetch(`/api/posts?search=${encodeURIComponent(search)}`);
      if (!res.ok) throw new Error('Failed to fetch filtered posts');
      return res.json();
    },
    initialData: search === defaultSearch ? initialPosts : undefined,
  });

  return (
    <div className="space-y-12">
      {/* Search Bar */}
      <div className="flex justify-center">
        <SearchBar value={search} onChange={handleSearchChange} />
      </div>

      {/* Grid wrapper */}
      <div className="relative min-h-[400px]">
        {/* Grid content with dynamic active states */}
        <div className={`transition-opacity duration-200 ${isFetching && !isLoading ? 'opacity-60' : 'opacity-100'}`}>
          {posts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
              {posts.map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            !isLoading && (
              <div className="flex flex-col items-center justify-center text-center py-20">
                <p className="text-lg font-semibold text-primary">No articles found</p>
                <p className="text-sm text-secondary mt-1 max-w-sm">
                  We couldn't find any articles matching "{search}". Try searching for categories like "Design", "Typography", or "Engineering".
                </p>
              </div>
            )
          )}
        </div>

        {/* Shimmer skeleton loader cards matching Dribbble aspects */}
        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 absolute inset-0 bg-white/50 backdrop-blur-[1px]">
            {[...Array(6)].map((_, index) => (
              <div key={index} className="flex flex-col space-y-4 rounded-2xl p-3 animate-pulse">
                {/* Image Placeholder */}
                <div className="aspect-[16/10] w-full rounded-xl bg-slate-100" />
                
                {/* Meta Row Placeholder */}
                <div className="flex items-center gap-3">
                  <div className="h-5 w-16 rounded-full bg-slate-100" />
                  <div className="h-4 w-12 rounded bg-slate-100" />
                </div>

                {/* Title Placeholders */}
                <div className="space-y-2">
                  <div className="h-5 w-5/6 rounded bg-slate-100" />
                  <div className="h-5 w-2/3 rounded bg-slate-100" />
                </div>

                {/* Excerpt Placeholders */}
                <div className="space-y-2">
                  <div className="h-4 w-full rounded bg-slate-100" />
                  <div className="h-4 w-4/5 rounded bg-slate-100" />
                </div>

                {/* Author Footer Placeholder */}
                <div className="flex items-center gap-3 pt-2">
                  <div className="h-8 w-8 rounded-full bg-slate-100" />
                  <div className="flex flex-col space-y-2">
                    <div className="h-3 w-20 rounded bg-slate-100" />
                    <div className="h-2 w-12 rounded bg-slate-100" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
