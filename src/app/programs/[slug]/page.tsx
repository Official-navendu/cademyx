import React, { Suspense } from 'react';
import { notFound, redirect } from 'next/navigation';
import type { Metadata } from 'next';
import { programs, getProgramBySlug } from '@/data/programs';
import { CATEGORY_SLUGS } from '@/data/categories';
import { ProgramDetails } from '@/components/sections/programs/ProgramDetails';
import { HonoraryDoctorateDetails } from '@/components/sections/programs/HonoraryDoctorateDetails';
import { PhdAdmissionDetails } from '@/components/sections/programs/PhdAdmissionDetails';
import { DbaProgramDetails } from '@/components/sections/programs/DbaProgramDetails';
import { constructMetadata, getProgramSeo } from '@/lib/metadata';
import {
  buildBreadcrumbJsonLd,
  buildProgramServiceJsonLd,
  jsonLdString,
} from '@/lib/schema';
import type { Program } from '@/types/program';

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
      title: 'Honorary Doctorate Recognition | CademyX',
      description:
        'A distinguished recognition of achievement, leadership and lasting impact. CademyX provides profile assessment, documentation and coordination support.',
      image: program.image,
      imageAlt: program.title,
      keywords: ['Honorary Doctorate', 'Doctoris Honoris Causa', 'academic recognition', 'CademyX'],
      canonical: '/programs/honorary-doctorate',
    });
  }

  if (slug === 'phd-admission-program') {
    return constructMetadata({
      title: 'PhD Admission & Research Advisory | CademyX',
      description:
        'Explore doctoral opportunities aligned with your research interests. CademyX provides university selection, proposal preparation and admission support.',
      image: program.image,
      imageAlt: program.title,
      keywords: ['PhD admission program', 'PhD research advisory', 'doctoral guidance', 'CademyX'],
      canonical: '/programs/phd-admission-program',
    });
  }

  if (slug === 'dba-program') {
    return constructMetadata({
      title: 'Doctor of Business Administration (DBA) | CademyX',
      description:
        'A doctoral pathway for experienced professionals seeking to advance expertise through strategic leadership, applied research and business decisions.',
      image: program.image,
      imageAlt: program.title,
      keywords: ['DBA program', 'Doctor of Business Administration', 'executive doctorate', 'CademyX'],
      canonical: '/programs/dba-program',
    });
  }

  const { title, description } = getProgramSeo(program);

  return constructMetadata({
    title,
    description,
    image: program.image,
    imageAlt: `${program.title} — ${program.category} program guidance by CademyX`,
    keywords: [
      program.title,
      `${program.title} admission`,
      `${program.title} eligibility`,
      program.discipline || program.category,
      'CademyX',
    ],
    canonical: `/programs/${program.slug}`,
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

/** Mirrors the visible breadcrumb trail rendered in the program hero. */
function getProgramBreadcrumbs(program: Program) {
  const trail = [
    { name: 'Home', path: '/' },
    { name: 'Programs', path: '/programs' },
  ];
  if (
    program.categorySlug &&
    program.category !== 'Doctorate' &&
    program.category !== 'Certifications'
  ) {
    trail.push({ name: program.category, path: `/program-categories/${program.categorySlug}` });
  }
  trail.push({ name: program.title, path: `/programs/${program.slug}` });
  return trail;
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

  const serviceJsonLd = buildProgramServiceJsonLd(program);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(getProgramBreadcrumbs(program));
  const structuredData = (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbJsonLd) }}
      />
    </>
  );

  if (slug === 'honorary-doctorate') {
    return (
      <>
        {structuredData}
        <HonoraryDoctorateDetails program={program} />
      </>
    );
  }

  if (slug === 'phd-admission-program') {
    return (
      <>
        {structuredData}
        <PhdAdmissionDetails program={program} />
      </>
    );
  }

  if (slug === 'dba-program') {
    return (
      <>
        {structuredData}
        <DbaProgramDetails program={program} />
      </>
    );
  }

  return (
    <>
      {structuredData}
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
