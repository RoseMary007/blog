'use client';

import React from 'react';
import { Search } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="relative mx-auto w-full max-w-2xl">
      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
        <Search className="h-4 w-4 text-secondary" />
      </div>
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search articles, design guides, and technical walkthroughs..."
        className="w-full rounded-full border border-slate-200 bg-white py-3 pl-10 pr-5 text-sm font-medium tracking-snug text-primary placeholder-secondary outline-none transition-all duration-200 focus:border-accent focus:ring-1 focus:ring-accent"
        aria-label="Search articles"
      />
    </div>
  );
}
