import React from 'react';
import { AboutHero } from '@/components/sections/about/AboutHero';
import { BrandStory } from '@/components/sections/about/BrandStory';
import { MissionVision } from '@/components/sections/about/MissionVision';
import { CoreValues } from '@/components/sections/about/CoreValues';
import { EducationalApproach } from '@/components/sections/about/EducationalApproach';
import { WhoWeServe } from '@/components/sections/about/WhoWeServe';
import { constructMetadata } from '@/lib/metadata';
import { buildBreadcrumbJsonLd, jsonLdString } from '@/lib/schema';

export const metadata = constructMetadata({
  title: 'About CademyX — Academic Mission & Advisory Values',
  description:
    'Learn about CademyX’s educational philosophy, commitment to scholarly integrity, and personalized academic advisory methodology for students and professionals.',
  image: '/assets/images/hero/about-hero.jpg',
  imageAlt: 'CademyX Academic Steering Group and University Seminar Mentorship',
  keywords: [
    'about CademyX',
    'academic advisory mission',
    'scholarly integrity',
    'educational mentorship',
  ],
  canonical: '/about',
});

export default function AboutPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbJsonLd) }}
      />
      <AboutHero />
      <BrandStory />
      <MissionVision />
      <CoreValues />
      <EducationalApproach />
      <WhoWeServe />
    </>
  );
}
