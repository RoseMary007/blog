import React from 'react';
import Link from 'next/link';
import { Post } from '../types/blog';

interface BlogCardProps {
  post: Post;
}

export default function BlogCard({ post }: BlogCardProps) {
  return (
    <article className="group flex flex-col space-y-4 rounded-2xl bg-white p-3 border border-transparent transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:border-slate-100">
      {/* Aspect ratio on image container */}
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-slate-100">
        <img
          src={post.coverImage}
          alt={post.title}
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
      </div>

      {/* Meta row */}
      <div className="flex items-center gap-3 text-xs">
        <span className="inline-flex items-center rounded-full bg-slate-50 px-2.5 py-0.5 font-semibold text-primary">
          {post.category}
        </span>
        <span className="text-secondary font-medium">{post.readingTime}</span>
      </div>

      {/* Title */}
      <h3 className="text-xl font-bold tracking-tight text-primary line-clamp-2 transition-colors duration-200 group-hover:text-accent">
        <Link href={`/posts/${post.slug}`} className="focus:outline-none">
          {post.title}
        </Link>
      </h3>

      {/* Excerpt */}
      <p className="text-sm leading-relaxed text-secondary line-clamp-2 font-normal">
        {post.excerpt}
      </p>

      {/* Author footer */}
      <div className="flex items-center gap-3 pt-2">
        <img
          src={post.author.avatarUrl}
          alt={post.author.name}
          className="h-8 w-8 rounded-full object-cover border border-slate-100"
          loading="lazy"
        />
        <div className="flex flex-col">
          <span className="text-xs font-semibold text-primary leading-none">
            {post.author.name}
          </span>
          <span className="text-[10px] text-secondary font-medium mt-1">
            {post.publishedAt}
          </span>
        </div>
      </div>
    </article>
  );
}
