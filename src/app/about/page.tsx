import React from 'react';

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-20 space-y-8">
      <h1 className="text-4xl font-extrabold tracking-tightest text-primary">About Beyond UI</h1>
      <p className="text-lg text-secondary leading-relaxed font-normal">
        Beyond UI is a design and development journal dedicated to the pursuit of pixel-perfect interfaces, structured whitespace, and robust web accessibility.
      </p>
      <p className="text-base text-secondary leading-relaxed font-normal">
        We believe that writing code is as much about aesthetics as it is about performance. Our team of elite frontend engineers and designers publishes weekly guides, technical walk-throughs, and essays detailing modern user interface engineering.
      </p>
      <div className="border-t border-slate-100 pt-8 mt-8">
        <h2 className="text-xl font-bold text-primary mb-4">Editorial Guidelines</h2>
        <ul className="list-disc pl-5 space-y-2 text-secondary font-normal">
          <li>Never use standard colors when custom HSL gradients are possible.</li>
          <li>Ensure contrast ratios satisfy WCAG 2.1 AA standards at minimum.</li>
          <li>Every interactive element must have clear focus states.</li>
        </ul>
      </div>
    </div>
  );
}
