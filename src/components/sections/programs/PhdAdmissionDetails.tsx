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

export interface PhdAdmissionDetailsProps {
  program: Program;
}

const phdFaqs: FAQItem[] = [
  {
    id: 'phd-faq-1',
    question: 'What is a PhD (Doctor of Philosophy)?',
    answer:
      'A Doctor of Philosophy (PhD) is the highest level of academic research within a discipline. It involves developing specialised knowledge, investigating meaningful research questions and contributing original insights to an established body of knowledge.',
  },
  {
    id: 'phd-faq-2',
    question: 'What are the eligibility requirements for PhD admission?',
    answer:
      'Eligibility generally requires a relevant Master’s degree or other qualification accepted under the university’s regulations. Entrance examinations or research experience may apply, and admission requirements differ between universities and programmes.',
  },
  {
    id: 'phd-faq-3',
    question: 'Can working professionals pursue a PhD?',
    answer:
      'Yes. Working professionals, industry experts, academicians, corporate leaders, and science and technology professionals may consider a PhD programme, subject to the selected university’s eligibility criteria, programme structure and research requirements.',
  },
  {
    id: 'phd-faq-4',
    question: 'How long does it take to complete a PhD?',
    answer:
      'The duration of a PhD is determined by the awarding university and its approved programme structure. Structure, sequence, supervision and assessment timelines vary by institution.',
  },
  {
    id: 'phd-faq-5',
    question: 'Can I pursue a PhD in a different discipline from my Master’s degree?',
    answer:
      'Cross-disciplinary eligibility, specialisations and availability depend on the selected university and its approved doctoral offerings. Candidates must meet the admission criteria established by the respective university.',
  },
  {
    id: 'phd-faq-6',
    question: 'What documents are required for PhD admission?',
    answer:
      'Required documents vary by university and programme. Preparation typically includes academic credentials and background documentation, a statement of purpose, and a research proposal where required.',
  },
  {
    id: 'phd-faq-7',
    question: 'What is a research proposal, and why is it important?',
    answer:
      'A research proposal establishes your research direction, defines a meaningful research question, identifies knowledge gaps and outlines the conceptual foundation and methodology for university evaluation.',
  },
  {
    id: 'phd-faq-8',
    question: 'Does Cademyx award PhD degrees?',
    answer:
      'No. Cademyx is an advisory provider and does not award degrees. A PhD is awarded only by the university or authorised degree-awarding institution after you complete its prescribed requirements.',
  },
  {
    id: 'phd-faq-9',
    question: 'Does Cademyx guarantee PhD admission?',
    answer:
      'No. Cademyx provides structured academic advisory, application preparation and coordination, but does not guarantee admission. All admission decisions, registration, supervision, evaluation and conferment remain exclusively with the respective university.',
  },
  {
    id: 'phd-faq-10',
    question: 'Can I pursue a PhD while continuing my job?',
    answer:
      'Many working professionals and industry experts consider doctoral programmes alongside their careers; however, coursework, supervision, attendance and programme formats are determined by the respective awarding university.',
  },
];

