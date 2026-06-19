import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  // Artificial network delay of 300ms to preview loading state cleanly
  await new Promise((resolve) => setTimeout(resolve, 300));

  const { searchParams } = new URL(request.url);
  const search = searchParams.get('search');

  try {
    // Replace YOUR_MOCKAPI_PROJECT_ID with your actual project hash from mockapi.io
    const response = await fetch('https://6a34ffbcf957779fdb2ff074.mockapi.io/posts', {
      cache: 'no-store', // Crucial for SSR: tells Next.js to skip caching and fetch fresh data on every request
    });

    if (!response.ok) {
      return NextResponse.json({ error: 'Failed to fetch from MockAPI' }, { status: response.status });
    }

    const mockPosts = await response.json();

    if (!search) {
      return NextResponse.json(mockPosts);
    }

    const query = search.toLowerCase();
    const filteredPosts = mockPosts.filter((post: any) => {
      return (
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        post.category.toLowerCase().includes(query)
      );
    });

    return NextResponse.json(filteredPosts);
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}