import React from 'react';
import BlogGrid from '../components/BlogGrid';
import { Post } from '../types/blog';
import { mockPosts } from '../data/mockPosts';

// Force dynamic rendering to prevent Next.js static build pre-render errors when fetching dynamic content
export const dynamic = 'force-dynamic';

function mapPost(raw: any): Post {
  return {
    id: raw.id,
    title: raw.title,
    slug: raw.slug,
    excerpt: raw.excerpt,
    content: raw.content,
    coverImage: raw.coverImage,
    category: raw.category,
    readingTime: raw.readingTime,
    publishedAt: raw.publishedAt,
    author: {
      name: raw.authorName || raw.author?.name || '',
      role: raw.authorRole || raw.author?.role || '',
      avatarUrl: raw.authorAvatar || raw.author?.avatarUrl || '',
    },
  };
}

async function getPosts(search?: string): Promise<Post[]> {
  try {
    const res = await fetch('https://6a34ffbcf957779fdb2ff074.mockapi.io/posts', {
      cache: 'no-store',
    });
    if (!res.ok) {
      console.warn('MockAPI fetch failed. Falling back to local mock data.');
      return filterPosts(mockPosts, search);
    }
    const rawData = await res.json();
    const mapped = Array.isArray(rawData) ? rawData.map(mapPost) : mockPosts;
    return filterPosts(mapped, search);
  } catch (error) {
    console.error('Failed to fetch posts serverside from MockAPI:', error);
    return filterPosts(mockPosts, search);
  }
}

function filterPosts(posts: Post[], search?: string): Post[] {
  if (!search) return posts;
  const query = search.toLowerCase();
  return posts.filter((post) => 
    post.title.toLowerCase().includes(query) ||
    post.excerpt.toLowerCase().includes(query) ||
    post.category.toLowerCase().includes(query)
  );
}

export default async function Home(props: {
  searchParams: Promise<{ search?: string }>;
}) {
  const searchParams = await props.searchParams;
  const search = searchParams.search || '';
  const initialPosts = await getPosts(search);

  return (
    <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
      {/* Dribbble Aesthetic Typography Intro */}
      <div className="mx-auto max-w-3xl text-center mb-16 md:mb-20">
        <span className="text-xs font-bold uppercase tracking-widest text-accent">
          THE DESIGN & ENGINEERING JOURNAL
        </span>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tightest text-primary sm:text-5xl md:text-6xl leading-[1.08]">
          Beyond UI Insights. Spacing, typography, and clean layouts.
        </h1>
        <p className="mt-6 text-base md:text-lg leading-relaxed text-secondary font-normal max-w-2xl mx-auto">
          A publication exploring interface structures, visual logic, layouts, and accessibility patterns for elite engineering teams.
        </p>
      </div>

      {/* Main Client Grid and Filter Component */}
      <BlogGrid initialPosts={initialPosts} defaultSearch={search} />
    </div>
  );
}
