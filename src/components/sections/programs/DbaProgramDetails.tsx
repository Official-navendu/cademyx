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
  BookOpen,
  HelpCircle,
  Calendar,
  FileCheck2,
  Layers,
  Award,
  FileText,
  Scale,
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

export interface DbaProgramDetailsProps {
  program: Program;
}

const dbaFaqs: FAQItem[] = [
  {
    id: 'dba-faq-1',
    question: 'What is a Doctor of Business Administration (DBA)?',
    answer:
      'The Doctor of Business Administration (DBA) is a professional doctoral qualification for experienced business leaders, executives, entrepreneurs and management professionals who want to explore complex organisational challenges through advanced applied research.',
  },
  {
    id: 'dba-faq-2',
    question: 'What is the difference between a DBA and a PhD?',
    answer:
      'Both are doctoral-level pathways, but their research purposes and intended applications differ. A DBA focuses on applied business research with a professional orientation in business and organisations for executives and managers, aiming to address practical business problems. A PhD focuses on original academic research with an academic orientation for researchers and scholars, aiming to contribute original scholarly knowledge.',
  },
  {
    id: 'dba-faq-3',
    question: 'Who is eligible for a DBA program?',
    answer:
      'Eligibility varies by university. Typical considerations include a relevant master’s degree or equivalent qualification, professional or managerial experience where required, an appropriate academic background, a viable research interest or proposed research area, supporting educational and professional documentation, and English-language proficiency where applicable.',
  },
  {
    id: 'dba-faq-4',
    question: 'Can working professionals pursue a DBA?',
    answer:
      'Yes. The DBA is a research-led professional doctorate tailored for working professionals, including corporate executives, entrepreneurs and founders, management consultants, academicians, industry professionals and public or institutional leaders.',
  },
  {
    id: 'dba-faq-5',
    question: 'What is the duration of a DBA?',
    answer:
      'Program duration, delivery mode, eligibility and awarding institution are subject to the selected university’s published requirements.',
  },
  {
    id: 'dba-faq-6',
    question: 'Is the DBA available online?',
    answer:
      'Delivery mode options depend on the selected university’s published requirements and institutional arrangements. Cademyx assists candidates in exploring DBA programs by published eligibility, curriculum, delivery mode and institutional requirements.',
  },
  {
    id: 'dba-faq-7',
    question: 'What specialisations are available in a DBA?',
    answer:
      'Indicative research areas include strategic management, business analytics, human resource management, finance and investment management, digital transformation, marketing management, operations and supply chain, and entrepreneurship and innovation. Availability depends on the selected university and its approved DBA curriculum.',
  },
  {
    id: 'dba-faq-8',
    question: 'Does a DBA require a dissertation?',
    answer:
      'A typical DBA framework includes dissertation development, academic review, revisions and defence or viva where required. Coursework, research, dissertation and assessment requirements are determined by the awarding university.',
  },
  {
    id: 'dba-faq-9',
    question: 'Can a DBA support career advancement?',
    answer:
      'A DBA can build advanced business knowledge and research capabilities relevant to executive leadership, business consulting, academic development and entrepreneurship. However, career outcomes are not guaranteed by completion of a DBA and depend on professional experience, institutional recognition and applicable employment requirements.',
  },
  {
    id: 'dba-faq-10',
    question: 'How does Cademyx assist DBA applicants?',
    answer:
      'Cademyx provides structured guidance through academic profile assessment, university and program mapping, application and documentation guidance, admission coordination, and academic journey support. Admission decisions, academic supervision, assessment and degree conferment remain with the awarding university.',
  },
];

