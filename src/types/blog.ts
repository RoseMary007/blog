export interface Author {
  name: string;
  role: string;
  avatarUrl: string;
}

export interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  category: string;
  readingTime: string;
  publishedAt: string;
  author: Author;
}
