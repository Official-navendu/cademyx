'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Users,
  Compass,
  Briefcase,
  Award,
  HelpCircle,
  Calendar,
  FileCheck2,
} from 'lucide-react';
import { Program } from '@/types/program';
import { FAQItem } from '@/types/common';
import { Container } from '@/components/ui/Container';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Button } from '@/components/ui/Button';
import { Accordion } from '@/components/ui/Accordion';
import { EnquiryModal } from '@/components/common/EnquiryModal';
import { staggerContainer, fadeUp, scaleReveal, pulseGlow } from '@/lib/motion';
import {
  isFormSubmittedInSession,
  isProgramPopupDismissed,
  dismissProgramPopup,
  isAnyModalActive,
} from '@/lib/enquirySession';

export interface HonoraryDoctorateDetailsProps {
  program: Program;
}

const honoraryFaqs: FAQItem[] = [
  {
    id: 'hd-faq-1',
    question: 'What is an Honorary Doctorate?',
    answer:
      'An Honorary Doctorate is a distinguished academic recognition conferred by a university or authorised awarding institution to acknowledge exceptional accomplishments, professional excellence, leadership and meaningful contribution to society. Unlike an earned doctorate, honorary recognition rests on distinguished achievement, not on coursework or a thesis.',
  },
  {
    id: 'hd-faq-2',
    question: 'Who is eligible for an Honorary Doctorate in India?',
    answer:
      'Eligibility is determined under the published criteria of the respective awarding university or authorised institution. Consideration is typically extended to distinguished professionals, business leaders, senior executives, academicians, innovators, philanthropists, public service leaders and cultural personalities with demonstrable and verifiable contributions.',
  },
  {
    id: 'hd-faq-3',
    question: 'Can I receive an Honorary Doctorate without having a PhD?',
    answer:
      'Yes. An Honorary Doctorate is distinct from an earned PhD. Because honorary recognition rests on distinguished achievement and societal impact rather than academic coursework or thesis defense, candidates are evaluated on their demonstrated career milestones and contributions.',
  },
  {
    id: 'hd-faq-4',
    question: 'Is an Honorary Doctorate equivalent to a PhD?',
    answer:
      'No. It is a recognition distinction, not an earned doctoral qualification. Cademyx strictly maintains that an honorary distinction must always be represented accurately and never as an earned PhD or equivalent academic qualification.',
  },
  {
    id: 'hd-faq-5',
    question: 'What is the nomination process?',
    answer:
      'The journey from achievement to distinction follows a structured pathway: (1) professional profile assessment, (2) achievement portfolio development, (3) institutional eligibility mapping, (4) formal nomination submission for independent committee review, and (5) recognition and conferment on institutional approval.',
  },
  {
    id: 'hd-faq-6',
    question: 'What documents are required?',
    answer:
      'Candidates compile an achievement portfolio comprising a professional biography, detailed curriculum vitae, documented accomplishments, published works, industry recognitions, and verifiable evidence of leadership and contributions.',
  },
  {
    id: 'hd-faq-7',
    question: 'How long does the nomination process take?',
    answer:
      'Cademyx advisory and coordination activities typically span 30–45 working days. This covers applicable profile assessment, dossier preparation and submission coordination. The final decision timeline rests with the awarding institution’s review cycle.',
  },
  {
    id: 'hd-faq-8',
    question: 'Does Cademyx directly award an Honorary Doctorate?',
    answer:
      'No. Cademyx is an advisory provider that supports candidates through profile assessment, documentation and coordination. Eligibility, selection, approval and conferment remain solely with the respective awarding university or authorised institution.',
  },
  {
    id: 'hd-faq-9',
    question: 'Can it be awarded in different disciplines?',
    answer:
      'Yes. Honorary doctorates are considered across diverse domains, including business leadership, academic scholarship, industry innovation, philanthropy, public service, and cultural and creative contributions.',
  },
  {
    id: 'hd-faq-10',
    question: 'Can I use the title "Dr." after receiving one?',
    answer:
      'Conventions vary by institution and jurisdiction. Where referenced, an honorary distinction must always be represented accurately and transparently (such as Dr. [Name], h.c.) and never misrepresented as an earned research PhD or academic degree.',
  },
];

