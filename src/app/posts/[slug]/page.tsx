import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { Post } from '../../../types/blog';
import { mockPosts } from '../../../data/mockPosts';

// Force dynamic rendering to prevent Next.js static build pre-render errors
export const dynamic = 'force-dynamic';

interface PageProps {
  params: Promise<{ slug: string }>;
}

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

// Fetch single post by slug with MockAPI dynamic request & local fallback
async function getPostBySlug(slug: string): Promise<Post | undefined> {
  try {
    const res = await fetch('https://6a34ffbcf957779fdb2ff074.mockapi.io/posts', {
      cache: 'no-store',
    });
    if (res.ok) {
      const rawPosts = await res.json();
      const posts: Post[] = Array.isArray(rawPosts) ? rawPosts.map(mapPost) : [];
      const post = posts.find((p) => p.slug === slug);
      if (post) return post;
    }
  } catch (error) {
    console.error('Failed to fetch post by slug from MockAPI:', error);
  }
  // Return post from static mock fallback if MockAPI fails or doesn't have it
  return mockPosts.find((p) => p.slug === slug);
}

// Dynamic SEO optimization for Next.js
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return {
      title: 'Article Not Found — Beyond UI',
      description: 'The requested article could not be found.',
    };
  }

  return {
    title: `${post.title} — Beyond UI`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [
        {
          url: post.coverImage,
          alt: post.title,
        },
      ],
      type: 'article',
      publishedTime: post.publishedAt,
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-3xl px-6 py-12 md:py-20">
      {/* Top back navigation button */}
      <div className="mb-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-secondary hover:text-primary transition-colors"
        >
          <ArrowLeft className="h-3 w-3" />
          Back to articles
        </Link>
      </div>

      {/* Majestic Header Section */}
      <header className="space-y-6">
        <span className="inline-flex items-center rounded-full bg-slate-50 px-3 py-1 text-xs font-bold text-accent uppercase tracking-wider">
          {post.category}
        </span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-primary tracking-tightest leading-tight">
          {post.title}
        </h1>

        {/* Author metadata row */}
        <div className="flex items-center gap-4 border-y border-slate-100 py-5">
          <img
            src={post.author.avatarUrl}
            alt={post.author.name}
            className="h-10 w-10 rounded-full object-cover border border-slate-100"
          />
          <div>
            <div className="text-sm font-bold text-primary leading-tight">
              {post.author.name}
            </div>
            <div className="text-xs text-secondary font-medium mt-1">
              {post.author.role} • {post.publishedAt}
            </div>
          </div>
          <div className="ml-auto text-xs font-medium text-secondary">
            {post.readingTime}
          </div>
        </div>

        {/* High-end rounded cover image */}
        <div className="aspect-[16/9] w-full overflow-hidden rounded-2xl bg-slate-50 border border-slate-100">
          <img
            src={post.coverImage}
            alt={post.title}
            className="h-full w-full object-cover object-center"
          />
        </div>
      </header>

      {/* Main typography content container */}
      <div className="mt-12 md:mt-16">
        <div 
          className="space-y-6 text-base md:text-lg text-secondary leading-relaxed font-normal 
                     prose prose-slate max-w-none 
                     [&>p]:leading-relaxed [&>p]:mb-6
                     [&>h3]:text-xl [&>h3]:font-bold [&>h3]:text-primary [&>h3]:mt-10 [&>h3]:mb-4
                     [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:space-y-2 [&>ul]:mb-6
                     [&>blockquote]:border-l-4 [&>blockquote]:border-accent [&>blockquote]:pl-6 [&>blockquote]:italic [&>blockquote]:my-8 [&>blockquote]:text-primary"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </div>
    </article>
  );
}
