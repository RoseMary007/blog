import React from 'react';
import { Sparkles } from 'lucide-react';

export default function NewsletterPage() {
  return (
    <div className="mx-auto max-w-md px-6 py-24 text-center space-y-6">
      <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-accent/10 text-accent mx-auto">
        <Sparkles className="h-6 w-6" />
      </div>
      <h1 className="text-3xl font-extrabold tracking-tightest text-primary">Subscribe to Beyond UI</h1>
      <p className="text-sm text-secondary leading-relaxed font-normal">
        Get weekly design breakdowns, accessible custom component source code, and optimization guides delivered straight to your inbox.
      </p>
      {/* Handled form wrapper mock */}
      <form className="space-y-3">
        <input
          type="email"
          placeholder="Enter your email address"
          required
          className="w-full rounded-full border border-slate-200 bg-white py-3 px-5 text-sm font-medium text-primary placeholder-secondary outline-none transition-all duration-200 focus:border-accent focus:ring-1 focus:ring-accent"
        />
        <button
          type="submit"
          className="w-full rounded-full bg-primary py-3 text-sm font-bold text-white transition-opacity hover:opacity-90"
        >
          Join 8,000+ Readers
        </button>
      </form>
      <p className="text-[10px] text-secondary font-normal">
        Zero spam. Unsubscribe at any time.
      </p>
    </div>
  );
}