export const HonoraryDoctorateDetails: React.FC<HonoraryDoctorateDetailsProps> = ({ program }) => {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // 20-Second Program-Specific Popup Timer (Matching CademyX Standard)
  useEffect(() => {
    if (isFormSubmittedInSession() || isProgramPopupDismissed(program.slug)) {
      return;
    }

    const handleFormSubmitted = () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      setIsEnquiryOpen(false);
    };

    window.addEventListener('cademyx:form-submitted', handleFormSubmitted);

    timerRef.current = setTimeout(() => {
      if (isFormSubmittedInSession() || isProgramPopupDismissed(program.slug)) {
        return;
      }
      if (isAnyModalActive()) {
        return;
      }
      setIsEnquiryOpen(true);
    }, 20000);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      window.removeEventListener('cademyx:form-submitted', handleFormSubmitted);
    };
  }, [program.slug]);

  const handleCloseEnquiry = () => {
    setIsEnquiryOpen(false);
    dismissProgramPopup(program.slug);
  };

  return (
    <article className="relative bg-white text-[#26345C] font-sans antialiased">
      {/* ========================================================================= */}
      {/* 1. ORIGINAL CADEMYX HERO SECTION DESIGN (with PDF Content)                */}
      {/* ========================================================================= */}
      <section className="relative overflow-hidden bg-[#101F70] py-6 sm:py-8 lg:py-10 border-b border-[#DCE3FF]/20 bg-grain text-white">
        {/* Dynamic Category Ambient Glow */}
        <div
          className="pointer-events-none absolute -top-32 right-1/4 h-[420px] w-[420px] rounded-full blur-3xl opacity-25 bg-[#182A9A]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 left-10 h-64 w-64 rounded-full bg-[#182A9A]/20 blur-2xl"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-academic-grid-dark opacity-45 pointer-events-none" />

        {/* Top Hairline Accent */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#DCE3FF]/30 to-transparent pointer-events-none" />

        <Container size="default" className="relative z-10">
          {/* Breadcrumb Navigation */}
          <Breadcrumbs
            items={[
              { label: 'Programs', href: '/programs' },
              { label: 'Doctorate', href: '/programs#doctorate' },
              { label: 'Honorary Doctorate' },
            ]}
            className="py-1 text-slate-300 [&_a]:text-slate-300 [&_a:hover]:text-[#DCE3FF] [&_span]:text-slate-100"
          />

          <motion.div
            variants={staggerContainer}
            initial={false}
            animate="visible"
            className="mt-4 sm:mt-5 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
          >
            {/* Left Column: Program Identity, Editorial Headline & Actions */}
            <div className="lg:col-span-7 flex flex-col items-start">
              {/* Eyebrow Pill */}
              <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-2 mb-3">
                <span className="px-3.5 py-1 rounded-full text-xs font-bold tracking-wider uppercase border backdrop-blur-md shadow-xs bg-[#0D1959]/90 text-[#DCE3FF] border-[#DCE3FF]/40 flex items-center gap-1.5">
                  <Sparkles className="h-3 w-3 text-[#DCE3FF]" />
                  <span>Distinction, leadership and legacy</span>
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-slate-200 border border-white/20">
                  Honorary Doctorate
                </span>
              </motion.div>

              {/* Program Title (H1) */}
              <motion.h1
                variants={fadeUp}
                className="hero-headline text-white font-extrabold tracking-tight leading-[1.12]"
              >
                Honorary Doctorate Recognition
              </motion.h1>

              {/* Lead Subtitle */}
              <motion.p
                variants={fadeUp}
                className="mt-3 text-base sm:text-lg text-[#DCE3FF] font-semibold leading-relaxed max-w-xl"
              >
                A distinguished recognition of achievement, leadership and lasting impact.
              </motion.p>

              {/* Hero Paragraph */}
              <motion.p
                variants={fadeUp}
                className="mt-2.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed max-w-xl font-normal"
              >
                Cademyx provides structured professional profile assessment, nomination documentation and institutional
                coordination support to help distinguished individuals navigate honorary recognition opportunities.
              </motion.p>

              {/* 4-Item Meta Chips */}
              <motion.div
                variants={fadeUp}
                className="mt-5 pt-3.5 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-xl text-xs"
              >
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-xs">
                  <span className="text-slate-400 text-[11px] block">Recognition category</span>
                  <strong className="text-white font-bold text-xs sm:text-sm">Honorary Doctorate</strong>
                </div>

                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-xs">
                  <span className="text-slate-400 text-[11px] block">Discipline</span>
                  <strong className="text-white font-bold text-xs sm:text-sm">Across diverse domains</strong>
                </div>

                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-xs">
                  <span className="text-slate-400 text-[11px] block">Advisory timeline</span>
                  <strong className="text-white font-bold text-xs sm:text-sm">30–45 working days*</strong>
                </div>

                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-xs">
                  <span className="text-slate-400 text-[11px] block">Process</span>
                  <strong className="text-white font-bold text-xs leading-tight block mt-0.5">
                    Nomination &amp; evaluation
                  </strong>
                </div>
              </motion.div>

              {/* Timeline Footnote Note */}
              <motion.p
                variants={fadeUp}
                className="mt-2 text-[11px] text-slate-300/80 italic max-w-xl leading-relaxed"
              >
                *The timeline covers applicable Cademyx advisory and coordination activities. It is not a guarantee of
                university approval or conferment.
              </motion.p>

              {/* Primary & Secondary CTAs */}
              <motion.div
                variants={fadeUp}
                className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto"
              >
                <Button
                  type="button"
                  onClick={() => setIsEnquiryOpen(true)}
                  variant="primary"
                  size="lg"
                  trailingIcon={<ArrowRight className="h-4 w-4" />}
                  className="font-extrabold shadow-xl hover:shadow-2xl cursor-pointer"
                >
                  Request a profile assessment
                </Button>

                <Button
                  href="/schedule-a-consultation"
                  variant="outline-light"
                  size="lg"
                  trailingIcon={<Calendar className="h-4 w-4" />}
                  className="font-bold border-white/30 hover:border-[#DCE3FF] text-white"
                >
                  Schedule a private consultation
                </Button>
              </motion.div>
            </div>

            {/* Right Column: Original Sculpted Visual Representation */}
            <motion.div
              variants={scaleReveal}
              className="lg:col-span-5 relative flex items-center justify-center pt-2 sm:pt-0"
            >
              <div className="relative w-full max-w-md lg:max-w-[460px]">
                {/* Category Backlight Glow */}
                <motion.div
                  variants={pulseGlow}
                  animate="animate"
                  className="absolute -inset-4 rounded-3xl blur-2xl opacity-40 bg-[#182A9A]"
                  aria-hidden="true"
                />

                {/* Offset Decorative Frame */}
                <div className="absolute -inset-2.5 sm:-inset-3.5 rounded-2xl border border-[#DCE3FF]/30 pointer-events-none transition-transform duration-500" />

                {/* Editorial Frame */}
                <div className="relative rounded-2xl p-1.5 bg-gradient-to-b from-[#DCE3FF]/40 via-[#182A9A]/40 to-[#101F70] shadow-2xl overflow-hidden group">
                  <div className="aspect-[4/3] relative w-full rounded-xl overflow-hidden bg-[#101F70]">
                    <Image
                      src="/assets/images/programs/honorary-doctorate-hero.jpg"
                      alt="Honorary Doctorate Recognition at CademyX"
                      fill
                      priority
                      fetchPriority="high"
                      sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 1024px) 448px, 460px"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#101F70]/85 via-transparent to-transparent pointer-events-none" />

                    {/* Corner Accent L-bracket marks */}
                    <div className="absolute top-2.5 left-2.5 w-4 h-4 border-t-2 border-l-2 border-[#DCE3FF]/80 pointer-events-none" />
                    <div className="absolute bottom-2.5 right-2.5 w-4 h-4 border-b-2 border-r-2 border-[#DCE3FF]/80 pointer-events-none" />
                  </div>

                  {/* Floating Academic Standard Badge */}
                  <div className="absolute bottom-3 left-3 bg-[#101F70]/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-[#DCE3FF]/40 shadow-lg flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#DCE3FF]" />
                    <span className="text-[11px] font-bold text-white tracking-wide">
                      Doctorate Distinction
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </Container>
      </section>

      {/* ========================================================================= */}
      {/* 2. MAIN BODY CONTENT WITH 2-COLUMN LAYOUT & PDF SECTIONS                  */}
      {/* ========================================================================= */}
      <div className="py-12 sm:py-16 lg:py-20 bg-white bg-grain">
        <Container size="default" className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* =================================================================== */}
            {/* LEFT SIDEBAR (lg:col-span-4)                                        */}
            {/* =================================================================== */}
            <aside className="lg:col-span-4 order-2 lg:order-1">
              <h2 className="sr-only">Honorary Doctorate Quick Information</h2>
              <div className="space-y-6">
                {/* 1. Factsheet Card: Honorary Doctorate at a glance */}
                <div className="p-6 sm:p-7 rounded-3xl bg-white border border-[#DCE3FF] shadow-lg relative overflow-hidden group">
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#101F70] via-[#182A9A] to-[#101F70]" />

                  <h3 className="text-base sm:text-lg font-bold text-[#101F70] pb-2 border-b border-[#DCE3FF] mb-1 flex items-center justify-between">
                    <span>Honorary Doctorate at a glance</span>
                    <Sparkles className="w-4 h-4 text-[#182A9A]" />
                  </h3>
                  <p className="text-xs text-[#6573A8] mb-4">
                    The facts that matter before you begin.
                  </p>

                  <dl className="space-y-4 text-sm">
                    <div>
                      <dt className="text-xs font-semibold text-[#6573A8] uppercase tracking-wider">
                        Recognition
                      </dt>
                      <dd className="font-bold text-[#101F70] mt-0.5">Honorary Doctorate</dd>
                    </div>

                    <div>
                      <dt className="text-xs font-semibold text-[#6573A8] uppercase tracking-wider">
                        Domain
                      </dt>
                      <dd className="font-bold text-[#101F70] mt-0.5">Across diverse domains</dd>
                    </div>

                    <div>
                      <dt className="text-xs font-semibold text-[#6573A8] uppercase tracking-wider">
                        Cademyx duration
                      </dt>
                      <dd className="font-bold text-[#101F70] mt-0.5">30–45 working days*</dd>
                    </div>

                    <div>
                      <dt className="text-xs font-semibold text-[#6573A8] uppercase tracking-wider">
                        Who may be considered
                      </dt>
                      <dd className="font-medium text-[#26345C] mt-0.5 text-xs leading-relaxed">
                        Distinguished professionals, business leaders, senior executives, academicians, innovators,
                        philanthropists and others with demonstrable contributions
                      </dd>
                    </div>

                    <div>
                      <dt className="text-xs font-semibold text-[#6573A8] uppercase tracking-wider">
                        Recognition authority
                      </dt>
                      <dd className="font-medium text-[#26345C] mt-0.5 text-xs leading-relaxed">
                        The respective awarding university or authorised institution
                      </dd>
                    </div>

                    <div>
                      <dt className="text-xs font-semibold text-[#6573A8] uppercase tracking-wider">
                        Advisory provider
                      </dt>
                      <dd className="font-bold text-[#101F70] mt-0.5">Cademyx</dd>
                    </div>
                  </dl>

                  <div className="mt-6 pt-5 border-t border-[#DCE3FF] space-y-2.5">
                    <Button
                      type="button"
                      onClick={() => setIsEnquiryOpen(true)}
                      variant="primary"
                      size="md"
                      className="w-full font-bold shadow-md cursor-pointer justify-center"
                    >
                      Request a profile assessment
                    </Button>

                    <Button
                      href="/schedule-a-consultation"
                      variant="outline"
                      size="md"
                      className="w-full font-bold text-[#101F70] border-[#DCE3FF] hover:border-[#182A9A] justify-center"
                    >
                      Schedule a private consultation
                    </Button>
                  </div>
                </div>

                {/* 2. Our Approach Card */}
                <div className="p-6 rounded-2xl bg-[#F3F5FF] border border-[#DCE3FF] text-sm shadow-xs space-y-3">
                  <div className="flex items-center gap-2 text-[#101F70] font-bold">
                    <ShieldCheck className="h-4 w-4 text-[#182A9A]" />
                    <span className="text-sm font-bold">Our approach</span>
                  </div>
                  <ul className="space-y-2.5 text-xs text-[#26345C]">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#182A9A] shrink-0 mt-0.5" />
                      <span>Professional achievement assessment</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#182A9A] shrink-0 mt-0.5" />
                      <span>Comprehensive nomination documentation</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#182A9A] shrink-0 mt-0.5" />
                      <span>Institutional eligibility mapping</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#182A9A] shrink-0 mt-0.5" />
                      <span>Nomination coordination</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#182A9A] shrink-0 mt-0.5" />
                      <span>Recognition formalities support, where approved</span>
                    </li>
                  </ul>
                </div>

                {/* 3. Professional Guidance At Every Step Card */}
                <div className="p-6 rounded-2xl bg-white border border-[#DCE3FF] text-sm shadow-xs space-y-3">
                  <div className="flex items-center gap-2 text-[#101F70] font-bold">
                    <FileCheck2 className="h-4 w-4 text-[#182A9A]" />
                    <span className="text-sm font-bold">Professional guidance at every step</span>
                  </div>
                  <p className="text-xs text-[#6573A8] leading-relaxed">
                    Cademyx supports you through nomination and documentation while respecting the independent authority
                    of each awarding institution.
                  </p>
                  <ul className="space-y-2 text-xs text-[#26345C] pt-1">
                    <li className="flex items-start gap-2">
                      <span className="text-[#182A9A] font-bold">•</span>
                      <span>Preliminary professional profile assessment</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#182A9A] font-bold">•</span>
                      <span>Professional biography and achievement portfolio development</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#182A9A] font-bold">•</span>
                      <span>Supporting credential organisation</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#182A9A] font-bold">•</span>
                      <span>Institutional eligibility and criteria mapping</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#182A9A] font-bold">•</span>
                      <span>Nomination dossier preparation</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#182A9A] font-bold">•</span>
                      <span>Documentation review and submission coordination</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#182A9A] font-bold">•</span>
                      <span>Communication support throughout the institutional process</span>
                    </li>
                  </ul>
                </div>
              </div>
            </aside>

            {/* =================================================================== */}
            {/* RIGHT MAIN CONTENT COLUMN (lg:col-span-8)                           */}
            {/* =================================================================== */}
            <div className="lg:col-span-8 order-1 lg:order-2 space-y-12 sm:space-y-16">
              {/* ----------------------------------------------------------------- */}
              {/* Section 1: Recognition that reflects a lifetime of contribution   */}
              {/* ----------------------------------------------------------------- */}
              <section id="program-overview" aria-labelledby="lifetime-contribution-heading">
                <div className="inline-flex items-center gap-2 mb-3">
                  <Award className="w-4 h-4 text-[#182A9A]" />
                  <span className="text-xs font-bold uppercase tracking-widest text-[#182A9A]">
                    Academic Honour &amp; Merit
                  </span>
                </div>
                <h2
                  id="lifetime-contribution-heading"
                  className="text-2xl sm:text-3xl font-extrabold text-[#101F70] tracking-tight mb-4"
                >
                  Recognition that reflects a lifetime of contribution
                </h2>
                <div className="prose prose-slate max-w-none text-base sm:text-lg text-[#26345C] leading-relaxed space-y-4">
                  <p>
                    An Honorary Doctorate is a distinguished academic recognition conferred by a university or
                    authorised awarding institution to acknowledge exceptional accomplishments, professional excellence,
                    leadership and meaningful contribution to society.
                  </p>
                  <p className="text-sm sm:text-base text-[#6573A8]">
                    Unlike an earned doctorate, honorary recognition rests on distinguished achievement, not on coursework
                    or a thesis. We help accomplished individuals organise their achievements, build a comprehensive
                    professional portfolio, identify relevant institutional criteria and navigate the nomination process.
                  </p>
                </div>
              </section>

              {/* ----------------------------------------------------------------- */}
              {/* Section 2: Who should consider this recognition?                  */}
              {/* ----------------------------------------------------------------- */}
              <section aria-labelledby="target-scholars-heading" className="pt-2">
                <div className="inline-flex items-center gap-2 mb-3">
                  <Users className="w-4 h-4 text-[#182A9A]" />
                  <span className="text-xs font-bold uppercase tracking-widest text-[#182A9A]">
                    Candidate Suitability
                  </span>
                </div>
                <h2
                  id="target-scholars-heading"
                  className="text-2xl sm:text-3xl font-extrabold text-[#101F70] tracking-tight mb-2"
                >
                  Who should consider this recognition?
                </h2>
                <p className="text-sm sm:text-base text-[#26345C] mb-6 leading-relaxed">
                  This pathway is intended for individuals whose professional achievements, leadership, scholarly
                  contributions and impact have made a lasting difference in their fields.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Card 1 */}
                  <div className="p-5 rounded-2xl bg-[#F3F5FF] border border-[#DCE3FF] hover:border-[#182A9A] transition-all">
                    <h3 className="text-sm sm:text-base font-bold text-[#101F70] mb-1.5">
                      Distinguished business leaders
                    </h3>
                    <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                      Entrepreneurs, executives, founders and industry leaders with a proven record of excellence and
                      organisational impact.
                    </p>
                  </div>

                  {/* Card 2 */}
                  <div className="p-5 rounded-2xl bg-[#F3F5FF] border border-[#DCE3FF] hover:border-[#182A9A] transition-all">
                    <h3 className="text-sm sm:text-base font-bold text-[#101F70] mb-1.5">
                      Academicians and scholars
                    </h3>
                    <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                      Professors, educators and researchers recognised for dedication to knowledge, education and
                      academic advancement.
                    </p>
                  </div>

                  {/* Card 3 */}
                  <div className="p-5 rounded-2xl bg-[#F3F5FF] border border-[#DCE3FF] hover:border-[#182A9A] transition-all">
                    <h3 className="text-sm sm:text-base font-bold text-[#101F70] mb-1.5">
                      Industry pioneers and innovators
                    </h3>
                    <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                      Professionals whose pioneering work, inventions and strategic contributions have moved their
                      industries forward.
                    </p>
                  </div>

                  {/* Card 4 */}
                  <div className="p-5 rounded-2xl bg-[#F3F5FF] border border-[#DCE3FF] hover:border-[#182A9A] transition-all">
                    <h3 className="text-sm sm:text-base font-bold text-[#101F70] mb-1.5">
                      Social contributors and philanthropists
                    </h3>
                    <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                      Individuals recognised for humanitarian initiatives, community development and social
                      transformation.
                    </p>
                  </div>

                  {/* Card 5 */}
                  <div className="p-5 rounded-2xl bg-[#F3F5FF] border border-[#DCE3FF] hover:border-[#182A9A] transition-all">
                    <h3 className="text-sm sm:text-base font-bold text-[#101F70] mb-1.5">
                      Government and public service leaders
                    </h3>
                    <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                      Public servants, administrators and institutional leaders with significant contributions to
                      governance and public welfare.
                    </p>
                  </div>

                  {/* Card 6 */}
                  <div className="p-5 rounded-2xl bg-[#F3F5FF] border border-[#DCE3FF] hover:border-[#182A9A] transition-all">
                    <h3 className="text-sm sm:text-base font-bold text-[#101F70] mb-1.5">
                      Cultural and creative personalities
                    </h3>
                    <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                      Artists, authors, cultural ambassadors and creative professionals whose work has enriched society
                      and heritage.
                    </p>
                  </div>
                </div>
              </section>

              {/* Ceremony Presentation Image Row (2 columns on sm+, stacked on mobile) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 pt-2">
                <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-[#DCE3FF] shadow-sm bg-[#101F70]/5 group">
                  <Image
                    src="/assets/images/programs/honorary-doctorate-ceremony-1.jpg"
                    alt="Honorary Doctorate Degree Conferral and Certificate Presentation"
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-[#DCE3FF] shadow-sm bg-[#101F70]/5 group">
                  <Image
                    src="/assets/images/programs/honorary-doctorate-ceremony-2.jpg"
                    alt="Honorary Doctorate Academic Regalia and Conferral Ceremony"
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
              </div>

              {/* ----------------------------------------------------------------- */}
              {/* Section 3: The significance of honorary recognition               */}
              {/* ----------------------------------------------------------------- */}
              <section aria-labelledby="significance-heading" className="pt-2">
                <div className="inline-flex items-center gap-2 mb-3">
                  <Sparkles className="w-4 h-4 text-[#182A9A]" />
                  <span className="text-xs font-bold uppercase tracking-widest text-[#182A9A]">
                    Scholastic Distinction
                  </span>
                </div>
                <h2
                  id="significance-heading"
                  className="text-2xl sm:text-3xl font-extrabold text-[#101F70] tracking-tight mb-2"
                >
                  The significance of honorary recognition
                </h2>
                <p className="text-sm sm:text-base text-[#26345C] mb-6 leading-relaxed">
                  An honorary distinction acknowledges exceptional contribution and a professional journey defined by
                  leadership, innovation and dedication.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-5 rounded-2xl bg-white border border-[#DCE3FF] hover:border-[#182A9A] hover:shadow-xs transition-all">
                    <h3 className="text-sm sm:text-base font-bold text-[#101F70] mb-1.5">
                      Recognition of excellence
                    </h3>
                    <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                      A formal acknowledgement of distinguished achievements, subject to institutional approval.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-white border border-[#DCE3FF] hover:border-[#182A9A] hover:shadow-xs transition-all">
                    <h3 className="text-sm sm:text-base font-bold text-[#101F70] mb-1.5">
                      Professional legacy
                    </h3>
                    <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                      An opportunity to document and celebrate the milestones and leadership that shaped your journey.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-white border border-[#DCE3FF] hover:border-[#182A9A] hover:shadow-xs transition-all">
                    <h3 className="text-sm sm:text-base font-bold text-[#101F70] mb-1.5">
                      Intellectual contribution
                    </h3>
                    <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                      Recognition of expertise, ideas and knowledge that advanced your field.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-white border border-[#DCE3FF] hover:border-[#182A9A] hover:shadow-xs transition-all">
                    <h3 className="text-sm sm:text-base font-bold text-[#101F70] mb-1.5">
                      Social impact
                    </h3>
                    <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                      Acknowledgement of contributions to humanitarian work, community development and societal
                      progress.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-white border border-[#DCE3FF] hover:border-[#182A9A] hover:shadow-xs transition-all sm:col-span-2">
                    <h3 className="text-sm sm:text-base font-bold text-[#101F70] mb-1.5">
                      Institutional recognition
                    </h3>
                    <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                      Conferred by the awarding institution under its own independent policies and selection
                      procedures.
                    </p>
                  </div>
                </div>
              </section>

              {/* ----------------------------------------------------------------- */}
              {/* Section 4: The journey from achievement to distinction            */}
              {/* ----------------------------------------------------------------- */}
              <section aria-labelledby="journey-heading" className="pt-2">
                <div className="inline-flex items-center gap-2 mb-3">
                  <Compass className="w-4 h-4 text-[#182A9A]" />
                  <span className="text-xs font-bold uppercase tracking-widest text-[#182A9A]">
                    Nomination Pathway
                  </span>
                </div>
                <h2
                  id="journey-heading"
                  className="text-2xl sm:text-3xl font-extrabold text-[#101F70] tracking-tight mb-2"
                >
                  The journey from achievement to distinction
                </h2>
                <p className="text-sm sm:text-base text-[#26345C] mb-6 leading-relaxed">
                  A structured nomination pathway that presents your achievements, leadership milestones and
                  contributions for independent institutional consideration.
                </p>

                <div className="space-y-3.5">
                  {/* Step 1 */}
                  <div className="p-5 rounded-2xl bg-white border border-[#DCE3FF] shadow-2xs relative overflow-hidden group hover:border-[#182A9A] transition-all">
                    <div className="flex items-start gap-4">
                      <div className="text-2xl font-black text-[#182A9A]/30 group-hover:text-[#182A9A] transition-colors font-mono shrink-0">
                        01
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-base font-bold text-[#101F70]">
                          Professional profile assessment
                        </h3>
                        <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                          Review of your career, leadership experience, milestones and contributions.
                        </p>
                        <span className="inline-block text-[11px] font-semibold text-[#182A9A] bg-[#F3F5FF] px-2.5 py-0.5 rounded-md border border-[#DCE3FF] mt-1">
                          Background, leadership, achievement mapping
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className="p-5 rounded-2xl bg-white border border-[#DCE3FF] shadow-2xs relative overflow-hidden group hover:border-[#182A9A] transition-all">
                    <div className="flex items-start gap-4">
                      <div className="text-2xl font-black text-[#182A9A]/30 group-hover:text-[#182A9A] transition-colors font-mono shrink-0">
                        02
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-base font-bold text-[#101F70]">Achievement portfolio</h3>
                        <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                          A structured dossier of documented accomplishments, recognitions, publications and evidence.
                        </p>
                        <span className="inline-block text-[11px] font-semibold text-[#182A9A] bg-[#F3F5FF] px-2.5 py-0.5 rounded-md border border-[#DCE3FF] mt-1">
                          Biography, credentials, evidence
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className="p-5 rounded-2xl bg-white border border-[#DCE3FF] shadow-2xs relative overflow-hidden group hover:border-[#182A9A] transition-all">
                    <div className="flex items-start gap-4">
                      <div className="text-2xl font-black text-[#182A9A]/30 group-hover:text-[#182A9A] transition-colors font-mono shrink-0">
                        03
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-base font-bold text-[#101F70]">
                          Institutional eligibility mapping
                        </h3>
                        <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                          Identify awarding institutions and align your profile with their published criteria.
                        </p>
                        <span className="inline-block text-[11px] font-semibold text-[#182A9A] bg-[#F3F5FF] px-2.5 py-0.5 rounded-md border border-[#DCE3FF] mt-1">
                          Criteria, domain, alignment
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Step 4 */}
                  <div className="p-5 rounded-2xl bg-white border border-[#DCE3FF] shadow-2xs relative overflow-hidden group hover:border-[#182A9A] transition-all">
                    <div className="flex items-start gap-4">
                      <div className="text-2xl font-black text-[#182A9A]/30 group-hover:text-[#182A9A] transition-colors font-mono shrink-0">
                        04
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-base font-bold text-[#101F70]">
                          Formal nomination and review
                        </h3>
                        <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                          Submission through the institutional process for independent evaluation by the committee.
                        </p>
                        <span className="inline-block text-[11px] font-semibold text-[#182A9A] bg-[#F3F5FF] px-2.5 py-0.5 rounded-md border border-[#DCE3FF] mt-1">
                          Submission, scrutiny, evaluation
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Step 5 */}
                  <div className="p-5 rounded-2xl bg-white border border-[#DCE3FF] shadow-2xs relative overflow-hidden group hover:border-[#182A9A] transition-all">
                    <div className="flex items-start gap-4">
                      <div className="text-2xl font-black text-[#182A9A]/30 group-hover:text-[#182A9A] transition-colors font-mono shrink-0">
                        05
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-base font-bold text-[#101F70]">Recognition and conferment</h3>
                        <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                          On approval, completion of formalities and coordination of documentation or ceremony, as the
                          institution determines.
                        </p>
                        <span className="inline-block text-[11px] font-semibold text-[#182A9A] bg-[#F3F5FF] px-2.5 py-0.5 rounded-md border border-[#DCE3FF] mt-1">
                          Decision, documents, conferment
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* ----------------------------------------------------------------- */}
              {/* Section 5: Recognition, influence and professional legacy         */}
              {/* ----------------------------------------------------------------- */}
              <section aria-labelledby="legacy-heading" className="pt-2">
                <div className="inline-flex items-center gap-2 mb-3">
                  <Briefcase className="w-4 h-4 text-[#182A9A]" />
                  <span className="text-xs font-bold uppercase tracking-widest text-[#182A9A]">
                    Long-Term Impact
                  </span>
                </div>
                <h2
                  id="legacy-heading"
                  className="text-2xl sm:text-3xl font-extrabold text-[#101F70] tracking-tight mb-2"
                >
                  Recognition, influence and professional legacy
                </h2>
                <p className="text-sm sm:text-base text-[#26345C] mb-6 leading-relaxed">
                  An honorary distinction can be an important milestone, reflecting the achievements and contributions
                  that shape your legacy.
                </p>

                <div className="p-6 rounded-2xl bg-[#F3F5FF] border border-[#DCE3FF] space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
                    <div className="p-4 rounded-xl bg-white border border-[#DCE3FF] shadow-2xs">
                      <strong className="block text-sm font-bold text-[#101F70] mb-1">
                        Professional recognition
                      </strong>
                      <span className="text-[#6573A8] leading-relaxed block">
                        Acknowledge your journey, accomplishments and leadership through an institutional recognition
                        process.
                      </span>
                    </div>

                    <div className="p-4 rounded-xl bg-white border border-[#DCE3FF] shadow-2xs">
                      <strong className="block text-sm font-bold text-[#101F70] mb-1">
                        Thought leadership
                      </strong>
                      <span className="text-[#6573A8] leading-relaxed block">
                        Continue contributing to professional discussions, knowledge-sharing, industry forums and
                        academic conversations.
                      </span>
                    </div>

                    <div className="p-4 rounded-xl bg-white border border-[#DCE3FF] shadow-2xs">
                      <strong className="block text-sm font-bold text-[#101F70] mb-1">
                        Social and institutional contribution
                      </strong>
                      <span className="text-[#6573A8] leading-relaxed block">
                        Strengthen your commitment to mentorship, community development and knowledge dissemination.
                      </span>
                    </div>

                    <div className="p-4 rounded-xl bg-white border border-[#DCE3FF] shadow-2xs">
                      <strong className="block text-sm font-bold text-[#101F70] mb-1">
                        Legacy and inspiration
                      </strong>
                      <span className="text-[#6573A8] leading-relaxed block">
                        Create a documented legacy that can inspire emerging leaders, entrepreneurs and scholars.
                      </span>
                    </div>
                  </div>

                  <p className="text-[11px] sm:text-xs text-[#6573A8] italic pt-1 leading-relaxed border-t border-[#DCE3FF]/60">
                    These are potential areas of engagement, not guaranteed career outcomes, appointments or
                    opportunities.
                  </p>
                </div>
              </section>

              {/* ----------------------------------------------------------------- */}
              {/* Section 6: Our transparency standard                              */}
              {/* ----------------------------------------------------------------- */}
              <section aria-labelledby="transparency-heading" className="pt-2">
                <div className="inline-flex items-center gap-2 mb-3">
                  <ShieldCheck className="w-4 h-4 text-[#182A9A]" />
                  <span className="text-xs font-bold uppercase tracking-widest text-[#182A9A]">
                    Institutional Integrity
                  </span>
                </div>
                <h2
                  id="transparency-heading"
                  className="text-2xl sm:text-3xl font-extrabold text-[#101F70] tracking-tight mb-2"
                >
                  Our transparency standard
                </h2>
                <p className="text-sm sm:text-base text-[#26345C] mb-6 leading-relaxed">
                  An Honorary Doctorate is awarded solely at the discretion of the awarding institution. This is what
                  that means in practice.
                </p>

                <div className="p-6 sm:p-8 rounded-3xl bg-[#101F70] text-white border border-[#DCE3FF]/20 relative overflow-hidden space-y-5">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-[#182A9A]/20 rounded-full blur-3xl pointer-events-none" />

                  <div className="flex items-center gap-2 text-xs font-bold text-[#DCE3FF] uppercase tracking-wider">
                    <ShieldCheck className="w-4 h-4" />
                    <span>CademyX Transparency Standard</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                    <div className="p-4 rounded-xl bg-white/10 border border-white/15 backdrop-blur-xs">
                      <strong className="block text-sm font-bold text-[#DCE3FF] mb-1">
                        Recognition of excellence
                      </strong>
                      <p className="text-xs text-slate-200 leading-relaxed">
                        Honorary recognition acknowledges achievement across business, education, research, arts,
                        culture, public service, entrepreneurship and social development.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-white/10 border border-white/15 backdrop-blur-xs">
                      <strong className="block text-sm font-bold text-[#DCE3FF] mb-1">
                        Achievement-based consideration
                      </strong>
                      <p className="text-xs text-slate-200 leading-relaxed">
                        Nominees are evaluated on accomplishments, leadership, contributions and supporting evidence,
                        under institutional criteria.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-white/10 border border-white/15 backdrop-blur-xs">
                      <strong className="block text-sm font-bold text-[#DCE3FF] mb-1">
                        No conventional coursework
                      </strong>
                      <p className="text-xs text-slate-200 leading-relaxed">
                        It is a recognition distinction, not an earned doctoral qualification, and does not ordinarily
                        require PhD coursework or a thesis.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-white/10 border border-white/15 backdrop-blur-xs">
                      <strong className="block text-sm font-bold text-[#DCE3FF] mb-1">
                        Independent institutional decision
                      </strong>
                      <p className="text-xs text-slate-200 leading-relaxed">
                        Cademyx provides assessment, documentation and coordination. Eligibility, selection, approval
                        and conferment remain with the awarding institution.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-white/10 border border-white/15 backdrop-blur-xs">
                      <strong className="block text-sm font-bold text-[#DCE3FF] mb-1">
                        Authentic documentation
                      </strong>
                      <p className="text-xs text-slate-200 leading-relaxed">
                        All achievements, credentials, publications, awards and evidence must be genuine and verifiable.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-white/10 border border-white/15 backdrop-blur-xs">
                      <strong className="block text-sm font-bold text-[#DCE3FF] mb-1">
                        Transparent representation
                      </strong>
                      <p className="text-xs text-slate-200 leading-relaxed">
                        An honorary distinction must always be represented accurately and never as an earned PhD or
                        equivalent academic qualification.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* ----------------------------------------------------------------- */}
              {/* Section 7: Frequently asked questions about Honorary Doctorate    */}
              {/* ----------------------------------------------------------------- */}
              <section aria-labelledby="faqs-heading" className="pt-2">
                <div className="flex items-center gap-2 mb-3">
                  <HelpCircle className="w-5 h-5 text-[#182A9A]" />
                  <span className="text-xs font-bold text-[#182A9A] uppercase tracking-wider">
                    Program Inquiries
                  </span>
                </div>
                <h2
                  id="faqs-heading"
                  className="text-2xl sm:text-3xl font-extrabold text-[#101F70] tracking-tight mb-6"
                >
                  Frequently asked questions about Honorary Doctorate
                </h2>
                <Accordion items={honoraryFaqs} allowMultiple />
              </section>

              {/* ----------------------------------------------------------------- */}
              {/* Section 8: Final CTA Banner (CademyX Signature Consultation Style)*/}
              {/* ----------------------------------------------------------------- */}
              <section
                aria-label="Honorary Doctorate Consultation Banner"
                className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-[#101F70] via-[#0D1959] to-[#101F70] text-white border border-[#DCE3FF]/20 shadow-xl relative overflow-hidden"
              >
                <div className="absolute -top-12 -right-12 w-64 h-64 bg-[#182A9A]/20 rounded-full blur-3xl pointer-events-none" />
                <div className="relative z-10 max-w-2xl space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-bold text-[#DCE3FF]">
                    <Sparkles className="w-3.5 h-3.5 text-[#DCE3FF]" />
                    <span>Honorary Recognition Advisory</span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight">
                    Your achievements deserve a thoughtful recognition journey.
                  </h2>

                  <p className="text-sm sm:text-base text-[#DCE3FF]/90 leading-relaxed font-normal">
                    Every distinguished journey carries a story of dedication, leadership, innovation and contribution.
                    We help you organise it into a professionally presented nomination portfolio and navigate the
                    relevant institutional process.
                  </p>

                  <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <Button
                      type="button"
                      onClick={() => setIsEnquiryOpen(true)}
                      variant="primary"
                      size="lg"
                      trailingIcon={<ArrowRight className="h-4 w-4" />}
                      className="font-extrabold shadow-xl hover:shadow-2xl cursor-pointer"
                    >
                      Request your profile assessment
                    </Button>

                    <Button
                      href="/schedule-a-consultation"
                      variant="outline-light"
                      size="lg"
                      trailingIcon={<Calendar className="h-4 w-4" />}
                      className="font-bold border-white/30 hover:border-[#DCE3FF] text-white"
                    >
                      Schedule a private consultation
                    </Button>
                  </div>

                  <div className="pt-4 border-t border-white/15">
                    <p className="text-xs text-slate-300 italic">
                      Cademyx is an advisory provider. Final eligibility, selection, approval and conferment rest solely
                      with the awarding institution.
                    </p>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </Container>
      </div>

      {/* Working Enquiry Modal for Assessment Requests */}
      <EnquiryModal
        isOpen={isEnquiryOpen}
        onClose={handleCloseEnquiry}
        initialCategory="Doctorate"
        initialProgramSlug={program.slug}
        title="Request a Profile Assessment"
        subtitle="Submit your credentials for confidential evaluation under institutional honorary doctorate guidelines."
      />
    </article>
  );
};