export const PhdAdmissionDetails: React.FC<PhdAdmissionDetailsProps> = ({ program }) => {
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
      {/* 1. CADEMYX HERO SECTION (PhD Admission PDF Content)                       */}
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
              { label: 'PhD Admission Program' },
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
                  <span>Academic doctoral pathway</span>
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-slate-200 border border-white/20">
                  Doctor of Philosophy (PhD)
                </span>
              </motion.div>

              {/* Program Title (H1) */}
              <motion.h1
                variants={fadeUp}
                className="hero-headline text-white font-extrabold tracking-tight leading-[1.12]"
              >
                PhD Admission &amp; Research Advisory
              </motion.h1>

              {/* Lead Subtitle */}
              <motion.p
                variants={fadeUp}
                className="mt-3 text-base sm:text-lg text-[#DCE3FF] font-semibold leading-relaxed max-w-xl"
              >
                Turn your research ambition into academic achievement.
              </motion.p>

              {/* Hero Paragraph */}
              <motion.p
                variants={fadeUp}
                className="mt-2.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed max-w-xl font-normal"
              >
                Explore doctoral opportunities aligned with your academic background, research interests and
                professional aspirations. Cademyx provides structured guidance through university selection, research
                proposal preparation, application documentation and admission coordination.
              </motion.p>

              {/* 5-Item Meta Chips from PDF Page 1 */}
              <motion.div
                variants={fadeUp}
                className="mt-5 pt-3.5 border-t border-white/15 grid grid-cols-2 sm:grid-cols-3 gap-3 w-full max-w-xl text-xs"
              >
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-xs">
                  <span className="text-slate-400 text-[11px] block">Academic category</span>
                  <strong className="text-white font-bold text-xs sm:text-sm block mt-0.5">
                    Doctoral programmes
                  </strong>
                </div>

                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-xs">
                  <span className="text-slate-400 text-[11px] block">Research focus</span>
                  <strong className="text-white font-bold text-xs leading-tight block mt-0.5">
                    Across diverse research disciplines
                  </strong>
                </div>

                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-xs">
                  <span className="text-slate-400 text-[11px] block">Duration</span>
                  <strong className="text-white font-bold text-xs leading-tight block mt-0.5">
                    As prescribed by the awarding university
                  </strong>
                </div>

                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-xs col-span-2 sm:col-span-2">
                  <span className="text-slate-400 text-[11px] block">Eligibility</span>
                  <strong className="text-white font-bold text-xs leading-tight block mt-0.5">
                    Generally a relevant postgraduate qualification, subject to university criteria
                  </strong>
                </div>

                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-xs col-span-2 sm:col-span-1">
                  <span className="text-slate-400 text-[11px] block">Advisory</span>
                  <strong className="text-white font-bold text-xs leading-tight block mt-0.5">
                    Personalised admission and research guidance
                  </strong>
                </div>
              </motion.div>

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
                  Explore PhD opportunities
                </Button>

                <Button
                  href="/schedule-a-consultation"
                  variant="outline-light"
                  size="lg"
                  trailingIcon={<Calendar className="h-4 w-4" />}
                  className="font-bold border-white/30 hover:border-[#DCE3FF] text-white"
                >
                  Schedule academic consultation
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
                      src="/assets/images/programs/phd-admission-hero.jpg"
                      alt="PhD Admission & Research Advisory at CademyX"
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
                      Doctorate Pathway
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
              <h2 className="sr-only">PhD Programme Factsheet &amp; Advisory Summary</h2>
              <div className="space-y-6">
                {/* 1. Factsheet Card from PDF Page 2 Table */}
                <div className="p-6 sm:p-7 rounded-3xl bg-white border border-[#DCE3FF] shadow-lg relative overflow-hidden group">
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#101F70] via-[#182A9A] to-[#101F70]" />

                  <h3 className="text-base sm:text-lg font-bold text-[#101F70] pb-3 border-b border-[#DCE3FF] mb-4 flex items-center justify-between">
                    <span>Programme Factsheet</span>
                    <Sparkles className="w-4 h-4 text-[#182A9A]" />
                  </h3>

                  <dl className="space-y-4 text-sm">
                    <div>
                      <dt className="text-xs font-semibold text-[#6573A8] uppercase tracking-wider">
                        Academic category
                      </dt>
                      <dd className="font-bold text-[#101F70] mt-0.5">Doctoral programmes</dd>
                    </div>

                    <div>
                      <dt className="text-xs font-semibold text-[#6573A8] uppercase tracking-wider">
                        Domain
                      </dt>
                      <dd className="font-bold text-[#101F70] mt-0.5">Across diverse research disciplines</dd>
                    </div>

                    <div>
                      <dt className="text-xs font-semibold text-[#6573A8] uppercase tracking-wider">
                        Programme type
                      </dt>
                      <dd className="font-bold text-[#101F70] mt-0.5">Doctor of Philosophy (PhD)</dd>
                    </div>

                    <div>
                      <dt className="text-xs font-semibold text-[#6573A8] uppercase tracking-wider">
                        Duration
                      </dt>
                      <dd className="font-medium text-[#26345C] mt-0.5 text-xs leading-relaxed">
                        Determined by the university and its approved programme structure
                      </dd>
                    </div>

                    <div>
                      <dt className="text-xs font-semibold text-[#6573A8] uppercase tracking-wider">
                        Eligibility
                      </dt>
                      <dd className="font-medium text-[#26345C] mt-0.5 text-xs leading-relaxed">
                        A relevant Master’s degree or other qualification accepted under the university’s regulations.
                        Entrance examinations or research experience may apply.
                      </dd>
                    </div>

                    <div>
                      <dt className="text-xs font-semibold text-[#6573A8] uppercase tracking-wider">
                        Admission
                      </dt>
                      <dd className="font-medium text-[#26345C] mt-0.5 text-xs leading-relaxed">
                        University-specific application, evaluation and selection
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
                      Enquire about PhD admission
                    </Button>

                    <Button
                      href="/schedule-a-consultation"
                      variant="outline"
                      size="md"
                      className="w-full font-bold text-[#101F70] border-[#DCE3FF] hover:border-[#182A9A] justify-center"
                    >
                      Schedule academic consultation
                    </Button>
                  </div>
                </div>

                {/* 2. Institutional Governance Card (PDF Page 9) */}
                <div className="p-6 rounded-2xl bg-[#F3F5FF] border border-[#DCE3FF] text-sm shadow-xs space-y-3">
                  <div className="flex items-center gap-2 text-[#101F70] font-bold">
                    <ShieldCheck className="h-4 w-4 text-[#182A9A]" />
                    <span className="text-sm font-bold">Academic Advisory Scope</span>
                  </div>
                  <p className="text-xs text-[#26345C] leading-relaxed">
                    All services are subject to the selected engagement and institutional requirements. Formal academic
                    supervision and research evaluation remain the responsibility of the university and its authorised
                    faculty.
                  </p>
                </div>

                {/* 3. Five-Stage Process Summary Card (PDF Page 7) */}
                <div className="p-6 rounded-2xl bg-white border border-[#DCE3FF] text-sm shadow-xs space-y-3">
                  <div className="flex items-center gap-2 text-[#101F70] font-bold">
                    <FileCheck2 className="h-4 w-4 text-[#182A9A]" />
                    <span className="text-sm font-bold">Your PhD admission journey</span>
                  </div>
                  <p className="text-xs text-[#6573A8] leading-relaxed">
                    Our five-stage advisory process helps you approach doctoral applications with a clear, informed
                    plan.
                  </p>
                  <ul className="space-y-2 text-xs text-[#26345C] pt-1">
                    <li className="flex items-start gap-2">
                      <span className="text-[#182A9A] font-bold">1.</span>
                      <span>Academic profile assessment</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#182A9A] font-bold">2.</span>
                      <span>University and programme identification</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#182A9A] font-bold">3.</span>
                      <span>Research interest and application preparation</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#182A9A] font-bold">4.</span>
                      <span>Submission and admission coordination</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#182A9A] font-bold">5.</span>
                      <span>University evaluation and enrolment</span>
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
              {/* Section 1: Advance your academic journey through doctoral research*/}
              {/* ----------------------------------------------------------------- */}
              <section id="program-overview" aria-labelledby="phd-overview-heading">
                <div className="inline-flex items-center gap-2 mb-3">
                  <BookOpen className="w-4 h-4 text-[#182A9A]" />
                  <span className="text-xs font-bold uppercase tracking-widest text-[#182A9A]">
                    Doctoral Research Pathway
                  </span>
                </div>
                <h2
                  id="phd-overview-heading"
                  className="text-2xl sm:text-3xl font-extrabold text-[#101F70] tracking-tight mb-4"
                >
                  Advance your academic journey through doctoral research
                </h2>
                <div className="prose prose-slate max-w-none text-base sm:text-lg text-[#26345C] leading-relaxed space-y-4">
                  <p>
                    A Doctor of Philosophy (PhD) is the highest level of academic research within a discipline. It
                    involves developing specialised knowledge, investigating meaningful research questions and
                    contributing original insights to an established body of knowledge.
                  </p>
                  <p className="text-sm sm:text-base text-[#6573A8]">
                    At Cademyx, we help aspiring doctoral researchers navigate PhD admissions and institutional
                    requirements through structured academic advisory and application support. That covers identifying
                    suitable universities and research specialisations, preparing application documents and
                    understanding admission procedures.
                  </p>
                  <p className="text-sm sm:text-base text-[#26345C] font-medium">
                    Our objective is to help you approach your doctoral journey with clarity, preparation and
                    confidence.
                  </p>
                </div>
              </section>

              {/* ----------------------------------------------------------------- */}
              {/* Section 2: Who should consider a PhD programme?                   */}
              {/* ----------------------------------------------------------------- */}
              <section aria-labelledby="phd-audience-heading" className="pt-2">
                <div className="inline-flex items-center gap-2 mb-3">
                  <Users className="w-4 h-4 text-[#182A9A]" />
                  <span className="text-xs font-bold uppercase tracking-widest text-[#182A9A]">
                    Candidate Profile
                  </span>
                </div>
                <h2
                  id="phd-audience-heading"
                  className="text-2xl sm:text-3xl font-extrabold text-[#101F70] tracking-tight mb-2"
                >
                  Who should consider a PhD programme?
                </h2>
                <p className="text-sm sm:text-base text-[#26345C] mb-6 leading-relaxed">
                  A PhD suits individuals with a strong commitment to advanced learning, independent investigation and
                  meaningful research contribution.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-5 rounded-2xl bg-[#F3F5FF] border border-[#DCE3FF] hover:border-[#182A9A] transition-all">
                    <h3 className="text-sm sm:text-base font-bold text-[#101F70] mb-1.5">
                      Working professionals and industry experts
                    </h3>
                    <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                      Experienced professionals who want to investigate industry challenges and contribute
                      research-driven solutions to their sectors.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#F3F5FF] border border-[#DCE3FF] hover:border-[#182A9A] transition-all">
                    <h3 className="text-sm sm:text-base font-bold text-[#101F70] mb-1.5">
                      Academicians and educators
                    </h3>
                    <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                      Lecturers, teachers and faculty members aspiring to strengthen their research credentials and
                      pursue advanced academic opportunities.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#F3F5FF] border border-[#DCE3FF] hover:border-[#182A9A] transition-all">
                    <h3 className="text-sm sm:text-base font-bold text-[#101F70] mb-1.5">
                      Aspiring researchers and scholars
                    </h3>
                    <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                      Individuals passionate about exploring research questions, identifying knowledge gaps and
                      developing original scholarship.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#F3F5FF] border border-[#DCE3FF] hover:border-[#182A9A] transition-all">
                    <h3 className="text-sm sm:text-base font-bold text-[#101F70] mb-1.5">
                      Corporate and business leaders
                    </h3>
                    <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                      Executives and entrepreneurs interested in applying advanced research methods to strategy,
                      innovation and business development.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#F3F5FF] border border-[#DCE3FF] hover:border-[#182A9A] transition-all">
                    <h3 className="text-sm sm:text-base font-bold text-[#101F70] mb-1.5">
                      Science and technology professionals
                    </h3>
                    <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                      Engineers, specialists and scientists interested in advanced investigation, emerging technologies
                      and interdisciplinary research.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#F3F5FF] border border-[#DCE3FF] hover:border-[#182A9A] transition-all">
                    <h3 className="text-sm sm:text-base font-bold text-[#101F70] mb-1.5">
                      Public policy and social research professionals
                    </h3>
                    <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                      Individuals interested in governance, economics, social development and research that serves
                      institutions and society.
                    </p>
                  </div>
                </div>
              </section>

              {/* ----------------------------------------------------------------- */}
              {/* Section 3: Explore doctoral research across diverse domains       */}
              {/* ----------------------------------------------------------------- */}
              <section aria-labelledby="phd-domains-heading" className="pt-2">
                <div className="inline-flex items-center gap-2 mb-3">
                  <Layers className="w-4 h-4 text-[#182A9A]" />
                  <span className="text-xs font-bold uppercase tracking-widest text-[#182A9A]">
                    Research Domains
                  </span>
                </div>
                <h2
                  id="phd-domains-heading"
                  className="text-2xl sm:text-3xl font-extrabold text-[#101F70] tracking-tight mb-2"
                >
                  Explore doctoral research across diverse domains
                </h2>
                <p className="text-sm sm:text-base text-[#26345C] mb-6 leading-relaxed">
                  Choose a research direction that fits your qualifications, professional experience and interests.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-5 rounded-2xl bg-white border border-[#DCE3FF] hover:border-[#182A9A] hover:shadow-xs transition-all">
                    <h3 className="text-sm sm:text-base font-bold text-[#101F70] mb-1.5">
                      Management and business administration
                    </h3>
                    <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                      Strategic management, marketing, finance, human resources, entrepreneurship, organisational
                      behaviour, international business.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-white border border-[#DCE3FF] hover:border-[#182A9A] hover:shadow-xs transition-all">
                    <h3 className="text-sm sm:text-base font-bold text-[#101F70] mb-1.5">
                      Education and educational studies
                    </h3>
                    <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                      Educational leadership, curriculum development, educational psychology, higher education, learning
                      innovation.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-white border border-[#DCE3FF] hover:border-[#182A9A] hover:shadow-xs transition-all">
                    <h3 className="text-sm sm:text-base font-bold text-[#101F70] mb-1.5">
                      Computer science and IT
                    </h3>
                    <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                      Artificial intelligence, machine learning, data science, cybersecurity, information systems,
                      emerging technologies.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-white border border-[#DCE3FF] hover:border-[#182A9A] hover:shadow-xs transition-all">
                    <h3 className="text-sm sm:text-base font-bold text-[#101F70] mb-1.5">
                      Engineering and applied sciences
                    </h3>
                    <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                      Mechanical, civil and electrical engineering, renewable energy, industrial innovation.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-white border border-[#DCE3FF] hover:border-[#182A9A] hover:shadow-xs transition-all">
                    <h3 className="text-sm sm:text-base font-bold text-[#101F70] mb-1.5">
                      Humanities and social sciences
                    </h3>
                    <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                      Psychology, sociology, political science, history, literature, cultural studies, social
                      development.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-white border border-[#DCE3FF] hover:border-[#182A9A] hover:shadow-xs transition-all">
                    <h3 className="text-sm sm:text-base font-bold text-[#101F70] mb-1.5">
                      Economics and commerce
                    </h3>
                    <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                      Financial economics, international trade, banking, accounting, business economics, economic
                      policy.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-white border border-[#DCE3FF] hover:border-[#182A9A] hover:shadow-xs transition-all">
                    <h3 className="text-sm sm:text-base font-bold text-[#101F70] mb-1.5">
                      Law and public administration
                    </h3>
                    <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                      Constitutional studies, corporate law, governance, public administration, regulatory studies,
                      institutional policy.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-white border border-[#DCE3FF] hover:border-[#182A9A] hover:shadow-xs transition-all">
                    <h3 className="text-sm sm:text-base font-bold text-[#101F70] mb-1.5">
                      Media and communication studies
                    </h3>
                    <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                      Mass communication, journalism, digital media, strategic communication, media research.
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-xs sm:text-sm text-[#6573A8] italic">
                  Specialisations, eligibility and availability depend on the selected university and its approved
                  doctoral offerings.
                </p>
              </section>

              {/* ----------------------------------------------------------------- */}
              {/* Section 4: Research competencies and academic milestones          */}
              {/* ----------------------------------------------------------------- */}
              <section aria-labelledby="phd-competencies-heading" className="pt-2">
                <div className="inline-flex items-center gap-2 mb-3">
                  <Award className="w-4 h-4 text-[#182A9A]" />
                  <span className="text-xs font-bold uppercase tracking-widest text-[#182A9A]">
                    Research Capabilities
                  </span>
                </div>
                <h2
                  id="phd-competencies-heading"
                  className="text-2xl sm:text-3xl font-extrabold text-[#101F70] tracking-tight mb-2"
                >
                  Research competencies and academic milestones
                </h2>
                <p className="text-sm sm:text-base text-[#26345C] mb-6 leading-relaxed">
                  A doctoral journey builds advanced research capability through institutionally prescribed coursework,
                  research activity and scholarly evaluation.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-5 rounded-2xl bg-[#F3F5FF] border border-[#DCE3FF] hover:border-[#182A9A] transition-all">
                    <h3 className="text-sm sm:text-base font-bold text-[#101F70] mb-1.5">
                      Research problem identification
                    </h3>
                    <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                      Developing a meaningful research question, identifying knowledge gaps and setting a clear
                      direction.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#F3F5FF] border border-[#DCE3FF] hover:border-[#182A9A] transition-all">
                    <h3 className="text-sm sm:text-base font-bold text-[#101F70] mb-1.5">
                      Literature review and critical analysis
                    </h3>
                    <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                      Examining scholarly literature, evaluating findings and spotting opportunities for original
                      investigation.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#F3F5FF] border border-[#DCE3FF] hover:border-[#182A9A] transition-all">
                    <h3 className="text-sm sm:text-base font-bold text-[#101F70] mb-1.5">
                      Research methodology and design
                    </h3>
                    <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                      Understanding qualitative, quantitative and mixed-method approaches and appropriate analytical
                      techniques.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#F3F5FF] border border-[#DCE3FF] hover:border-[#182A9A] transition-all">
                    <h3 className="text-sm sm:text-base font-bold text-[#101F70] mb-1.5">
                      Academic writing and scholarly communication
                    </h3>
                    <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                      Building skills in academic writing, research documentation, citation and scholarly presentation.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#F3F5FF] border border-[#DCE3FF] hover:border-[#182A9A] transition-all">
                    <h3 className="text-sm sm:text-base font-bold text-[#101F70] mb-1.5">
                      Data analysis and interpretation
                    </h3>
                    <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                      Applying suitable analytical methods, interpreting findings and drawing evidence-based
                      conclusions.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#F3F5FF] border border-[#DCE3FF] hover:border-[#182A9A] transition-all">
                    <h3 className="text-sm sm:text-base font-bold text-[#101F70] mb-1.5">
                      Research ethics and academic integrity
                    </h3>
                    <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                      Understanding responsible scholarship, plagiarism prevention and institutional research standards.
                    </p>
                  </div>
                </div>
              </section>

              {/* ----------------------------------------------------------------- */}
              {/* Section 5: Doctoral research framework                            */}
              {/* ----------------------------------------------------------------- */}
              <section aria-labelledby="phd-framework-heading" className="pt-2">
                <div className="inline-flex items-center gap-2 mb-3">
                  <Sparkles className="w-4 h-4 text-[#182A9A]" />
                  <span className="text-xs font-bold uppercase tracking-widest text-[#182A9A]">
                    Academic Development
                  </span>
                </div>
                <h2
                  id="phd-framework-heading"
                  className="text-2xl sm:text-3xl font-extrabold text-[#101F70] tracking-tight mb-2"
                >
                  Doctoral research framework
                </h2>
                <p className="text-sm sm:text-base text-[#26345C] mb-6 leading-relaxed">
                  The key areas of academic development in a PhD.
                </p>

                <div className="space-y-3.5">
                  <div className="p-5 rounded-2xl bg-white border border-[#DCE3FF] shadow-2xs relative overflow-hidden group hover:border-[#182A9A] transition-all">
                    <div className="flex items-start gap-4">
                      <div className="text-2xl font-black text-[#182A9A]/30 group-hover:text-[#182A9A] transition-colors font-mono shrink-0">
                        01
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-base font-bold text-[#101F70]">
                          Research foundation and topic development
                        </h3>
                        <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                          Establishing research interests, identifying potential gaps and refining the proposed area of
                          investigation.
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
                        <h3 className="text-base font-bold text-[#101F70]">
                          Literature review and conceptual framework
                        </h3>
                        <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                          Examining existing research, analysing theoretical perspectives and building a conceptual
                          foundation for the study.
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
                          Research methodology and design
                        </h3>
                        <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                          Developing the research approach, defining objectives and selecting data collection and
                          analytical methods.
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
                        <h3 className="text-base font-bold text-[#101F70]">
                          Research execution and academic evaluation
                        </h3>
                        <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                          Conducting research under the appointed university supervisor and meeting the university’s
                          review and progress requirements.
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
                          Dissertation development and final evaluation
                        </h3>
                        <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                          Preparing the thesis, meeting submission requirements and taking part in the prescribed
                          evaluation or viva voce.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-5 p-4 rounded-xl bg-[#F3F5FF] border-l-4 border-[#182A9A] text-xs sm:text-sm text-[#26345C] leading-relaxed">
                  The structure, sequence, supervision and assessment of these stages are determined by the respective
                  university.
                </div>
              </section>

              {/* ----------------------------------------------------------------- */}
              {/* Section 6: Your PhD admission journey                             */}
              {/* ----------------------------------------------------------------- */}
              <section aria-labelledby="phd-journey-heading" className="pt-2">
                <div className="inline-flex items-center gap-2 mb-3">
                  <Compass className="w-4 h-4 text-[#182A9A]" />
                  <span className="text-xs font-bold uppercase tracking-widest text-[#182A9A]">
                    Advisory Process
                  </span>
                </div>
                <h2
                  id="phd-journey-heading"
                  className="text-2xl sm:text-3xl font-extrabold text-[#101F70] tracking-tight mb-2"
                >
                  Your PhD admission journey
                </h2>
                <p className="text-sm sm:text-base text-[#26345C] mb-6 leading-relaxed">
                  Our five-stage advisory process helps you approach doctoral applications with a clear, informed plan.
                </p>

                <div className="space-y-3.5">
                  <div className="p-5 rounded-2xl bg-white border border-[#DCE3FF] shadow-2xs relative overflow-hidden group hover:border-[#182A9A] transition-all">
                    <div className="flex items-start gap-4">
                      <div className="text-2xl font-black text-[#182A9A]/30 group-hover:text-[#182A9A] transition-colors font-mono shrink-0">
                        01
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-base font-bold text-[#101F70]">Academic profile assessment</h3>
                        <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                          Review of your education, professional experience, achievements and research interests.
                        </p>
                        <span className="inline-block text-[11px] font-semibold text-[#182A9A] bg-[#F3F5FF] px-2.5 py-0.5 rounded-md border border-[#DCE3FF] mt-1">
                          Credentials, background, aspirations
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl bg-white border border-[#DCE3FF] shadow-2xs relative overflow-hidden group hover:border-[#182A9A] transition-all">
                    <div className="flex items-start gap-4">
                      <div className="text-2xl font-black text-[#182A9A]/30 group-hover:text-[#182A9A] transition-colors font-mono shrink-0">
                        02
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-base font-bold text-[#101F70]">
                          University and programme identification
                        </h3>
                        <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                          Exploring universities and doctoral programmes that fit your profile, eligibility and
                          discipline.
                        </p>
                        <span className="inline-block text-[11px] font-semibold text-[#182A9A] bg-[#F3F5FF] px-2.5 py-0.5 rounded-md border border-[#DCE3FF] mt-1">
                          Selection, alignment, eligibility
                        </span>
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
                          Research interest and application preparation
                        </h3>
                        <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                          Defining your research direction and preparing your proposal and statement of purpose, where
                          required.
                        </p>
                        <span className="inline-block text-[11px] font-semibold text-[#182A9A] bg-[#F3F5FF] px-2.5 py-0.5 rounded-md border border-[#DCE3FF] mt-1">
                          Proposal, statement, documents
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl bg-white border border-[#DCE3FF] shadow-2xs relative overflow-hidden group hover:border-[#182A9A] transition-all">
                    <div className="flex items-start gap-4">
                      <div className="text-2xl font-black text-[#182A9A]/30 group-hover:text-[#182A9A] transition-colors font-mono shrink-0">
                        04
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-base font-bold text-[#101F70]">
                          Submission and admission coordination
                        </h3>
                        <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                          Understanding procedures, organising documents, meeting published deadlines and coordinating
                          communication.
                        </p>
                        <span className="inline-block text-[11px] font-semibold text-[#182A9A] bg-[#F3F5FF] px-2.5 py-0.5 rounded-md border border-[#DCE3FF] mt-1">
                          Support, review, coordination
                        </span>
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
                          University evaluation and enrolment
                        </h3>
                        <p className="text-xs sm:text-sm text-[#26345C] leading-relaxed">
                          Guidance through entrance examinations, interviews and enrolment formalities where applicable.
                        </p>
                        <span className="inline-block text-[11px] font-semibold text-[#182A9A] bg-[#F3F5FF] px-2.5 py-0.5 rounded-md border border-[#DCE3FF] mt-1">
                          Assessment, updates, enrolment
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-5 p-4 rounded-xl bg-[#F3F5FF] border-l-4 border-[#182A9A] text-xs sm:text-sm font-medium text-[#101F70]">
                  All admission decisions remain exclusively with the respective university.
                </div>
              </section>

              {/* ----------------------------------------------------------------- */}
              {/* Section 7: Academic, research and professional opportunities      */}
              {/* ----------------------------------------------------------------- */}
              <section aria-labelledby="phd-opportunities-heading" className="pt-2">
                <div className="inline-flex items-center gap-2 mb-3">
                  <Briefcase className="w-4 h-4 text-[#182A9A]" />
                  <span className="text-xs font-bold uppercase tracking-widest text-[#182A9A]">
                    Career &amp; Research Pathways
                  </span>
                </div>
                <h2
                  id="phd-opportunities-heading"
                  className="text-2xl sm:text-3xl font-extrabold text-[#101F70] tracking-tight mb-2"
                >
                  Academic, research and professional opportunities
                </h2>
                <p className="text-sm sm:text-base text-[#26345C] mb-6 leading-relaxed">
                  A completed PhD can strengthen your academic expertise, research capabilities and professional profile.
                </p>

                <div className="p-6 rounded-2xl bg-[#F3F5FF] border border-[#DCE3FF] space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
                    <div className="p-4 rounded-xl bg-white border border-[#DCE3FF] shadow-2xs">
                      <strong className="block text-sm font-bold text-[#101F70] mb-1">
                        Academic leadership
                      </strong>
                      <span className="text-[#6573A8] leading-relaxed block">
                        Academic positions, faculty responsibilities, curriculum development and institutional research,
                        subject to eligibility and experience.
                      </span>
                    </div>

                    <div className="p-4 rounded-xl bg-white border border-[#DCE3FF] shadow-2xs">
                      <strong className="block text-sm font-bold text-[#101F70] mb-1">
                        Research and innovation
                      </strong>
                      <span className="text-[#6573A8] leading-relaxed block">
                        Opportunities in research institutions, scientific organisations, innovation centres and
                        specialised research teams.
                      </span>
                    </div>

                    <div className="p-4 rounded-xl bg-white border border-[#DCE3FF] shadow-2xs">
                      <strong className="block text-sm font-bold text-[#101F70] mb-1">
                        Corporate research and strategy
                      </strong>
                      <span className="text-[#6573A8] leading-relaxed block">
                        Applying advanced research to organisational development, business intelligence, consulting and
                        evidence-based decisions.
                      </span>
                    </div>

                    <div className="p-4 rounded-xl bg-white border border-[#DCE3FF] shadow-2xs">
                      <strong className="block text-sm font-bold text-[#101F70] mb-1">
                        Policy and institutional development
                      </strong>
                      <span className="text-[#6573A8] leading-relaxed block">
                        Contributing to public policy research, governance, social development and institutional
                        advisory projects.
                      </span>
                    </div>

                    <div className="p-4 rounded-xl bg-white border border-[#DCE3FF] shadow-2xs sm:col-span-2">
                      <strong className="block text-sm font-bold text-[#101F70] mb-1">
                        Entrepreneurship and independent consulting
                      </strong>
                      <span className="text-[#6573A8] leading-relaxed block">
                        Applying specialised knowledge to independent research, consulting, innovation and
                        knowledge-driven ventures.
                      </span>
                    </div>
                  </div>

                  <p className="text-[11px] sm:text-xs text-[#6573A8] italic pt-1 leading-relaxed border-t border-[#DCE3FF]/60">
                    Career progression depends on your qualifications, research achievements, experience and recruitment
                    requirements. A PhD does not guarantee employment or promotion.
                  </p>
                </div>
              </section>

              {/* ----------------------------------------------------------------- */}
              {/* Section 8: Your academic journey, supported at every stage        */}
              {/* ----------------------------------------------------------------- */}
              <section aria-labelledby="phd-support-heading" className="pt-2">
                <div className="inline-flex items-center gap-2 mb-3">
                  <FileCheck2 className="w-4 h-4 text-[#182A9A]" />
                  <span className="text-xs font-bold uppercase tracking-widest text-[#182A9A]">
                    Advisory Support
                  </span>
                </div>
                <h2
                  id="phd-support-heading"
                  className="text-2xl sm:text-3xl font-extrabold text-[#101F70] tracking-tight mb-2"
                >
                  Your academic journey, supported at every stage
                </h2>
                <p className="text-sm sm:text-base text-[#26345C] mb-4 leading-relaxed">
                  Cademyx simplifies the doctoral admission process through personalised academic advisory and structured
                  application assistance.
                </p>

                <div className="mb-6 p-4 rounded-xl bg-[#F3F5FF] border-l-4 border-[#182A9A] text-xs sm:text-sm text-[#26345C] leading-relaxed">
                  All services are subject to the selected engagement and institutional requirements. Formal academic
                  supervision and research evaluation remain the responsibility of the university and its authorised
                  faculty.
                </div>

                <div className="rounded-2xl bg-white border border-[#DCE3FF] shadow-2xs overflow-hidden divide-y divide-[#DCE3FF]">
                  {[
                    'Academic profile assessment and eligibility guidance',
                    'University and doctoral programme shortlisting',
                    'Research interest and topic exploration',
                    'Research proposal preparation guidance',
                    'Statement of purpose and documentation guidance',
                    'Application process coordination',
                    'Admission interview preparation, where applicable',
                    'Guidance on university requirements and enrolment formalities',
                  ].map((item) => (
                    <div key={item} className="px-5 py-3.5 flex items-center gap-3">
                      <CheckCircle2 className="w-4 h-4 text-[#182A9A] shrink-0" />
                      <span className="text-xs sm:text-sm font-medium text-[#101F70]">{item}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* ----------------------------------------------------------------- */}
              {/* Section 9: Understanding your PhD journey                         */}
              {/* ----------------------------------------------------------------- */}
              <section aria-labelledby="phd-understanding-heading" className="pt-2">
                <div className="inline-flex items-center gap-2 mb-3">
                  <ShieldCheck className="w-4 h-4 text-[#182A9A]" />
                  <span className="text-xs font-bold uppercase tracking-widest text-[#182A9A]">
                    Academic Governance
                  </span>
                </div>
                <h2
                  id="phd-understanding-heading"
                  className="text-2xl sm:text-3xl font-extrabold text-[#101F70] tracking-tight mb-2"
                >
                  Understanding your PhD journey
                </h2>
                <p className="text-sm sm:text-base text-[#26345C] mb-6 leading-relaxed">
                  A PhD is an earned academic research qualification. Candidates must meet the academic, research and
                  assessment requirements set by the awarding university.
                </p>

                <div className="p-6 sm:p-8 rounded-3xl bg-[#101F70] text-white border border-[#DCE3FF]/20 relative overflow-hidden space-y-5">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-[#182A9A]/20 rounded-full blur-3xl pointer-events-none" />

                  <div className="flex items-center gap-2 text-xs font-bold text-[#DCE3FF] uppercase tracking-wider">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Understanding Your PhD Journey</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                    <div className="p-4 rounded-xl bg-white/10 border border-white/15 backdrop-blur-xs">
                      <strong className="block text-sm font-bold text-[#DCE3FF] mb-1">
                        University-awarded qualification
                      </strong>
                      <p className="text-xs text-slate-200 leading-relaxed">
                        A PhD is awarded only by the university or authorised degree-awarding institution after you
                        complete its prescribed requirements.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-white/10 border border-white/15 backdrop-blur-xs">
                      <strong className="block text-sm font-bold text-[#DCE3FF] mb-1">
                        Research-based achievement
                      </strong>
                      <p className="text-xs text-slate-200 leading-relaxed">
                        Candidates are expected to undertake original research and satisfy the academic and
                        dissertation requirements.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-white/10 border border-white/15 backdrop-blur-xs">
                      <strong className="block text-sm font-bold text-[#DCE3FF] mb-1">
                        Institutional eligibility
                      </strong>
                      <p className="text-xs text-slate-200 leading-relaxed">
                        Admission requirements, duration, coursework, supervision and evaluation differ between
                        universities and programmes.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-white/10 border border-white/15 backdrop-blur-xs">
                      <strong className="block text-sm font-bold text-[#DCE3FF] mb-1">
                        Independent admission decisions
                      </strong>
                      <p className="text-xs text-slate-200 leading-relaxed">
                        Cademyx assists with advisory and application coordination. Admission, registration,
                        supervision, evaluation and conferment remain with the university.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-white/10 border border-white/15 backdrop-blur-xs sm:col-span-2">
                      <strong className="block text-sm font-bold text-[#DCE3FF] mb-1">
                        Academic integrity
                      </strong>
                      <p className="text-xs text-slate-200 leading-relaxed">
                        All research submissions and documentation must comply with institutional policies on
                        originality, citation, ethics and integrity.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* ----------------------------------------------------------------- */}
              {/* Section 10: Frequently asked questions about PhD admission        */}
              {/* ----------------------------------------------------------------- */}
              <section aria-labelledby="phd-faqs-heading" className="pt-2">
                <div className="flex items-center gap-2 mb-3">
                  <HelpCircle className="w-5 h-5 text-[#182A9A]" />
                  <span className="text-xs font-bold text-[#182A9A] uppercase tracking-wider">
                    Program Inquiries
                  </span>
                </div>
                <h2
                  id="phd-faqs-heading"
                  className="text-2xl sm:text-3xl font-extrabold text-[#101F70] tracking-tight mb-6"
                >
                  Frequently asked questions about PhD admission
                </h2>
                <Accordion items={phdFaqs} allowMultiple />
              </section>

              {/* ----------------------------------------------------------------- */}
              {/* Section 11: Final CTA Banner                                      */}
              {/* ----------------------------------------------------------------- */}
              <section
                aria-label="PhD Admission Consultation Banner"
                className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-[#101F70] via-[#0D1959] to-[#101F70] text-white border border-[#DCE3FF]/20 shadow-xl relative overflow-hidden"
              >
                <div className="absolute -top-12 -right-12 w-64 h-64 bg-[#182A9A]/20 rounded-full blur-3xl pointer-events-none" />
                <div className="relative z-10 max-w-2xl space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-bold text-[#DCE3FF]">
                    <Sparkles className="w-3.5 h-3.5 text-[#DCE3FF]" />
                    <span>Personalised doctoral advisory</span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight">
                    Your research ambition deserves a clear direction.
                  </h2>

                  <p className="text-sm sm:text-base text-[#DCE3FF]/90 leading-relaxed font-normal">
                    Every meaningful research journey begins with the right academic direction. Connect with the
                    Cademyx advisory team to explore suitable doctoral opportunities, understand institutional
                    requirements and plan your next academic milestone.
                  </p>

                  <p className="text-sm text-[#CBD5E1] leading-relaxed font-normal">
                    Discuss your qualifications, research interests and potential university options with our advisors.
                  </p>

                  <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <Button
                      href="/schedule-a-consultation"
                      variant="primary"
                      size="lg"
                      trailingIcon={<Calendar className="h-4 w-4" />}
                      className="font-extrabold shadow-xl hover:shadow-2xl"
                    >
                      Schedule a consultation
                    </Button>

                    <Button
                      type="button"
                      onClick={() => setIsEnquiryOpen(true)}
                      variant="outline-light"
                      size="lg"
                      trailingIcon={<ArrowRight className="h-4 w-4" />}
                      className="font-bold border-white/30 hover:border-[#DCE3FF] text-white cursor-pointer"
                    >
                      Enquire about PhD admission
                    </Button>
                  </div>

                  <div className="pt-4 border-t border-white/15">
                    <p className="text-xs font-semibold text-[#DCE3FF] tracking-wide">
                      CADEMYX — We Setup the Academic Matrix of Your True Aim.
                    </p>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </Container>
      </div>

      {/* Working Enquiry Modal for PhD Admission */}
      <EnquiryModal
        isOpen={isEnquiryOpen}
        onClose={handleCloseEnquiry}
        initialCategory="Doctorate"
        initialProgramSlug={program.slug}
        title="Enquire About PhD Admission"
        subtitle="Discuss your qualifications, research interests and potential university options with our academic advisors."
      />
    </article>
  );
};
