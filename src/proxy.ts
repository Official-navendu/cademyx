import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { programs } from '@/data/programs';
import { blogPosts } from '@/data/blog';
import { CATEGORY_SLUGS } from '@/data/categories';

/**
 * Returns a real HTTP 404 for unknown dynamic slugs.
 *
 * With Cache Components the page shell streams with a 200 before `notFound()`
 * runs, which search engines report as a "soft 404". Checking the slug here,
 * before rendering starts, lets the not-found page be served with a 404 status.
 * Legacy category redirects in next.config.ts run before Proxy, so they are
 * unaffected.
 */
const KNOWN_SLUGS: Record<string, Set<string>> = {
  programs: new Set(programs.map((p) => p.slug)),
  blog: new Set(blogPosts.map((p) => p.slug)),
  'program-categories': new Set(CATEGORY_SLUGS),
};

export function proxy(request: NextRequest) {
  const [, section, slug, ...rest] = request.nextUrl.pathname.split('/');
  const known = KNOWN_SLUGS[section];

  if (!known || !slug) return NextResponse.next();

  if (rest.length > 0 || !known.has(decodeURIComponent(slug))) {
    // Rewriting to an unmatched path renders the app's not-found page with a 404.
    const url = request.nextUrl.clone();
    url.pathname = '/_cademyx-not-found';
    return NextResponse.rewrite(url, { status: 404 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/programs/:path+', '/blog/:path+', '/program-categories/:path+'],
};
