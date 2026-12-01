import React, { Suspense } from 'react';
import { notFound, redirect } from 'next/navigation';
import type { Metadata } from 'next';
import { programs, getProgramBySlug } from '@/data/programs';
import { CATEGORY_SLUGS } from '@/data/categories';
import { ProgramDetails } from '@/components/sections/programs/ProgramDetails';
import { HonoraryDoctorateDetails } from '@/components/sections/programs/HonoraryDoctorateDetails';
import { PhdAdmissionDetails } from '@/components/sections/programs/PhdAdmissionDetails';
import { DbaProgramDetails } from '@/components/sections/programs/DbaProgramDetails';
import { constructMetadata } from '@/lib/metadata';
import { BRAND } from '@/lib/constants';

interface ProgramDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return programs.map((program) => ({
    slug: program.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProgramDetailPageProps): Promise<Metadata> {
  const { slug } = await params;

  if (CATEGORY_SLUGS.includes(slug)) {
    redirect(`/program-categories/${slug}`);
  }

  const program = getProgramBySlug(slug);

  if (!program) {
    notFound();
  }

  if (slug === 'honorary-doctorate') {
    return constructMetadata({
      title: 'Honorary Doctorate Recognition — CademyX',
      description:
        'A distinguished recognition of achievement, leadership and lasting impact. CademyX provides structured professional profile assessment, nomination documentation and institutional coordination support.',
      canonical: '/programs/honorary-doctorate',
      type: 'article',
    });
  }

  if (slug === 'phd-admission-program') {
    return constructMetadata({
      title: 'PhD Admission & Research Advisory — CademyX',
      description:
        'Explore doctoral opportunities aligned with your academic background, research interests and professional aspirations. Cademyx provides structured guidance through university selection, research proposal preparation, application documentation and admission coordination.',
      canonical: '/programs/phd-admission-program',
      type: 'article',
    });
  }

  if (slug === 'dba-program') {
    return constructMetadata({
      title: 'Doctor of Business Administration (DBA) — CademyX',
      description:
        'A doctoral pathway for experienced professionals seeking to advance their expertise through strategic leadership, applied business research and evidence-based decision-making.',
      canonical: '/programs/dba-program',
      type: 'article',
    });
  }

  const cleanDescription =
    program.description.length > 155
      ? `${program.description.slice(0, 152)}...`
      : program.description;

  return constructMetadata({
    title: `${program.title} (${program.category}) — Curriculum, Eligibility & Advisory`,
    description: cleanDescription,
    canonical: `/programs/${program.slug}`,
    type: 'article',
  });
}

function ProgramDetailLoadingSkeleton() {
  return (
    <div className="min-h-[200vh] bg-white" aria-hidden="true">
      {/* Hero Shell Skeleton */}
      <section className="relative pt-32 pb-16 lg:pt-36 lg:pb-20 bg-gradient-to-b from-[#101F70] via-[#101F70] to-[#0A1445] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center animate-pulse">
            <div className="lg:col-span-7 space-y-4">
              <div className="h-6 w-36 bg-white/20 rounded-full" />
              <div className="h-10 w-3/4 bg-white/20 rounded-xl" />
              <div className="h-5 w-1/2 bg-white/10 rounded" />
              <div className="h-16 w-full bg-white/10 rounded-xl" />
              <div className="flex gap-3 pt-4">
                <div className="h-11 w-44 bg-white/20 rounded-xl" />
                <div className="h-11 w-44 bg-white/10 rounded-xl" />
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="aspect-[4/3] rounded-2xl bg-white/10" />
            </div>
          </div>
        </div>
      </section>

      {/* Body Shell Skeleton */}
      <div className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 animate-pulse">
            <div className="lg:col-span-4 space-y-6">
              <div className="h-80 bg-slate-100 rounded-3xl border border-[#DCE3FF]" />
              <div className="h-60 bg-slate-100 rounded-3xl border border-[#DCE3FF]" />
            </div>
            <div className="lg:col-span-8 space-y-6">
              <div className="h-44 bg-slate-100 rounded-2xl border border-[#DCE3FF]" />
              <div className="h-64 bg-slate-100 rounded-2xl border border-[#DCE3FF]" />
              <div className="h-96 bg-slate-100 rounded-2xl border border-[#DCE3FF]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

async function ProgramDetailContent({
  params,
}: ProgramDetailPageProps) {
  const { slug } = await params;

  if (CATEGORY_SLUGS.includes(slug)) {
    redirect(`/program-categories/${slug}`);
  }

  const program = getProgramBySlug(slug);

  if (!program) {
    notFound();
  }

  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://cademyx.com').replace(/\/+$/, '');

  // Program-specific JSON-LD structured data
  const programJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOccupationalProgram',
    name: program.title,
    description: program.description,
    educationalProgramMode: program.format || 'Full-Time Degree Track',
    timeToComplete: program.duration || undefined,
    occupationalCategory: program.discipline || undefined,
    programPrerequisites: program.eligibility || undefined,
    url: `${siteUrl}/programs/${program.slug}`,
    provider: {
      '@type': 'EducationalOrganization',
      name: BRAND.name,
      url: siteUrl,
    },
  };

  if (slug === 'honorary-doctorate') {
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(programJsonLd) }}
        />
        <HonoraryDoctorateDetails program={program} />
      </>
    );
  }

  if (slug === 'phd-admission-program') {
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(programJsonLd) }}
        />
        <PhdAdmissionDetails program={program} />
      </>
    );
  }

  if (slug === 'dba-program') {
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(programJsonLd) }}
        />
        <DbaProgramDetails program={program} />
      </>
    );
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(programJsonLd) }}
      />
      <ProgramDetails program={program} />
    </>
  );
}

export default function ProgramDetailPage({
  params,
}: ProgramDetailPageProps) {
  return (
    <Suspense fallback={<ProgramDetailLoadingSkeleton />}>
      <ProgramDetailContent params={params} />
    </Suspense>
  );
}
