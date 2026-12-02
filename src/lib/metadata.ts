import type { Metadata } from 'next';
import { BRAND } from './constants';
import type { Program } from '@/types/program';
import type { CategoryDetailData } from '@/data/categories';

/** Canonical production origin (no trailing slash). */
export function getSiteUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL || 'https://cademyx.com').replace(/\/+$/, '');
}

/** Resolves a root-relative path to an absolute production URL. */
export function absoluteUrl(path: string): string {
  if (path.startsWith('http')) return path;
  return `${getSiteUrl()}${path.startsWith('/') ? '' : '/'}${path}`;
}

/**
 * Cleanly truncates text at a word boundary to stay within SEO snippet limits.
 */
export function truncateSeoText(text: string, maxLength = 158): string {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (normalized.length <= maxLength) return normalized;
  const slice = normalized.slice(0, maxLength - 1);
  const lastSpace = slice.lastIndexOf(' ');
  const trimmed = lastSpace > Math.floor(maxLength * 0.6) ? slice.slice(0, lastSpace) : slice;
  return `${trimmed.replace(/[.,;:!?-]+$/, '')}…`;
}

/** Returns the first candidate that fits within `max` characters. */
export function firstThatFits(candidates: string[], max: number): string {
  const fit = candidates.find((c) => c.length <= max);
  return fit ?? truncateSeoText(candidates[candidates.length - 1], max);
}

/** Ensures a sentence fragment ends with terminal punctuation. */
function asSentence(text: string): string {
  const t = text.replace(/\s+/g, ' ').trim();
  return /[.!?]$/.test(t) ? t : `${t}.`;
}

/**
 * Builds a meta description from a lead sentence plus the longest supporting
 * suffix that keeps the result within the snippet limit (default 160).
 */
export function composeDescription(lead: string, suffixes: string[], max = 160): string {
  const base = asSentence(lead);
  for (const suffix of suffixes) {
    const candidate = `${base} ${suffix}`;
    if (candidate.length <= max) return candidate;
  }
  return base.length <= max ? base : truncateSeoText(base, max);
}

/** Unique, intent-led SEO title + description for a program detail page. */
export function getProgramSeo(program: Program): { title: string; description: string } {
  const isCertification = program.category === 'Certifications';
  // Drop qualifiers such as "(subject to eligibility)" that read poorly in a title.
  const t =
    program.title.replace(/\s*\((?:subject to|where eligible)[^)]*\)/i, '').trim() || program.title;

  const title = isCertification
    ? firstThatFits(
        [
          `${t} Certification Guidance | CademyX`,
          `${t} Guidance | CademyX`,
          `${t} | CademyX`,
        ],
        60
      )
    : firstThatFits(
        [
          `${t} Admission Guidance & Eligibility | CademyX`,
          `${t} Admission Guidance | CademyX`,
          `${t} | CademyX`,
        ],
        60
      );

  const description = composeDescription(
    program.shortDescription,
    isCertification
      ? [
          `Explore the ${t} curriculum, format and eligibility with guidance from CademyX.`,
          `Get ${t} guidance from CademyX.`,
          'Guidance by CademyX.',
        ]
      : [
          `Get ${t} eligibility, university selection and admission guidance from CademyX.`,
          `Get ${t} eligibility and admission guidance from CademyX.`,
          `Get ${t} admission guidance from CademyX.`,
          'Admission guidance by CademyX.',
        ]
  );

  return { title, description };
}

/** Unique SEO title + description for a program category (discipline) page. */
export function getCategorySeo(data: CategoryDetailData): { title: string; description: string } {
  const n = data.name;
  const title = firstThatFits(
    [
      `${n} Degree Programs & Admission Guidance | CademyX`,
      `${n} Programs & Admission Guidance | CademyX`,
      `${n} Degree Programs | CademyX`,
      `${n} Programs | CademyX`,
    ],
    60
  );
  const focus = data.description.replace(/\.$/, '');
  const focusLower = `${focus.charAt(0).toLowerCase()}${focus.slice(1)}`;
  const description = firstThatFits(
    [
      `Explore ${n} programs with CademyX, covering ${focusLower}. Get eligibility and admission guidance.`,
      `Explore ${n} programs with CademyX, covering ${focusLower}. Get admission guidance.`,
      `Explore ${n} programs with CademyX, covering ${focusLower}.`,
      `${n} programs with CademyX: ${focusLower}.`,
      `${n} programs: ${focusLower}.`,
    ],
    160
  );
  return { title, description };
}

export function constructMetadata({
  title,
  description = BRAND.description,
  image,
  imageAlt,
  keywords,
  noIndex = false,
  canonical,
  type = 'website',
  publishedTime,
}: {
  title?: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  keywords?: string[];
  noIndex?: boolean;
  canonical?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
} = {}): Metadata {
  const siteUrl = getSiteUrl();
  const fullTitle = title
    ? title.includes(BRAND.name)
      ? title
      : `${title} | ${BRAND.name}`
    : `${BRAND.name} — ${BRAND.tagline}`;

  const canonicalUrl = canonical ? absoluteUrl(canonical) : undefined;

  const ogImageUrl = absoluteUrl(image || BRAND.assets.ogImage);
  const ogImageAlt = imageAlt || `${BRAND.name} — Academic Guidance & Advisory Platform`;

  return {
    title: title ? { absolute: fullTitle } : undefined,
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    metadataBase: new URL(siteUrl),
    ...(canonicalUrl ? { alternates: { canonical: canonicalUrl } } : {}),
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl || siteUrl,
      siteName: BRAND.name,
      locale: 'en_IN',
      ...(type === 'article'
        ? { type: 'article', ...(publishedTime ? { publishedTime } : {}) }
        : { type: 'website' }),
      images: [
        {
          url: ogImageUrl,
          ...(image ? {} : { width: 1672, height: 941 }),
          alt: ogImageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [
        {
          url: ogImageUrl,
          alt: ogImageAlt,
        },
      ],
    },
    robots: {
      index: !noIndex,
      follow: !noIndex,
      googleBot: {
        index: !noIndex,
        follow: !noIndex,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}
