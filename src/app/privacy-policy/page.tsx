import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ShieldCheck, Globe, Mail, Phone, MapPin, Clock, ArrowLeft } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { constructMetadata } from '@/lib/metadata';

const baseMetadata = constructMetadata({
  title: 'Privacy Policy — How CademyX Protects Your Data',
  description:
    'Read the CademyX Privacy Policy explaining how we collect, use, store, and protect your personal information under applicable Indian data protection laws.',
  keywords: ['CademyX privacy policy', 'data protection', 'personal information', 'academic privacy'],
  canonical: '/privacy-policy',
});

export const metadata: Metadata = {
  ...baseMetadata,
  title: {
    absolute: 'Privacy Policy — How CademyX Protects Your Data',
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white min-h-screen py-12 sm:py-16 lg:py-20">
      <Container size="default">
        {/* Breadcrumb / Return Link */}
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#182A9A] hover:text-[#101F70] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Return to Homepage</span>
          </Link>
        </div>

        {/* Page Header Banner with Legal Hero Image */}
        <div className="relative p-8 sm:p-12 lg:p-14 rounded-3xl bg-gradient-to-br from-[#101F70] via-[#0D1959] to-[#101F70] text-white overflow-hidden mb-12 shadow-xl border border-[#DCE3FF]/20">
          <div className="absolute inset-0 opacity-20 mix-blend-overlay pointer-events-none">
            <Image
              src="/assets/images/hero/legal-hero.jpg"
              alt=""
              fill
              priority
              className="object-cover object-center"
            />
          </div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#182A9A]/30 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#182A9A]/40 border border-[#DCE3FF]/30 text-[#DCE3FF] text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
              <ShieldCheck className="h-4 w-4" />
              <span>Privacy &amp; Data Protection</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4">
              Privacy Policy
            </h1>
            <p className="text-xs font-semibold text-[#DCE3FF]/85 mb-4">
              Last Updated: 1 December 2026
            </p>
            <p className="text-sm sm:text-base text-[#DCE3FF]/90 leading-relaxed">
              At CademyX, we respect your privacy and are committed to protecting the personal information you share with us. This Privacy Policy explains how CademyX collects, uses, stores, processes and protects your personal information when you visit our website, submit an enquiry, request academic guidance, register for a programme or use our services.
            </p>
          </div>
        </div>

        {/* Document Content */}
        <div className="max-w-4xl mx-auto prose prose-slate prose-headings:text-[#101F70] prose-headings:font-bold prose-p:text-[#26345C] prose-p:leading-relaxed prose-strong:text-[#101F70] space-y-10">
          {/* Opening Commitments */}
          <section className="space-y-4">
            <p>
              Our objective is to maintain transparency and ensure that your personal information is handled responsibly and in accordance with applicable data protection laws in India.
            </p>
            <p>
              By accessing our website or using our services, you acknowledge that you have read this Privacy Policy. Where consent is required by applicable law, we will obtain your consent separately.
            </p>
          </section>

          {/* Section 1 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#101F70] border-b border-[#DCE3FF] pb-2">
              1. About CademyX
            </h2>
            <p>
              CademyX is an academic guidance and advisory platform that helps students, working professionals and prospective candidates explore educational opportunities and make informed academic decisions.
            </p>
            <p>
              Our services include academic counselling, programme recommendations, admission guidance, application and documentation assistance, doctoral programme guidance, professional certifications and other education-related advisory services.
            </p>
            <p>
              For the purposes of this Privacy Policy, &ldquo;CademyX&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo; or &ldquo;us&rdquo; refers to the operator of{' '}
              <a
                href="https://cademyx.com/"
                className="font-semibold text-[#182A9A] hover:underline"
              >
                https://cademyx.com/
              </a>
              .
            </p>
            <p>
              &ldquo;User&rdquo;, &ldquo;you&rdquo; or &ldquo;your&rdquo; refers to any individual who visits our website, contacts us, submits an enquiry or uses our services.
            </p>
          </section>

          {/* Section 2 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#101F70] border-b border-[#DCE3FF] pb-2">
              2. Information We Collect
            </h2>
            <p>
              We may collect different categories of personal information depending on how you interact with our website and services.
            </p>

            <div className="space-y-3">
              <h3 className="text-base sm:text-lg font-bold text-[#101F70]">
                A. Personal and Contact Information
              </h3>
              <p>
                When you submit an enquiry, request a consultation or register your interest in a programme, we may collect:
              </p>
              <ul className="list-disc pl-6 space-y-1.5 text-sm sm:text-base text-[#26345C]">
                <li>Full name</li>
                <li>Email address</li>
                <li>Mobile number and WhatsApp number</li>
                <li>Country, state and city</li>
                <li>Residential or correspondence address, where required</li>
                <li>Preferred method of communication</li>
              </ul>
            </div>

            <div className="space-y-3 pt-2">
              <h3 className="text-base sm:text-lg font-bold text-[#101F70]">
                B. Academic and Professional Information
              </h3>
              <p>To provide relevant academic guidance, we may collect:</p>
              <ul className="list-disc pl-6 space-y-1.5 text-sm sm:text-base text-[#26345C]">
                <li>Educational qualifications and academic history</li>
                <li>Institution or university details</li>
                <li>Graduation year and academic achievements</li>
                <li>Professional experience and employment details</li>
                <li>Research interests and areas of specialization</li>
                <li>Programme preferences and academic objectives</li>
                <li>Relevant documents submitted voluntarily for evaluation or admission assistance</li>
              </ul>
            </div>

            <div className="space-y-3 pt-2">
              <h3 className="text-base sm:text-lg font-bold text-[#101F70]">
                C. Enquiry and Communication Information
              </h3>
              <p>
                When you contact us through our website, telephone, email, WhatsApp or other communication channels, we may retain:
              </p>
              <ul className="list-disc pl-6 space-y-1.5 text-sm sm:text-base text-[#26345C]">
                <li>Your enquiry details and messages</li>
                <li>Consultation records and communication history</li>
                <li>Feedback, complaints and support requests</li>
                <li>Information and documents you voluntarily share with our team</li>
              </ul>
            </div>

            <div className="space-y-3 pt-2">
              <h3 className="text-base sm:text-lg font-bold text-[#101F70]">
                D. Technical and Website Usage Information
              </h3>
              <p>
                When you visit our website, certain technical information may be collected automatically, including:
              </p>
              <ul className="list-disc pl-6 space-y-1.5 text-sm sm:text-base text-[#26345C]">
                <li>IP address</li>
                <li>Browser type and version</li>
                <li>Device and operating system information</li>
                <li>Pages visited and time spent on the website</li>
                <li>Referring website or source</li>
                <li>Date and time of website visits</li>
                <li>Cookies and similar tracking information, where enabled</li>
              </ul>
            </div>

            <div className="space-y-3 pt-2">
              <h3 className="text-base sm:text-lg font-bold text-[#101F70]">
                E. Payment and Transaction Information
              </h3>
              <p>
                If you purchase a paid service or programme, we may collect transaction-related information, including:
              </p>
              <ul className="list-disc pl-6 space-y-1.5 text-sm sm:text-base text-[#26345C]">
                <li>Name and contact details of the payer</li>
                <li>Billing information</li>
                <li>Service or programme purchased</li>
                <li>Payment amount and transaction reference</li>
                <li>Payment status, date and receipt details</li>
              </ul>
              <p>
                Payments may be processed through third-party payment service providers. We do not intend to collect or store complete card numbers, CVV numbers, UPI PINs, banking passwords or other confidential payment credentials on our servers.
              </p>
            </div>
          </section>

          {/* Section 3 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#101F70] border-b border-[#DCE3FF] pb-2">
              3. How We Use Your Information
            </h2>
            <p>
              CademyX uses the information collected for legitimate business and service-related purposes, including:
            </p>
            <div className="space-y-4">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#101F70] mb-1">
                  1. Academic Guidance and Counselling
                </h3>
                <p>
                  To understand your educational background, academic interests and professional objectives and recommend relevant academic programmes.
                </p>
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#101F70] mb-1">
                  2. Enquiry Management
                </h3>
                <p>
                  To receive, process and respond to enquiries submitted through our website, forms, advertisements, telephone or other communication channels.
                </p>
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#101F70] mb-1">
                  3. Admission and Application Assistance
                </h3>
                <p>
                  To assist with programme comparisons, eligibility information, application procedures, documentation requirements and coordination with relevant institutions, where applicable.
                </p>
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#101F70] mb-1">
                  4. Customer Support
                </h3>
                <p>
                  To respond to questions, resolve concerns, provide updates and improve the quality of our services.
                </p>
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#101F70] mb-1">
                  5. Programme Updates and Communication
                </h3>
                <p>
                  To send information about programme availability, admission deadlines, application progress, important announcements and service-related updates.
                </p>
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#101F70] mb-1">
                  6. Marketing and Promotional Communication
                </h3>
                <p>
                  Where permitted by applicable law and subject to required consent, we may send information about new programmes, educational opportunities, offers, events and relevant services through email, SMS, telephone or WhatsApp.
                </p>
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#101F70] mb-1">
                  7. Website Improvement and Analytics
                </h3>
                <p>
                  To understand website usage, improve our content, enhance user experience and evaluate the effectiveness of our digital campaigns.
                </p>
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#101F70] mb-1">
                  8. Security and Legal Compliance
                </h3>
                <p>
                  To prevent fraudulent activities, protect our systems, maintain business records and comply with applicable legal and regulatory requirements.
                </p>
              </div>
            </div>
          </section>

          {/* Section 4 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#101F70] border-b border-[#DCE3FF] pb-2">
              4. Legal Basis and Consent
            </h2>
            <p>
              We process personal information based on applicable legal grounds, which may include:
            </p>
            <ul className="list-disc pl-6 space-y-1.5 text-sm sm:text-base text-[#26345C]">
              <li>Your consent for specific purposes.</li>
              <li>Your request for information, consultation or services.</li>
              <li>Processing necessary to provide services you have requested.</li>
              <li>Compliance with applicable legal obligations.</li>
              <li>Other lawful grounds permitted under applicable Indian laws.</li>
            </ul>
            <p>
              Where processing is based on consent, you may withdraw your consent at any time by contacting us. Withdrawal of consent will not affect the lawfulness of processing carried out before such withdrawal.
            </p>
          </section>

          {/* Section 5 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#101F70] border-b border-[#DCE3FF] pb-2">
              5. Sharing and Disclosure of Information
            </h2>
            <p>
              CademyX does not sell or rent your personal information to third parties for their independent marketing purposes.
            </p>
            <p>However, we may share relevant information in the following circumstances:</p>

            <div className="space-y-3">
              <h3 className="text-base sm:text-lg font-bold text-[#101F70]">
                A. Educational Institutions and Academic Partners
              </h3>
              <p>
                Where necessary for your requested service, we may share relevant academic and contact information with universities, educational institutions, programme providers or authorized academic partners for eligibility assessment, application coordination, admission-related processes or programme enquiries.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <h3 className="text-base sm:text-lg font-bold text-[#101F70]">
                B. Service Providers
              </h3>
              <p>We may engage trusted third-party providers for services such as:</p>
              <ul className="list-disc pl-6 space-y-1.5 text-sm sm:text-base text-[#26345C]">
                <li>Website hosting and maintenance</li>
                <li>Customer relationship management (CRM)</li>
                <li>Email and communication services</li>
                <li>Payment processing</li>
                <li>Website analytics</li>
                <li>Digital marketing and advertising</li>
                <li>Technical and administrative support</li>
              </ul>
              <p>
                Such providers may process information on our behalf, subject to appropriate contractual and security safeguards.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <h3 className="text-base sm:text-lg font-bold text-[#101F70]">
                C. Legal and Regulatory Authorities
              </h3>
              <p>
                We may disclose information where required by law, court order, regulatory authority or other lawful government request, or where necessary to protect our legal rights and prevent fraud.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <h3 className="text-base sm:text-lg font-bold text-[#101F70]">
                D. Business Transfers
              </h3>
              <p>
                In the event of a merger, restructuring, acquisition or transfer of business operations, relevant information may be transferred subject to applicable legal requirements and appropriate safeguards.
              </p>
            </div>
          </section>

          {/* Section 6 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#101F70] border-b border-[#DCE3FF] pb-2">
              6. Cookies and Tracking Technologies
            </h2>
            <p>
              Our website may use cookies, pixels, tags and similar technologies to improve website functionality and understand visitor behaviour.
            </p>
            <p>These technologies may be used for:</p>
            <ul className="list-disc pl-6 space-y-1.5 text-sm sm:text-base text-[#26345C]">
              <li>Remembering website preferences.</li>
              <li>Understanding visitor activity and website performance.</li>
              <li>Improving navigation and user experience.</li>
              <li>Measuring marketing and advertising performance.</li>
              <li>Delivering relevant advertisements, where enabled.</li>
            </ul>
            <p>
              Third-party services such as analytics and advertising platforms may also use their own tracking technologies in accordance with their respective privacy policies.
            </p>
            <p>
              You may manage or disable cookies through your browser settings. However, disabling certain cookies may affect some website functionalities.
            </p>
            <p>
              Where required by applicable law, we will seek consent before using non-essential cookies or similar tracking technologies.
            </p>
          </section>

          {/* Section 7 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#101F70] border-b border-[#DCE3FF] pb-2">
              7. Data Security
            </h2>
            <p>
              We take reasonable technical, organizational and administrative measures to protect personal information against unauthorized access, misuse, alteration, disclosure, loss or destruction.
            </p>
            <p>
              These measures may include access restrictions, secure communication channels, authentication controls, service-provider safeguards and other appropriate security practices.
            </p>
            <p>
              However, no method of electronic transmission or storage is completely secure. While we take reasonable steps to protect your information, we cannot guarantee absolute security.
            </p>
            <p>
              In the event of a personal data breach, we will take appropriate action and provide notifications where required under applicable law.
            </p>
          </section>

          {/* Section 8 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#101F70] border-b border-[#DCE3FF] pb-2">
              8. Data Retention
            </h2>
            <p>
              We retain personal information only for as long as reasonably necessary to fulfil the purposes for which it was collected, including:
            </p>
            <ul className="list-disc pl-6 space-y-1.5 text-sm sm:text-base text-[#26345C]">
              <li>Responding to enquiries and providing requested services.</li>
              <li>Maintaining academic guidance and application records.</li>
              <li>Managing payments and financial transactions.</li>
              <li>Resolving disputes and customer complaints.</li>
              <li>Meeting applicable legal, accounting and regulatory obligations.</li>
            </ul>
            <p>
              When personal information is no longer required, we will take reasonable steps to delete, anonymize or securely dispose of it, subject to applicable legal retention requirements.
            </p>
          </section>

          {/* Section 9 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#101F70] border-b border-[#DCE3FF] pb-2">
              9. Your Privacy Rights and Choices
            </h2>
            <p>Subject to applicable laws, you may have the right to:</p>
            <ul className="list-disc pl-6 space-y-1.5 text-sm sm:text-base text-[#26345C]">
              <li>Request information about the personal data we process.</li>
              <li>Request correction or updating of inaccurate information.</li>
              <li>Request deletion of personal information where legally permissible.</li>
              <li>Withdraw consent for processing activities based on consent.</li>
              <li>Raise concerns regarding the use or processing of your personal information.</li>
              <li>Exercise any other rights available under applicable data protection laws.</li>
            </ul>
            <p>
              To exercise these rights, please contact us using the details provided in the Contact Us section.
            </p>
            <p>
              We may need to verify your identity before processing certain requests.
            </p>
          </section>

          {/* Section 10 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#101F70] border-b border-[#DCE3FF] pb-2">
              10. Third-Party Websites and Services
            </h2>
            <p>
              Our website may contain links to external websites, university portals, educational institutions, payment gateways and other third-party services.
            </p>
            <p>
              CademyX does not control the privacy practices, security measures or content of these external platforms.
            </p>
            <p>
              Your interaction with such websites will be governed by their respective privacy policies and terms of service. We recommend reviewing those policies before sharing personal information with third parties.
            </p>
          </section>

          {/* Section 11 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#101F70] border-b border-[#DCE3FF] pb-2">
              11. Communication and Marketing Preferences
            </h2>
            <p>
              We may contact you through phone calls, email, SMS or WhatsApp regarding your enquiries, requested consultations, application updates and relevant services.
            </p>
            <p>
              Promotional communications will be sent subject to applicable consent and communication laws.
            </p>
            <p>You may opt out of promotional communications at any time by:</p>
            <ul className="list-disc pl-6 space-y-1.5 text-sm sm:text-base text-[#26345C]">
              <li>Using the unsubscribe option in an email, where available.</li>
              <li>Replying with an opt-out request through supported communication channels.</li>
              <li>
                Contacting us directly at{' '}
                <a
                  href="mailto:info@cademyx.com"
                  className="font-semibold text-[#182A9A] hover:underline"
                >
                  info@cademyx.com
                </a>
                .
              </li>
            </ul>
            <p>
              Please note that opting out of promotional communication will not prevent us from sending essential service-related or legally required notifications.
            </p>
          </section>

          {/* Section 12 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#101F70] border-b border-[#DCE3FF] pb-2">
              12. Children&apos;s Privacy
            </h2>
            <p>
              Our services are primarily intended for individuals who are legally eligible to pursue the relevant academic programmes.
            </p>
            <p>
              We do not knowingly collect personal information from children in violation of applicable laws.
            </p>
            <p>
              Where a programme enquiry or service involves an individual who is a child under applicable law, we will handle their personal information in accordance with applicable parental consent and data protection requirements.
            </p>
            <p>
              If you believe that a child has provided personal information to us without the required authorization, please contact us so that we can take appropriate action.
            </p>
          </section>

          {/* Section 13 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#101F70] border-b border-[#DCE3FF] pb-2">
              13. International Data Transfers
            </h2>
            <p>
              Some of our technology providers, communication platforms or educational partners may operate outside India.
            </p>
            <p>
              Where personal information is transferred or accessed across borders, we will take appropriate steps to ensure that such processing complies with applicable Indian data protection laws and any relevant transfer restrictions.
            </p>
          </section>

          {/* Section 14 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#101F70] border-b border-[#DCE3FF] pb-2">
              14. Changes to This Privacy Policy
            </h2>
            <p>
              CademyX reserves the right to update or modify this Privacy Policy from time to time to reflect changes in our services, business practices, technology or applicable legal requirements.
            </p>
            <p>
              Any revised version will be published on this page with an updated &ldquo;Last Updated&rdquo; date.
            </p>
            <p>
              We encourage users to review this page periodically to remain informed about how their information is handled.
            </p>
          </section>

          {/* Section 15 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#101F70] border-b border-[#DCE3FF] pb-2">
              15. Grievance Redressal and Contact Information
            </h2>
            <p>
              If you have any questions, concerns, complaints or requests relating to this Privacy Policy or the processing of your personal information, you may contact us through the following channels:
            </p>
            <div className="not-prose p-6 rounded-2xl bg-[#F3F5FF] border border-[#DCE3FF] space-y-3 text-sm text-[#101F70]">
              <p className="font-extrabold text-base text-[#101F70]">CademyX</p>
              <div className="flex items-center gap-3">
                <Globe className="h-4 w-4 text-[#182A9A] shrink-0" aria-hidden="true" />
                <span>
                  <strong>Website:</strong>{' '}
                  <a
                    href="https://cademyx.com/"
                    className="text-[#182A9A] font-semibold hover:underline"
                  >
                    https://cademyx.com/
                  </a>
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-[#182A9A] shrink-0" aria-hidden="true" />
                <span>
                  <strong>Email:</strong>{' '}
                  <a
                    href="mailto:info@cademyx.com"
                    className="text-[#182A9A] font-semibold hover:underline"
                  >
                    info@cademyx.com
                  </a>
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-[#182A9A] shrink-0" aria-hidden="true" />
                <span>
                  <strong>Phone:</strong>{' '}
                  <a
                    href="tel:+917294109444"
                    className="text-[#182A9A] font-semibold hover:underline"
                  >
                    +91 7294109444
                  </a>
                </span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[#182A9A] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong>Address:</strong> Office No. B11, A-1, A Block, Sector 59, Noida, Uttar Pradesh 201309, India.
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-4 w-4 text-[#182A9A] shrink-0" aria-hidden="true" />
                <span>
                  <strong>Business Hours:</strong> Monday to Saturday, 10:00 AM to 7:00 PM.
                </span>
              </div>
            </div>
            <p>
              You may also contact our designated Grievance Officer using the contact details above. We will review and respond to grievances within the timelines prescribed under applicable law.
            </p>
          </section>

          {/* Closing Trust Note */}
          <div className="not-prose p-6 rounded-2xl bg-[#101F70] text-white border border-[#DCE3FF]/20 shadow-md">
            <p className="text-sm font-extrabold tracking-tight text-white mb-1">
              CademyX
            </p>
            <p className="text-xs sm:text-sm text-[#DCE3FF]/90 leading-relaxed">
              Your privacy matters to us. We are committed to handling your information responsibly and transparently.
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
}
