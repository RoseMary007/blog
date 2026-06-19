import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Link from 'next/link';
import { Sparkles, Menu } from 'lucide-react';
import Providers from '../components/Providers';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Beyond UI — Minimalist Design & Engineering Blog',
  description: 'A premium, ultra-clean design and engineering journal focusing on pixel-perfect user interfaces, accessibility, and modern frontend technology.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full scroll-smooth antialiased">
      <body className={`${inter.className} h-full bg-white font-sans text-primary selection:bg-accent/10 selection:text-accent`}>
        <Providers>
          <div className="flex min-h-screen flex-col">
            {/* Header & Sticky Navigation */}
            <header className="sticky top-0 z-50 w-full border-b border-surface bg-white/80 backdrop-blur-md">
              <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
                <div className="flex h-16 items-center justify-between">
                  {/* Logo on the Left */}
                  <div className="flex items-center">
                    <Link 
                      href="/" 
                      className="group flex items-center gap-2.5 font-bold tracking-tight text-primary transition-opacity hover:opacity-90"
                      aria-label="Beyond UI Home"
                    >
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white transition-transform group-hover:scale-[1.02]">
                        <Sparkles className="h-4 w-4" />
                      </span>
                      <span className="text-lg font-bold tracking-tight">
                        Beyond<span className="font-medium text-accent">UI</span>
                      </span>
                    </Link>
                  </div>

                  {/* Subtle Links in the Center */}
                  <nav className="hidden md:flex items-center gap-8" aria-label="Main Navigation">
                    <Link 
                      href="/articles" 
                      className="text-sm font-medium tracking-snug text-secondary transition-colors hover:text-primary"
                    >
                      Articles
                    </Link>
                    <Link 
                      href="/categories" 
                      className="text-sm font-medium tracking-snug text-secondary transition-colors hover:text-primary"
                    >
                      Categories
                    </Link>
                    <Link 
                      href="/about" 
                      className="text-sm font-medium tracking-snug text-secondary transition-colors hover:text-primary"
                    >
                      About
                    </Link>
                    <Link 
                      href="/newsletter" 
                      className="text-sm font-medium tracking-snug text-secondary transition-colors hover:text-primary"
                    >
                      Newsletter
                    </Link>
                  </nav>

                  {/* Action Button on the Right */}
                  <div className="flex items-center gap-4">
                    <Link
                      href="/subscribe"
                      className="inline-flex h-9 items-center justify-center rounded-full bg-accent px-4 text-xs font-semibold tracking-snug text-white transition-colors hover:bg-accent/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      Subscribe
                    </Link>
                    {/* Mobile menu trigger */}
                    <button 
                      type="button" 
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-surface text-secondary hover:text-primary md:hidden"
                      aria-label="Toggle Menu"
                    >
                      <Menu className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </header>

            {/* Main Layout Area */}
            <main className="flex-1">
              {children}
            </main>
          </div>
        </Providers>
      </body>
    </html>
  );
}