export const DbaProgramDetails: React.FC<DbaProgramDetailsProps> = ({ program }) => {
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
      {/* 1. CADEMYX HERO SECTION (DBA Program PDF Content)                         */}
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
              { label: 'DBA Program' },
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
                  <span>Doctoral program · Executive education · Business and management</span>
                </span>
              </motion.div>

              {/* Program Title (H1) */}
              <motion.h1
                variants={fadeUp}
                className="hero-headline text-white font-extrabold tracking-tight leading-[1.12]"
              >
                Doctor of Business Administration
              </motion.h1>

              {/* Tagline */}
              <motion.p
                variants={fadeUp}
                className="mt-3 text-base sm:text-lg text-[#DCE3FF] font-semibold italic leading-relaxed max-w-xl"
              >
                Lead with insight. Research with purpose. Transform business.
              </motion.p>

              {/* Hero Paragraph */}
              <motion.p
                variants={fadeUp}
                className="mt-2.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed max-w-xl font-normal"
              >
                A doctoral pathway for experienced professionals seeking to advance their expertise through strategic
                leadership, applied business research and evidence-based decision-making.
              </motion.p>

              {/* 4-Item Meta Chips from PDF Pages 1–2 */}
              <motion.div
                variants={fadeUp}
                className="mt-5 pt-3.5 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-xl text-xs"
              >
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-xs">
                  <span className="text-slate-400 text-[11px] block">Academic level</span>
                  <strong className="text-white font-bold text-xs leading-tight block mt-0.5">
                    Professional doctorate
                  </strong>
                </div>

                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-xs">
                  <span className="text-slate-400 text-[11px] block">Study approach</span>
                  <strong className="text-white font-bold text-xs leading-tight block mt-0.5">
                    Research-led
                  </strong>
                </div>

                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-xs">
                  <span className="text-slate-400 text-[11px] block">Ideal for</span>
                  <strong className="text-white font-bold text-xs leading-tight block mt-0.5">
                    Working professionals
                  </strong>
                </div>

                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-xs">
                  <span className="text-slate-400 text-[11px] block">Research focus</span>
                  <strong className="text-white font-bold text-xs leading-tight block mt-0.5">
                    Applied business
                  </strong>
                </div>
              </motion.div>

              {/* Footnote from PDF Page 1 */}
              <motion.p
                variants={fadeUp}
                className="mt-2.5 text-[11px] text-slate-300/80 italic max-w-xl leading-relaxed"
              >
                Program duration, delivery mode, eligibility and awarding institution are subject to the selected
                university&apos;s published requirements.
              </motion.p>

              {/* Primary & Secondary CTAs */}
              <motion.div
                variants={fadeUp}
                className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto"
              >
                <Button
                  href="#program-overview"
                  variant="primary"
                  size="lg"
                  trailingIcon={<ArrowRight className="h-4 w-4" />}
                  className="font-extrabold shadow-xl hover:shadow-2xl"
                >
                  Explore DBA admission
                </Button>

                <Button
                  type="button"
                  onClick={() => setIsEnquiryOpen(true)}
                  variant="outline-light"
                  size="lg"
                  trailingIcon={<FileText className="h-4 w-4" />}
                  className="font-bold border-white/30 hover:border-[#DCE3FF] text-white cursor-pointer"
                >
                  Request program brochure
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
                      src="/assets/images/programs/dba-program-hero.jpg"
                      alt="Doctor of Business Administration (DBA) at CademyX"
                      fill
                      priority
                      fetchPriority="high"
                      sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 1024px) 448px, 460px"
                      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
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
                      Professional Doctorate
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
            {/* LEFT SIDEBAR (lg:col-span-4) — STATIC (No sticky/fixed)             */}
            {/* =================================================================== */}
            <aside className="lg:col-span-4 order-2 lg:order-1">
              <h2 className="sr-only">DBA Programme Overview &amp; Advisory Summary</h2>
              <div className="space-y-6">
                {/* 1. DBA At a Glance Factsheet Card */}
                <div className="p-6 sm:p-7 rounded-3xl bg-white border border-[#DCE3FF] shadow-lg relative overflow-hidden group">
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#101F70] via-[#182A9A] to-[#101F70]" />

                  <h3 className="text-base sm:text-lg font-bold text-[#101F70] pb-3 border-b border-[#DCE3FF] mb-4 flex items-center justify-between">
                    <span>DBA Programme Overview</span>
                    <Sparkles className="w-4 h-4 text-[#182A9A]" />
                  </h3>

                  <dl className="space-y-4 text-sm">
                    <div>
                      <dt className="text-xs font-semibold text-[#6573A8] uppercase tracking-wider">
                        Academic level
                      </dt>
                      <dd className="font-bold text-[#101F70] mt-0.5">Professional doctorate</dd>
                    </div>

                    <div>
                      <dt className="text-xs font-semibold text-[#6573A8] uppercase tracking-wider">
                        Study approach
                      </dt>
                      <dd className="font-bold text-[#101F70] mt-0.5">Research-led</dd>
                    </div>

                    <div>
                      <dt className="text-xs font-semibold text-[#6573A8] uppercase tracking-wider">
                        Ideal for
                      </dt>
                      <dd className="font-bold text-[#101F70] mt-0.5">Working professionals</dd>
                    </div>

                    <div>
                      <dt className="text-xs font-semibold text-[#6573A8] uppercase tracking-wider">
                        Research focus
                      </dt>
                      <dd className="font-bold text-[#101F70] mt-0.5">Applied business</dd>
                    </div>

                    <div>
                      <dt className="text-xs font-semibold text-[#6573A8] uppercase tracking-wider">
                        Duration &amp; Delivery
                      </dt>
                      <dd className="font-medium text-[#26345C] mt-0.5 text-xs leading-relaxed">
                        Program duration, delivery mode, eligibility and awarding institution are subject to the
                        selected university&apos;s published requirements.
                      </dd>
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
                      Request program brochure
                    </Button>

                    <Button
                      href="/schedule-a-consultation"
                      variant="outline"
                      size="md"
                      className="w-full font-bold text-[#101F70] border-[#DCE3FF] hover:border-[#182A9A] justify-center"
                    >
                      Book your academic consultation
                    </Button>
                  </div>
                </div>

                {/* 2. The Cademyx Commitment Card (PDF Page 8) */}
                <div className="p-6 rounded-2xl bg-[#F3F5FF] border border-[#DCE3FF] text-sm shadow-xs space-y-3">
                  <div className="flex items-center gap-2 text-[#101F70] font-bold">
                    <ShieldCheck className="h-4 w-4 text-[#182A9A]" />
                    <span className="text-sm font-bold">The Cademyx commitment</span>
                  </div>
                  <p className="text-xs text-[#26345C] leading-relaxed">
                    We help you navigate your academic pathway with informed decisions, transparent communication and
                    structured guidance. Cademyx provides guidance and coordination; admission decisions, academic
                    supervision, assessment and degree conferment remain with the awarding university.
                  </p>
                </div>

                {/* 3. Structured Approach Quick List (PDF Pages 7–8) */}
                <div className="p-6 rounded-2xl bg-white border border-[#DCE3FF] text-sm shadow-xs space-y-3">
                  <div className="flex items-center gap-2 text-[#101F70] font-bold">
                    <FileCheck2 className="h-4 w-4 text-[#182A9A]" />
                    <span className="text-sm font-bold">The Cademyx approach</span>
                  </div>
                  <ul className="space-y-2 text-xs text-[#26345C] pt-1">
                    <li className="flex items-start gap-2">
                      <span className="text-[#182A9A] font-bold">1.</span>
                      <span>Academic profile assessment</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#182A9A] font-bold">2.</span>
                      <span>University and program mapping</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#182A9A] font-bold">3.</span>
                      <span>Application and documentation guidance</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#182A9A] font-bold">4.</span>
                      <span>Admission coordination</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#182A9A] font-bold">5.</span>
                      <span>Academic journey support</span>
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
              {/* Section 1: Academic overview (PDF Page 2)                         */}
              {/* ----------------------------------------------------------------- */}
              <section id="program-overview" aria-labelledby="dba-overview-heading">
                <div className="inline-flex items-center gap-2 mb-3">
                  <BookOpen className="w-4 h-4 text-[#182A9A]" />
                  <span className="text-xs font-bold uppercase tracking-widest text-[#182A9A]">
                    Academic overview
                  </span>
                </div>
                <h2
                  id="dba-overview-heading"
                  className="text-2xl sm:text-3xl font-extrabold text-[#101F70] tracking-tight mb-4"
                >
                  Redefining leadership through applied research
                </h2>
                <div className="prose prose-slate max-w-none text-base sm:text-lg text-[#26345C] leading-relaxed space-y-4">
                  <p>
                    The Doctor of Business Administration (DBA) is a professional doctoral qualification for experienced
                    business leaders, executives, entrepreneurs and management professionals who want to explore
                    complex organisational challenges through advanced research.
                  </p>
                  <p className="text-sm sm:text-base text-[#6573A8]">
                    Unlike traditional management education, the DBA connects academic research with real-world
                    business environments. It encourages professionals to investigate strategic challenges, evaluate
                    management practices and develop evidence-based solutions that can contribute to organisational
                    and industry advancement.
                  </p>
                  <p className="text-sm sm:text-base text-[#26345C] font-medium">
                    At Cademyx, prospective candidates receive structured academic guidance to understand program
                    requirements, evaluate suitable university pathways and navigate the application process.
                  </p>
                </div>
              </section>

              {/* ----------------------------------------------------------------- */}
              {/* Section 2: Candidate profile (PDF Pages 2–3)                      */}
              {/* ----------------------------------------------------------------- */}
              <section aria-labelledby="dba-candidate-profile-heading" className="pt-2">
                <div className="inline-flex items-center gap-2 mb-3">
                  <Users className="w-4 h-4 text-[#182A9A]" />
                  <span className="text-xs font-bold uppercase tracking-widest text-[#182A9A]">
                    Candidate profile
                  </span>
                </div>
                <h2
                  id="dba-candidate-profile-heading"
                  className="text-2xl sm:text-3xl font-extrabold text-[#101F70] tracking-tight mb-2"
                >
                  Designed for professionals who think beyond management
                </h2>
                <p className="text-sm sm:text-base text-[#26345C] mb-6 leading-relaxed">
                  The DBA pathway may suit professionals who want to combine practical experience with advanced
                  business research.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-5 rounded-2xl bg-[#F3F5FF] border border-[#DCE3FF] hover:border-[#182A9A] transition-all">
                    <h3 className="text-sm sm:text-base font-bold text-[#101F70] mb-1.5">
                      Corporate executives
                    </h3>
                    <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                      Senior managers, directors and business decision-makers seeking advanced strategic insight.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#F3F5FF] border border-[#DCE3FF] hover:border-[#182A9A] transition-all">
                    <h3 className="text-sm sm:text-base font-bold text-[#101F70] mb-1.5">
                      Entrepreneurs and founders
                    </h3>
                    <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                      Business owners interested in researching growth, innovation and organisational performance.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#F3F5FF] border border-[#DCE3FF] hover:border-[#182A9A] transition-all">
                    <h3 className="text-sm sm:text-base font-bold text-[#101F70] mb-1.5">
                      Management consultants
                    </h3>
                    <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                      Consultants aiming to strengthen their research capabilities and advisory expertise.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#F3F5FF] border border-[#DCE3FF] hover:border-[#182A9A] transition-all">
                    <h3 className="text-sm sm:text-base font-bold text-[#101F70] mb-1.5">
                      Academicians and researchers
                    </h3>
                    <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                      Educators and researchers interested in advanced business and management scholarship.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#F3F5FF] border border-[#DCE3FF] hover:border-[#182A9A] transition-all">
                    <h3 className="text-sm sm:text-base font-bold text-[#101F70] mb-1.5">
                      Industry professionals
                    </h3>
                    <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                      Experienced specialists exploring operational excellence and industry transformation.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#F3F5FF] border border-[#DCE3FF] hover:border-[#182A9A] transition-all">
                    <h3 className="text-sm sm:text-base font-bold text-[#101F70] mb-1.5">
                      Public and institutional leaders
                    </h3>
                    <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                      Professionals studying governance, institutional strategy and organisational development.
                    </p>
                  </div>
                </div>
              </section>

              {/* ----------------------------------------------------------------- */}
              {/* Section 3: Value proposition (PDF Pages 3–4)                      */}
              {/* ----------------------------------------------------------------- */}
              <section aria-labelledby="dba-value-proposition-heading" className="pt-2">
                <div className="inline-flex items-center gap-2 mb-3">
                  <Award className="w-4 h-4 text-[#182A9A]" />
                  <span className="text-xs font-bold uppercase tracking-widest text-[#182A9A]">
                    Value proposition
                  </span>
                </div>
                <h2
                  id="dba-value-proposition-heading"
                  className="text-2xl sm:text-3xl font-extrabold text-[#101F70] tracking-tight mb-6"
                >
                  Turn professional experience into research-driven expertise
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-5 rounded-2xl bg-white border border-[#DCE3FF] hover:border-[#182A9A] hover:shadow-xs transition-all">
                    <h3 className="text-sm sm:text-base font-bold text-[#101F70] mb-1.5">
                      Advanced business knowledge
                    </h3>
                    <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                      Explore advanced theories and frameworks in management and organisational strategy.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-white border border-[#DCE3FF] hover:border-[#182A9A] hover:shadow-xs transition-all">
                    <h3 className="text-sm sm:text-base font-bold text-[#101F70] mb-1.5">
                      Strategic leadership
                    </h3>
                    <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                      Strengthen your ability to evaluate complex business decisions.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-white border border-[#DCE3FF] hover:border-[#182A9A] hover:shadow-xs transition-all">
                    <h3 className="text-sm sm:text-base font-bold text-[#101F70] mb-1.5">
                      Applied research
                    </h3>
                    <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                      Investigate real-world business challenges through structured research.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-white border border-[#DCE3FF] hover:border-[#182A9A] hover:shadow-xs transition-all">
                    <h3 className="text-sm sm:text-base font-bold text-[#101F70] mb-1.5">
                      Organisational impact
                    </h3>
                    <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                      Develop evidence-based recommendations for business improvement.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-white border border-[#DCE3FF] hover:border-[#182A9A] hover:shadow-xs transition-all">
                    <h3 className="text-sm sm:text-base font-bold text-[#101F70] mb-1.5">
                      Academic development
                    </h3>
                    <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                      Build research, analytical and scholarly communication capabilities.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-white border border-[#DCE3FF] hover:border-[#182A9A] hover:shadow-xs transition-all">
                    <h3 className="text-sm sm:text-base font-bold text-[#101F70] mb-1.5">
                      Professional advancement
                    </h3>
                    <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                      Strengthen your academic and professional profile through doctoral-level study.
                    </p>
                  </div>
                </div>
              </section>

              {/* ----------------------------------------------------------------- */}
              {/* Section 4: Areas of research (PDF Pages 4–5)                      */}
              {/* ----------------------------------------------------------------- */}
              <section aria-labelledby="dba-areas-heading" className="pt-2">
                <div className="inline-flex items-center gap-2 mb-3">
                  <Layers className="w-4 h-4 text-[#182A9A]" />
                  <span className="text-xs font-bold uppercase tracking-widest text-[#182A9A]">
                    Areas of research
                  </span>
                </div>
                <h2
                  id="dba-areas-heading"
                  className="text-2xl sm:text-3xl font-extrabold text-[#101F70] tracking-tight mb-2"
                >
                  Choose your business research direction
                </h2>
                <p className="text-sm sm:text-base text-[#26345C] mb-6 leading-relaxed">
                  Your professional experience can become the foundation for a meaningful doctoral research journey.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-5 rounded-2xl bg-[#F3F5FF] border border-[#DCE3FF] hover:border-[#182A9A] transition-all">
                    <h3 className="text-sm sm:text-base font-bold text-[#101F70] mb-1.5">
                      Strategic management
                    </h3>
                    <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                      Corporate strategy, competitive advantage and organisational performance.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#F3F5FF] border border-[#DCE3FF] hover:border-[#182A9A] transition-all">
                    <h3 className="text-sm sm:text-base font-bold text-[#101F70] mb-1.5">
                      Business analytics
                    </h3>
                    <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                      Data-driven decisions, business intelligence and predictive analysis.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#F3F5FF] border border-[#DCE3FF] hover:border-[#182A9A] transition-all">
                    <h3 className="text-sm sm:text-base font-bold text-[#101F70] mb-1.5">
                      Human resource management
                    </h3>
                    <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                      Organisational behaviour, talent strategy and workforce development.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#F3F5FF] border border-[#DCE3FF] hover:border-[#182A9A] transition-all">
                    <h3 className="text-sm sm:text-base font-bold text-[#101F70] mb-1.5">
                      Finance and investment management
                    </h3>
                    <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                      Financial strategy, investment decisions and risk management.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#F3F5FF] border border-[#DCE3FF] hover:border-[#182A9A] transition-all">
                    <h3 className="text-sm sm:text-base font-bold text-[#101F70] mb-1.5">
                      Digital transformation
                    </h3>
                    <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                      Business innovation, technology adoption and digital strategy.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#F3F5FF] border border-[#DCE3FF] hover:border-[#182A9A] transition-all">
                    <h3 className="text-sm sm:text-base font-bold text-[#101F70] mb-1.5">
                      Marketing management
                    </h3>
                    <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                      Consumer behaviour, brand strategy and market development.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#F3F5FF] border border-[#DCE3FF] hover:border-[#182A9A] transition-all">
                    <h3 className="text-sm sm:text-base font-bold text-[#101F70] mb-1.5">
                      Operations and supply chain
                    </h3>
                    <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                      Operational efficiency, process innovation and supply chain strategy.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#F3F5FF] border border-[#DCE3FF] hover:border-[#182A9A] transition-all">
                    <h3 className="text-sm sm:text-base font-bold text-[#101F70] mb-1.5">
                      Entrepreneurship and innovation
                    </h3>
                    <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                      Business development, venture growth and innovation management.
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-xs sm:text-sm text-[#6573A8] italic">
                  Specialisations are indicative research areas. Availability depends on the selected university and
                  its approved DBA curriculum.
                </p>
              </section>

              {/* ----------------------------------------------------------------- */}
              {/* Section 5: Academic pathways (DBA vs PhD Comparison Table)        */}
              {/* ----------------------------------------------------------------- */}
              <section aria-labelledby="dba-vs-phd-heading" className="pt-2">
                <div className="inline-flex items-center gap-2 mb-3">
                  <Scale className="w-4 h-4 text-[#182A9A]" />
                  <span className="text-xs font-bold uppercase tracking-widest text-[#182A9A]">
                    Academic pathways
                  </span>
                </div>
                <h2
                  id="dba-vs-phd-heading"
                  className="text-2xl sm:text-3xl font-extrabold text-[#101F70] tracking-tight mb-6"
                >
                  DBA or PhD: which doctoral pathway fits your goals?
                </h2>

                <div className="rounded-2xl border border-[#DCE3FF] bg-white shadow-xs overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-[#F3F5FF] border-b border-[#DCE3FF]">
                          <th scope="col" className="py-3.5 px-4 sm:px-5 text-xs font-bold uppercase tracking-wider text-[#6573A8]">
                            Comparison Dimension
                          </th>
                          <th scope="col" className="py-3.5 px-4 sm:px-5 text-xs sm:text-sm font-extrabold text-[#101F70]">
                            DBA
                          </th>
                          <th scope="col" className="py-3.5 px-4 sm:px-5 text-xs sm:text-sm font-extrabold text-[#101F70]">
                            PhD
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#DCE3FF] text-xs sm:text-sm">
                        <tr>
                          <th scope="row" className="py-3.5 px-4 sm:px-5 font-bold text-[#101F70] align-top">
                            Primary focus
                          </th>
                          <td className="py-3.5 px-4 sm:px-5 text-[#26345C] align-top">
                            Applied business research
                          </td>
                          <td className="py-3.5 px-4 sm:px-5 text-[#26345C] align-top">
                            Original academic research
                          </td>
                        </tr>
                        <tr>
                          <th scope="row" className="py-3.5 px-4 sm:px-5 font-bold text-[#101F70] align-top">
                            Orientation
                          </th>
                          <td className="py-3.5 px-4 sm:px-5 text-[#26345C] align-top">
                            Professional
                          </td>
                          <td className="py-3.5 px-4 sm:px-5 text-[#26345C] align-top">
                            Academic
                          </td>
                        </tr>
                        <tr>
                          <th scope="row" className="py-3.5 px-4 sm:px-5 font-bold text-[#101F70] align-top">
                            Research context
                          </th>
                          <td className="py-3.5 px-4 sm:px-5 text-[#26345C] align-top">
                            Business and organisations
                          </td>
                          <td className="py-3.5 px-4 sm:px-5 text-[#26345C] align-top">
                            Academic and disciplinary
                          </td>
                        </tr>
                        <tr>
                          <th scope="row" className="py-3.5 px-4 sm:px-5 font-bold text-[#101F70] align-top">
                            Typical audience
                          </th>
                          <td className="py-3.5 px-4 sm:px-5 text-[#26345C] align-top">
                            Executives and managers
                          </td>
                          <td className="py-3.5 px-4 sm:px-5 text-[#26345C] align-top">
                            Researchers and scholars
                          </td>
                        </tr>
                        <tr>
                          <th scope="row" className="py-3.5 px-4 sm:px-5 font-bold text-[#101F70] align-top">
                            Main objective
                          </th>
                          <td className="py-3.5 px-4 sm:px-5 text-[#26345C] align-top">
                            Address practical business problems
                          </td>
                          <td className="py-3.5 px-4 sm:px-5 text-[#26345C] align-top">
                            Contribute original scholarly knowledge
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <p className="mt-4 text-xs sm:text-sm text-[#6573A8] italic">
                  Both are doctoral-level pathways, but their research purposes and intended applications differ. Exact
                  academic requirements are determined by each university.
                </p>
              </section>

              {/* ----------------------------------------------------------------- */}
              {/* Section 6: Academic framework (PDF Pages 6–7)                     */}
              {/* ----------------------------------------------------------------- */}
              <section aria-labelledby="dba-framework-heading" className="pt-2">
                <div className="inline-flex items-center gap-2 mb-3">
                  <Sparkles className="w-4 h-4 text-[#182A9A]" />
                  <span className="text-xs font-bold uppercase tracking-widest text-[#182A9A]">
                    Academic framework
                  </span>
                </div>
                <h2
                  id="dba-framework-heading"
                  className="text-2xl sm:text-3xl font-extrabold text-[#101F70] tracking-tight mb-2"
                >
                  A structured journey from business knowledge to doctoral research
                </h2>
                <p className="text-sm sm:text-base text-[#26345C] mb-6 leading-relaxed">
                  Curriculum and research requirements depend on the awarding university. A typical DBA framework may
                  include:
                </p>

                <div className="space-y-3.5">
                  <div className="p-5 rounded-2xl bg-white border border-[#DCE3FF] shadow-2xs relative overflow-hidden group hover:border-[#182A9A] transition-all">
                    <div className="flex items-start gap-4">
                      <div className="text-2xl font-black text-[#182A9A]/30 group-hover:text-[#182A9A] transition-colors font-mono shrink-0">
                        01
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-base font-bold text-[#101F70]">
                          Advanced business and management
                        </h3>
                        <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                          Strategic management, organisational theory, leadership and corporate governance.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl bg-white border border-[#DCE3FF] shadow-2xs relative overflow-hidden group hover:border-[#182A9A] transition-all">
                    <div className="flex items-start gap-4">
                      <div className="text-2xl font-black text-[#182A9A]/30 group-hover:text-[#182A9A] transition-colors font-mono shrink-0">
                        02
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-base font-bold text-[#101F70]">Research methodology</h3>
                        <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                          Research design, quantitative methods, qualitative methods and academic research ethics.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl bg-white border border-[#DCE3FF] shadow-2xs relative overflow-hidden group hover:border-[#182A9A] transition-all">
                    <div className="flex items-start gap-4">
                      <div className="text-2xl font-black text-[#182A9A]/30 group-hover:text-[#182A9A] transition-colors font-mono shrink-0">
                        03
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-base font-bold text-[#101F70]">Applied business analysis</h3>
                        <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                          Business problem identification, data interpretation and evidence-based decision-making.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl bg-white border border-[#DCE3FF] shadow-2xs relative overflow-hidden group hover:border-[#182A9A] transition-all">
                    <div className="flex items-start gap-4">
                      <div className="text-2xl font-black text-[#182A9A]/30 group-hover:text-[#182A9A] transition-colors font-mono shrink-0">
                        04
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-base font-bold text-[#101F70]">Doctoral research development</h3>
                        <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                          Research proposal, literature review, research execution and scholarly writing.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl bg-white border border-[#DCE3FF] shadow-2xs relative overflow-hidden group hover:border-[#182A9A] transition-all">
                    <div className="flex items-start gap-4">
                      <div className="text-2xl font-black text-[#182A9A]/30 group-hover:text-[#182A9A] transition-colors font-mono shrink-0">
                        05
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-base font-bold text-[#101F70]">
                          Dissertation and academic evaluation
                        </h3>
                        <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                          Dissertation development, academic review, revisions and defence or viva where required.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* ----------------------------------------------------------------- */}
              {/* Section 7: Expected development (PDF Page 7)                      */}
              {/* ----------------------------------------------------------------- */}
              <section aria-labelledby="dba-development-heading" className="pt-2">
                <div className="inline-flex items-center gap-2 mb-3">
                  <CheckCircle2 className="w-4 h-4 text-[#182A9A]" />
                  <span className="text-xs font-bold uppercase tracking-widest text-[#182A9A]">
                    Expected development
                  </span>
                </div>
                <h2
                  id="dba-development-heading"
                  className="text-2xl sm:text-3xl font-extrabold text-[#101F70] tracking-tight mb-2"
                >
                  What you develop through a DBA
                </h2>
                <p className="text-sm sm:text-base text-[#26345C] mb-6 leading-relaxed">
                  By completing the applicable academic and research requirements, DBA candidates may develop the
                  ability to:
                </p>

                <div className="rounded-2xl bg-white border border-[#DCE3FF] shadow-2xs overflow-hidden divide-y divide-[#DCE3FF]">
                  {[
                    'Evaluate complex organisational and management challenges',
                    'Apply advanced research methodologies to business problems',
                    'Formulate strategic recommendations using credible evidence',
                    'Analyse leadership, governance and organisational performance',
                    'Communicate research findings through academic and professional channels',
                    'Contribute practical insights to business and management knowledge',
                  ].map((item) => (
                    <div key={item} className="px-5 py-3.5 flex items-center gap-3">
                      <CheckCircle2 className="w-4 h-4 text-[#182A9A] shrink-0" />
                      <span className="text-xs sm:text-sm font-medium text-[#101F70]">{item}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* ----------------------------------------------------------------- */}
              {/* Section 8: The Cademyx approach (PDF Pages 7–8)                   */}
              {/* ----------------------------------------------------------------- */}
              <section aria-labelledby="dba-approach-heading" className="pt-2">
                <div className="inline-flex items-center gap-2 mb-3">
                  <Compass className="w-4 h-4 text-[#182A9A]" />
                  <span className="text-xs font-bold uppercase tracking-widest text-[#182A9A]">
                    The Cademyx approach
                  </span>
                </div>
                <h2
                  id="dba-approach-heading"
                  className="text-2xl sm:text-3xl font-extrabold text-[#101F70] tracking-tight mb-6"
                >
                  Your academic journey, structured with clarity
                </h2>

                <div className="space-y-3.5">
                  <div className="p-5 rounded-2xl bg-white border border-[#DCE3FF] shadow-2xs relative overflow-hidden group hover:border-[#182A9A] transition-all">
                    <div className="flex items-start gap-4">
                      <div className="text-2xl font-black text-[#182A9A]/30 group-hover:text-[#182A9A] transition-colors font-mono shrink-0">
                        01
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-base font-bold text-[#101F70]">Academic profile assessment</h3>
                        <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                          Review your education, professional experience and academic objectives.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl bg-white border border-[#DCE3FF] shadow-2xs relative overflow-hidden group hover:border-[#182A9A] transition-all">
                    <div className="flex items-start gap-4">
                      <div className="text-2xl font-black text-[#182A9A]/30 group-hover:text-[#182A9A] transition-colors font-mono shrink-0">
                        02
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-base font-bold text-[#101F70]">University and program mapping</h3>
                        <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                          Explore DBA programs by published eligibility, curriculum, delivery mode and institutional
                          requirements.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl bg-white border border-[#DCE3FF] shadow-2xs relative overflow-hidden group hover:border-[#182A9A] transition-all">
                    <div className="flex items-start gap-4">
                      <div className="text-2xl font-black text-[#182A9A]/30 group-hover:text-[#182A9A] transition-colors font-mono shrink-0">
                        03
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-base font-bold text-[#101F70]">
                          Application and documentation guidance
                        </h3>
                        <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                          Understand required documents and get help with the application process.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl bg-white border border-[#DCE3FF] shadow-2xs relative overflow-hidden group hover:border-[#182A9A] transition-all">
                    <div className="flex items-start gap-4">
                      <div className="text-2xl font-black text-[#182A9A]/30 group-hover:text-[#182A9A] transition-colors font-mono shrink-0">
                        04
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-base font-bold text-[#101F70]">Admission coordination</h3>
                        <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                          Navigate university communication, application updates and admission formalities.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl bg-white border border-[#DCE3FF] shadow-2xs relative overflow-hidden group hover:border-[#182A9A] transition-all">
                    <div className="flex items-start gap-4">
                      <div className="text-2xl font-black text-[#182A9A]/30 group-hover:text-[#182A9A] transition-colors font-mono shrink-0">
                        05
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-base font-bold text-[#101F70]">Academic journey support</h3>
                        <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                          Understand the academic requirements and support available, per the selected institution’s
                          arrangements.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* The Cademyx commitment callout */}
                <div className="mt-5 p-5 rounded-2xl bg-[#F3F5FF] border-l-4 border-[#182A9A] space-y-1.5">
                  <strong className="block text-sm font-bold text-[#101F70]">The Cademyx commitment</strong>
                  <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                    We help you navigate your academic pathway with informed decisions, transparent communication and
                    structured guidance. Cademyx provides guidance and coordination; admission decisions, academic
                    supervision, assessment and degree conferment remain with the awarding university.
                  </p>
                </div>
              </section>

              {/* ----------------------------------------------------------------- */}
              {/* Section 9: Professional development (PDF Pages 8–9)               */}
              {/* ----------------------------------------------------------------- */}
              <section aria-labelledby="dba-professional-dev-heading" className="pt-2">
                <div className="inline-flex items-center gap-2 mb-3">
                  <Briefcase className="w-4 h-4 text-[#182A9A]" />
                  <span className="text-xs font-bold uppercase tracking-widest text-[#182A9A]">
                    Professional development
                  </span>
                </div>
                <h2
                  id="dba-professional-dev-heading"
                  className="text-2xl sm:text-3xl font-extrabold text-[#101F70] tracking-tight mb-2"
                >
                  Where can a DBA take your professional journey?
                </h2>
                <p className="text-sm sm:text-base text-[#26345C] mb-6 leading-relaxed">
                  A DBA can build advanced business knowledge and research capabilities relevant to several professional
                  pathways.
                </p>

                <div className="p-6 rounded-2xl bg-[#F3F5FF] border border-[#DCE3FF] space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
                    <div className="p-4 rounded-xl bg-white border border-[#DCE3FF] shadow-2xs">
                      <strong className="block text-sm font-bold text-[#101F70] mb-1">
                        Executive leadership
                      </strong>
                      <span className="text-[#6573A8] leading-relaxed block">
                        CEO, COO, business director and senior leadership pathways.
                      </span>
                    </div>

                    <div className="p-4 rounded-xl bg-white border border-[#DCE3FF] shadow-2xs">
                      <strong className="block text-sm font-bold text-[#101F70] mb-1">
                        Business consulting
                      </strong>
                      <span className="text-[#6573A8] leading-relaxed block">
                        Strategic consulting and organisational advisory.
                      </span>
                    </div>

                    <div className="p-4 rounded-xl bg-white border border-[#DCE3FF] shadow-2xs">
                      <strong className="block text-sm font-bold text-[#101F70] mb-1">
                        Academic development
                      </strong>
                      <span className="text-[#6573A8] leading-relaxed block">
                        Teaching, research and academic contribution, subject to institutional requirements.
                      </span>
                    </div>

                    <div className="p-4 rounded-xl bg-white border border-[#DCE3FF] shadow-2xs">
                      <strong className="block text-sm font-bold text-[#101F70] mb-1">
                        Entrepreneurship
                      </strong>
                      <span className="text-[#6573A8] leading-relaxed block">
                        Business innovation, enterprise development and leadership.
                      </span>
                    </div>
                  </div>

                  <p className="text-[11px] sm:text-xs text-[#6573A8] italic pt-1 leading-relaxed border-t border-[#DCE3FF]/60">
                    Career outcomes are not guaranteed by completion of a DBA. They depend on professional experience,
                    institutional recognition and applicable employment requirements.
                  </p>
                </div>
              </section>

              {/* ----------------------------------------------------------------- */}
              {/* Section 10: Admission requirements & Documents (PDF Pages 9–10)   */}
              {/* ----------------------------------------------------------------- */}
              <section aria-labelledby="dba-admission-req-heading" className="pt-2 space-y-8">
                <div>
                  <div className="inline-flex items-center gap-2 mb-3">
                    <FileCheck2 className="w-4 h-4 text-[#182A9A]" />
                    <span className="text-xs font-bold uppercase tracking-widest text-[#182A9A]">
                      Admission requirements
                    </span>
                  </div>
                  <h2
                    id="dba-admission-req-heading"
                    className="text-2xl sm:text-3xl font-extrabold text-[#101F70] tracking-tight mb-2"
                  >
                    Who can apply for a DBA?
                  </h2>
                  <p className="text-sm sm:text-base text-[#26345C] mb-5 leading-relaxed">
                    Eligibility varies by university. Typical considerations include:
                  </p>

                  <div className="rounded-2xl bg-white border border-[#DCE3FF] shadow-2xs overflow-hidden divide-y divide-[#DCE3FF]">
                    {[
                      'A relevant master’s degree or equivalent qualification',
                      'Professional or managerial experience, where required',
                      'An appropriate academic background',
                      'A viable research interest or proposed research area',
                      'Supporting educational and professional documentation',
                      'English-language proficiency where applicable',
                    ].map((item) => (
                      <div key={item} className="px-5 py-3.5 flex items-center gap-3">
                        <CheckCircle2 className="w-4 h-4 text-[#182A9A] shrink-0" />
                        <span className="text-xs sm:text-sm font-medium text-[#101F70]">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#101F70] tracking-tight mb-4">
                    Documents commonly requested
                  </h3>

                  <div className="rounded-2xl bg-white border border-[#DCE3FF] shadow-2xs overflow-hidden divide-y divide-[#DCE3FF]">
                    {[
                      'Updated CV or professional résumé',
                      'Bachelor’s and master’s degree certificates',
                      'Academic transcripts',
                      'Government-issued identity document',
                      'Professional experience records',
                      'Research proposal or statement of interest, where required',
                    ].map((item) => (
                      <div key={item} className="px-5 py-3.5 flex items-center gap-3">
                        <FileText className="w-4 h-4 text-[#182A9A] shrink-0" />
                        <span className="text-xs sm:text-sm font-medium text-[#101F70]">{item}</span>
                      </div>
                    ))}
                  </div>

                  <p className="mt-3 text-xs sm:text-sm text-[#6573A8] italic">
                    The final document checklist is determined by the selected university.
                  </p>
                </div>
              </section>

              {/* ----------------------------------------------------------------- */}
              {/* Section 11: Academic integrity (PDF Pages 10–11)                  */}
              {/* ----------------------------------------------------------------- */}
              <section aria-labelledby="dba-integrity-heading" className="pt-2">
                <div className="inline-flex items-center gap-2 mb-3">
                  <ShieldCheck className="w-4 h-4 text-[#182A9A]" />
                  <span className="text-xs font-bold uppercase tracking-widest text-[#182A9A]">
                    Academic integrity
                  </span>
                </div>
                <h2
                  id="dba-integrity-heading"
                  className="text-2xl sm:text-3xl font-extrabold text-[#101F70] tracking-tight mb-2"
                >
                  An informed decision starts with transparency
                </h2>
                <p className="text-sm sm:text-base text-[#26345C] mb-6 leading-relaxed">
                  The Cademyx transparency standard.
                </p>

                <div className="p-6 sm:p-8 rounded-3xl bg-[#101F70] text-white border border-[#DCE3FF]/20 relative overflow-hidden space-y-5">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-[#182A9A]/20 rounded-full blur-3xl pointer-events-none" />

                  <div className="flex items-center gap-2 text-xs font-bold text-[#DCE3FF] uppercase tracking-wider">
                    <ShieldCheck className="w-4 h-4" />
                    <span>The Cademyx Transparency Standard</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                    <div className="p-4 rounded-xl bg-white/10 border border-white/15 backdrop-blur-xs">
                      <strong className="block text-sm font-bold text-[#DCE3FF] mb-1">
                        Institutional clarity
                      </strong>
                      <p className="text-xs text-slate-200 leading-relaxed">
                        The awarding university and its program details should be identified before enrolment.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-white/10 border border-white/15 backdrop-blur-xs">
                      <strong className="block text-sm font-bold text-[#DCE3FF] mb-1">
                        Academic requirements
                      </strong>
                      <p className="text-xs text-slate-200 leading-relaxed">
                        Coursework, research, dissertation and assessment requirements must be communicated accurately.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-white/10 border border-white/15 backdrop-blur-xs">
                      <strong className="block text-sm font-bold text-[#DCE3FF] mb-1">
                        Transparent documentation
                      </strong>
                      <p className="text-xs text-slate-200 leading-relaxed">
                        Program fees, applicable conditions and documentation requirements should be disclosed.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-white/10 border border-white/15 backdrop-blur-xs">
                      <strong className="block text-sm font-bold text-[#DCE3FF] mb-1">
                        Independent academic evaluation
                      </strong>
                      <p className="text-xs text-slate-200 leading-relaxed">
                        Admission, academic assessment and degree conferment remain the responsibility of the awarding
                        institution.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* ----------------------------------------------------------------- */}
              {/* Section 12: DBA program FAQs (PDF Pages 11–12)                    */}
              {/* ----------------------------------------------------------------- */}
              <section aria-labelledby="dba-faqs-heading" className="pt-2">
                <div className="flex items-center gap-2 mb-3">
                  <HelpCircle className="w-5 h-5 text-[#182A9A]" />
                  <span className="text-xs font-bold text-[#182A9A] uppercase tracking-wider">
                    DBA program FAQs
                  </span>
                </div>
                <h2
                  id="dba-faqs-heading"
                  className="text-2xl sm:text-3xl font-extrabold text-[#101F70] tracking-tight mb-6"
                >
                  Everything you need to know about the DBA
                </h2>
                <Accordion items={dbaFaqs} allowMultiple />
              </section>

              {/* ----------------------------------------------------------------- */}
              {/* Section 13: Final CTA Banner (PDF Page 12)                        */}
              {/* ----------------------------------------------------------------- */}
              <section
                aria-label="DBA Consultation Banner"
                className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-[#101F70] via-[#0D1959] to-[#101F70] text-white border border-[#DCE3FF]/20 shadow-xl relative overflow-hidden"
              >
                <div className="absolute -top-12 -right-12 w-64 h-64 bg-[#182A9A]/20 rounded-full blur-3xl pointer-events-none" />
                <div className="relative z-10 max-w-2xl space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-bold text-[#DCE3FF]">
                    <Sparkles className="w-3.5 h-3.5 text-[#DCE3FF]" />
                    <span>Your next academic chapter</span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight">
                    Your experience has a story. Let research give it direction.
                  </h2>

                  <p className="text-sm sm:text-base text-[#DCE3FF]/90 leading-relaxed font-normal">
                    Take the next step towards a doctoral academic journey built around your professional experience,
                    research interests and long-term ambitions.
                  </p>

                  <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <Button
                      href="/schedule-a-consultation"
                      variant="primary"
                      size="lg"
                      trailingIcon={<Calendar className="h-4 w-4" />}
                      className="font-extrabold shadow-xl hover:shadow-2xl"
                    >
                      Book your academic consultation
                    </Button>

                    <Button
                      type="button"
                      onClick={() => setIsEnquiryOpen(true)}
                      variant="outline-light"
                      size="lg"
                      trailingIcon={<FileText className="h-4 w-4" />}
                      className="font-bold border-white/30 hover:border-[#DCE3FF] text-white cursor-pointer"
                    >
                      Request program brochure
                    </Button>
                  </div>

                  <div className="pt-4 border-t border-white/15">
                    <p className="text-xs font-semibold italic text-[#DCE3FF] tracking-wide">
                      Cademyx · We Setup the Academic Matrix of Your True Aim.
                    </p>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </Container>
      </div>

      {/* Working Enquiry Modal for DBA Program Brochure / Enquiry */}
      <EnquiryModal
        isOpen={isEnquiryOpen}
        onClose={handleCloseEnquiry}
        initialCategory="Doctorate"
        initialProgramSlug={program.slug}
        title="Request DBA Program Brochure"
        subtitle="Connect with our academic advisory team to explore suitable DBA university pathways, eligibility and application requirements."
      />
    </article>
  );
};
