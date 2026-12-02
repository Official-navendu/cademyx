import React, { Suspense } from 'react';
import { ProgramCatalogExplorer } from '@/components/sections/programs/ProgramCatalogExplorer';
import { LoadingState } from '@/components/ui/LoadingState';
import { constructMetadata } from '@/lib/metadata';
import { buildBreadcrumbJsonLd, jsonLdString } from '@/lib/schema';

export const metadata = constructMetadata({
  title: 'Academic Programs & Professional Pathways | CademyX',
  description:
    'Explore CademyX’s academic portfolio across 15 subject disciplines, 3 doctorate pathways, and 4 technical certifications with personalized advisory guidance.',
  image: '/assets/images/hero/programs-hero.jpg',
  imageAlt: 'CademyX Contemporary Academic Library and University Program Discovery',
  keywords: [
    'CademyX programs',
    'academic disciplines',
    'doctorate pathways',
    'professional certifications',
    'degree guidance',
  ],
  canonical: '/programs',
});

export default function ProgramsPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Programs', path: '/programs' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbJsonLd) }}
      />
      <Suspense fallback={<LoadingState message="Loading academic programs catalogue..." />}>
        <ProgramCatalogExplorer />
      </Suspense>
    </>
  );
}
