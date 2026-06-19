import { Post } from '../types/blog';

export const mockPosts: Post[] = [
  {
    id: 'post-1',
    title: 'Designing with Intention: The Power of Minimalist Interfaces',
    slug: 'designing-with-intention-minimalist-interfaces',
    excerpt: 'How to strip away the noise and focus on what truly matters to your users. A deep dive into the premium Dribbble "Beyond UI" design philosophy.',
    content: `
      <p>In modern product design, it is easy to get caught up in the race for more features, brighter gradients, and flashy animations. However, the most successful interfaces are often the ones that get out of the way. Designing with intention means making conscious decisions about what to leave out, rather than what to add.</p>
      
      <h3>The Principles of Minimalist Design</h3>
      <p>Minimalist design is not just about white space; it is about content prioritization. Here are three core principles:</p>
      <ul>
        <li><strong>Clarity Over Decoration:</strong> Every element on the page must serve a functional purpose. If it does not help the user achieve their goal, it should be removed.</li>
        <li><strong>Generous Margins:</strong> Space gives content room to breathe. High-end interfaces use padding and margin as design tools to direct user focus.</li>
        <li><strong>Intentional Contrast:</strong> Use typography size, weight, and subtle colors to create a hierarchy that makes the interface immediately scannable.</li>
      </ul>
      
      <blockquote>
        "Simplicity is not the lack of clutter, but the presence of clarity."
      </blockquote>
      
      <p>By embracing these concepts, we create layouts that feel luxurious, calm, and incredibly fast to navigate. The "Beyond UI" aesthetic is a testament to this philosophy—where less is truly more.</p>
    `,
    coverImage: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80',
    category: 'Design',
    readingTime: '5 min read',
    publishedAt: 'June 15, 2026',
    author: {
      name: 'Aria Chen',
      role: 'Design Lead',
      avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80',
    },
  },
  {
    id: 'post-2',
    title: 'Mastering Typography Hierarchies in Digital Products',
    slug: 'mastering-typography-hierarchies',
    excerpt: 'Typography constitutes over 90% of web design. Learn how to establish a clean, highly readable typographic scale using the Inter font family.',
    content: `
      <p>Typography is the cornerstone of good design. When done right, it guides users through a narrative flow, making complex reading tasks effortless. In digital products, establishing a clear typographic system is crucial for usability, brand identity, and visual elegance.</p>
      
      <h3>Establishing a Typographic Scale</h3>
      <p>A typographic scale is a harmonious set of font sizes that increase proportionally. To build one, start with your body font (typically 16px or 1rem) and apply a scale factor such as 1.25 (Major Third) or 1.333 (Perfect Fourth) to determine headings.</p>
      
      <h3>Letter Spacing & Line Height</h3>
      <p>As font size increases, letter spacing should generally tighten to prevent characters from appearing disconnected. Conversely, small text requires generous line height (around 1.5 to 1.6) and neutral tracking to remain legible.</p>
      
      <p>Using typography effectively means selecting fonts that are highly legible, aligning them to a vertical grid, and ensuring optimal contrast ratios against backgrounds for robust web accessibility.</p>
    `,
    coverImage: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1200&q=80',
    category: 'Typography',
    readingTime: '6 min read',
    publishedAt: 'June 12, 2026',
    author: {
      name: 'Marcus Aurelius',
      role: 'Typography Expert',
      avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&h=150&q=80',
    },
  },
  {
    id: 'post-3',
    title: 'Next.js Core Web Vitals: Optimizing for the Real World',
    slug: 'nextjs-core-web-vitals-optimization',
    excerpt: 'A comprehensive developer guide to achieving perfect Lighthouse scores and improving dynamic metrics like INP and LCP on Next.js.',
    content: `
      <p>Performance is user experience. When building modern web applications, optimizing for Core Web Vitals (LCP, FID/INP, and CLS) is no longer optional. It affects everything from user retention to search engine rankings.</p>
      
      <h3>Optimizing Largest Contentful Paint (LCP)</h3>
      <p>LCP measures when the main content of a page has likely loaded. To optimize LCP in Next.js, prioritize rendering the hero section above the fold by utilizing the <code>next/image</code> component with the <code>priority</code> attribute enabled.</p>
      
      <h3>Preventing Cumulative Layout Shift (CLS)</h3>
      <p>Layout shifts occur when elements move dynamically. Prevent CLS by reserving static dimensions for dynamic elements, using font fallback adjustments, and avoiding late-loading client-side state adjustments that push content down.</p>
    `,
    coverImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
    category: 'Engineering',
    readingTime: '8 min read',
    publishedAt: 'June 08, 2026',
    author: {
      name: 'Elena Rostova',
      role: 'Core Engineer',
      avatarUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&h=150&q=80',
    },
  },
  {
    id: 'post-4',
    title: 'The Art of Generous Structural Whitespace',
    slug: 'art-of-whitespace',
    excerpt: 'Whitespace is not empty space; it is the glue that holds a design layout together. Here is how to use grid padding for premium breathing room.',
    content: `
      <p>Whitespace, or negative space, is one of the most powerful elements in visual design. It defines the relationships between elements and helps users parse information. Without generous spacing, even the best typography and color schemes can feel cramped and cheap.</p>
      
      <h3>Micro vs. Macro Whitespace</h3>
      <p>Macro whitespace is the space between large layout components (like sections or columns). Micro whitespace is the space between smaller elements (such as letters, words, and lines of text). Both must be balanced carefully to produce a layout that feels intentional and high-end.</p>
    `,
    coverImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    category: 'Design',
    readingTime: '4 min read',
    publishedAt: 'June 03, 2026',
    author: {
      name: 'Aria Chen',
      role: 'Design Lead',
      avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80',
    },
  },
  {
    id: 'post-5',
    title: 'Building Accessible Custom Components in React',
    slug: 'building-accessible-custom-components-react',
    excerpt: 'From focus management to WAI-ARIA attributes, learn how to build interactive components that are accessible and fully inclusive.',
    content: `
      <p>Web accessibility is a fundamental requirement of modern software development. However, building custom UI components (like dropdowns, modals, and tabs) that are accessible to keyboard users and screen readers requires deliberate planning and execution.</p>
      
      <h3>Focus Management</h3>
      <p>Focus should always move in a logical order, and modal interfaces must trap keyboard focus so users do not accidentally navigate to background content. Use React refs to programmatically return focus to the trigger element when the modal is closed.</p>
    `,
    coverImage: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1200&q=80',
    category: 'Accessibility',
    readingTime: '7 min read',
    publishedAt: 'May 28, 2026',
    author: {
      name: 'Elena Rostova',
      role: 'Core Engineer',
      avatarUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&h=150&q=80',
    },
  },
  {
    id: 'post-6',
    title: 'Tailwind CSS Best Practices for Scalable Design Systems',
    slug: 'tailwind-css-best-practices',
    excerpt: 'How to configure, modularize, and maintain utility-first styling in enterprise-grade codebases without losing maintainability.',
    content: `
      <p>Tailwind CSS is an incredible tool for rapid UI development, but as a project grows, utility classes can lead to class duplication and design inconsistencies if there is no proper architecture in place.</p>
      
      <h3>Create a Single Source of Truth</h3>
      <p>Avoid defining ad-hoc utility classes. Instead, configure colors, font sizes, and spacing inside your <code>tailwind.config.js</code> file. This maintains consistency and allows theme-wide changes instantly.</p>
    `,
    coverImage: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=1200&q=80',
    category: 'Engineering',
    readingTime: '5 min read',
    publishedAt: 'May 20, 2026',
    author: {
      name: 'Marcus Aurelius',
      role: 'Typography Expert',
      avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&h=150&q=80',
    },
  },
];
