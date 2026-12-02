import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { FileText, Globe, Mail, Phone, MapPin, Clock, ArrowLeft } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { constructMetadata } from '@/lib/metadata';

const baseMetadata = constructMetadata({
  title: 'Terms & Conditions for CademyX Academic Guidance Services',
  description:
    'Read the CademyX Terms & Conditions governing website access, academic guidance services, payments, refunds, institutional independence, and user duties.',
  keywords: ['CademyX terms and conditions', 'academic guidance terms', 'refund policy', 'service terms'],
  canonical: '/terms-and-conditions',
});

export const metadata: Metadata = {
  ...baseMetadata,
  title: {
    absolute: 'Terms & Conditions for CademyX Academic Guidance Services',
  },
};

export default function TermsAndConditionsPage() {
  return (
    <div className="bg-white min-h-screen py-12 sm:py-16 lg:py-20">
      <Container size="default">
        {/* Breadcrumb / Return Link */}
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#182A9A] hover:text-[#101F70] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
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
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>Institutional Governance Framework</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4">
              Terms &amp; Conditions
            </h1>
            <p className="text-xs font-semibold text-[#DCE3FF]/85 mb-4">
              Last Updated: 1 December 2026
            </p>
            <p className="text-sm sm:text-base text-[#DCE3FF]/90 leading-relaxed mb-3">
              Welcome to CademyX.
            </p>
            <p className="text-sm sm:text-base text-[#DCE3FF]/90 leading-relaxed">
              These Terms &amp; Conditions govern your access to and use of the CademyX website (https://cademyx.com/), academic guidance services, programme information, counselling, application assistance and other related services.
            </p>
          </div>
        </div>

        {/* Document Content */}
        <div className="max-w-4xl mx-auto prose prose-slate prose-headings:text-[#101F70] prose-headings:font-bold prose-p:text-[#26345C] prose-p:leading-relaxed prose-strong:text-[#101F70] space-y-10 break-words">
          {/* Opening Acknowledgement */}
          <section className="space-y-4">
            <p>
              By accessing our website, submitting an enquiry, requesting a consultation or purchasing any service from CademyX, you acknowledge that you have read, understood and agreed to these Terms &amp; Conditions.
            </p>
            <p>
              If you do not agree with any part of these Terms, please discontinue using our website and services.
            </p>
          </section>

          {/* Section 1 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#101F70] border-b border-[#DCE3FF] pb-2">
              1. Definitions
            </h2>
            <p>For the purpose of these Terms &amp; Conditions:</p>
            <p>
              &quot;CademyX&quot;, &quot;Company&quot;, &quot;We&quot;, &quot;Our&quot; or &quot;Us&quot; refers to the operator of the CademyX website and its authorized representatives.
            </p>
            <p>
              &quot;User&quot;, &quot;You&quot; or &quot;Your&quot; refers to any individual accessing our website or using our services.
            </p>
            <p>
              &quot;Services&quot; refers to academic guidance, counselling, programme recommendations, admission assistance, application support, certifications guidance and other educational advisory services offered by CademyX.
            </p>
            <p>
              &quot;Institution&quot; refers to any university, college, educational organization, certification provider or authorized awarding body associated with a programme.
            </p>
            <p>
              &quot;Programme&quot; refers to any academic degree, doctoral pathway, honorary recognition, professional certification or educational opportunity featured on our website.
            </p>
          </section>

          {/* Section 2 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#101F70] border-b border-[#DCE3FF] pb-2">
              2. About CademyX and Our Services
            </h2>
            <p>
              CademyX is an academic guidance and advisory platform designed to help students, professionals and prospective candidates make informed educational decisions.
            </p>
            <p>Our services may include:</p>
            <ul className="list-disc pl-5 sm:pl-6 space-y-2 text-sm sm:text-base text-[#26345C]">
              <li>Academic profile evaluation and counselling.</li>
              <li>Undergraduate and postgraduate programme guidance.</li>
              <li>PhD admission guidance and application assistance.</li>
              <li>Doctor of Business Administration (DBA) programme guidance.</li>
              <li>Honorary Doctorate nomination and application guidance.</li>
              <li>Professional certification and skill-development programme guidance.</li>
              <li>University and programme comparisons.</li>
              <li>Research proposal and documentation guidance.</li>
              <li>Application coordination and procedural support.</li>
              <li>Other academic and educational advisory services.</li>
            </ul>
            <p>
              The specific services provided will depend on the programme selected, the service package agreed upon and the terms communicated to the user before payment.
            </p>
          </section>

          {/* Section 3 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#101F70] border-b border-[#DCE3FF] pb-2">
              3. Nature of Our Services and Institutional Independence
            </h2>
            <p>
              CademyX provides academic guidance, advisory and application-related support.
            </p>
            <p>
              Unless expressly stated in a written agreement, CademyX does not itself operate as a university, degree-awarding institution, examination board or regulatory authority.
            </p>
            <p>
              Admission decisions, academic evaluations, examinations, programme delivery, certification and the awarding of degrees or recognitions are the responsibility of the respective educational institutions or authorized awarding bodies.
            </p>
            <p>
              CademyX may assist users in understanding institutional requirements and coordinating relevant application procedures. However, the final decision regarding eligibility, admission, selection, nomination, certification or award rests solely with the concerned institution.
            </p>
            <p>
              Users are encouraged to independently verify institutional recognition, accreditation, programme eligibility, awarding authority and qualification validity before making an academic or financial commitment.
            </p>
          </section>

          {/* Section 4 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#101F70] border-b border-[#DCE3FF] pb-2">
              4. Eligibility to Use Our Services
            </h2>
            <p>By using our website and services, you confirm that:</p>
            <ul className="list-disc pl-5 sm:pl-6 space-y-2 text-sm sm:text-base text-[#26345C]">
              <li>You are legally competent to enter into an agreement under applicable laws.</li>
              <li>You meet the minimum age and eligibility requirements applicable to your selected programme.</li>
              <li>All information and documents submitted by you are accurate, complete and genuine.</li>
              <li>You are authorized to share any personal or academic documents provided to CademyX.</li>
              <li>You will comply with the applicable requirements of the relevant institution and programme.</li>
            </ul>
            <p>
              Where a user is below the age of legal majority, any required consent or authorization from a parent or legal guardian must be obtained in accordance with applicable law.
            </p>
            <p>
              CademyX reserves the right to decline or discontinue services where eligibility requirements are not met or information provided is found to be misleading or inaccurate.
            </p>
          </section>

          {/* Section 5 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#101F70] border-b border-[#DCE3FF] pb-2">
              5. Programme Information and Availability
            </h2>
            <p>
              CademyX provides information about various academic programmes and educational opportunities across different disciplines.
            </p>
            <p>Programme details displayed on our website, including:</p>
            <ul className="list-disc pl-5 sm:pl-6 space-y-2 text-sm sm:text-base text-[#26345C]">
              <li>Programme names and specializations.</li>
              <li>Eligibility criteria.</li>
              <li>Duration and study formats.</li>
              <li>Programme fees and other charges.</li>
              <li>Admission timelines and application deadlines.</li>
              <li>Curriculum and academic requirements.</li>
              <li>Certification and awarding arrangements.</li>
            </ul>
            <p>
              may be subject to change by the relevant educational institution or programme provider.
            </p>
            <p>
              Although we make reasonable efforts to provide accurate and updated information, users should verify final programme details with the concerned institution before enrollment or payment.
            </p>
            <p>
              CademyX reserves the right to update, modify, suspend or discontinue programme listings and advisory services where necessary.
            </p>
          </section>

          {/* Section 6 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#101F70] border-b border-[#DCE3FF] pb-2">
              6. Enquiry, Registration and Application Process
            </h2>
            <p>
              Users may submit enquiries through our website, contact forms, telephone, WhatsApp, email or other official communication channels.
            </p>
            <p>After receiving an enquiry, our representatives may contact you to:</p>
            <ul className="list-disc pl-5 sm:pl-6 space-y-2 text-sm sm:text-base text-[#26345C]">
              <li>Understand your academic background and objectives.</li>
              <li>Discuss relevant programmes and available options.</li>
              <li>Explain eligibility criteria and application requirements.</li>
              <li>Share applicable service details, fees and payment procedures.</li>
              <li>Assist with the next steps, where requested.</li>
            </ul>
            <p>
              Submitting an enquiry or registration form does not automatically guarantee admission, enrollment, nomination or selection into any programme.
            </p>
            <p>
              An application will be considered submitted or completed only in accordance with the relevant institution&apos;s requirements and the process communicated to the user.
            </p>
          </section>

          {/* Section 7 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#101F70] border-b border-[#DCE3FF] pb-2">
              7. Fees, Payments and Enrollment
            </h2>
            <p>
              All applicable service fees, programme fees, administrative charges and other costs will be communicated to the user before payment.
            </p>
            <p>
              By making a payment, you agree to the applicable charges and the specific service or programme arrangements communicated to you.
            </p>
            <p>The following conditions apply:</p>
            <ul className="list-disc pl-5 sm:pl-6 space-y-2 text-sm sm:text-base text-[#26345C]">
              <li>Payments must be made through authorized payment methods shared by CademyX.</li>
              <li>Enrollment or service commencement is subject to successful payment, required documentation and applicable verification.</li>
              <li>Payment confirmation or a receipt may be provided after a successful transaction.</li>
              <li>Any applicable taxes, institutional charges or additional fees will be communicated where relevant.</li>
              <li>Third-party payment gateway charges, where applicable, may be subject to the payment provider&apos;s terms.</li>
            </ul>
            <p>
              Users are responsible for ensuring that the payment amount and recipient details are correct before completing a transaction.
            </p>
            <p>
              CademyX will not be responsible for payments made to unauthorized individuals, personal accounts or unofficial payment channels.
            </p>
          </section>

          {/* Section 8 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#101F70] border-b border-[#DCE3FF] pb-2">
              8. Cancellation, Refund and Withdrawal Policy
            </h2>
            <p>
              CademyX aims to maintain transparency regarding service fees, cancellations and refunds.
            </p>
            <p>
              Refund eligibility will depend on the nature of the service purchased, the stage of service delivery, any work already completed, applicable third-party or institutional charges and the specific written refund terms communicated before payment.
            </p>
            <p>The following principles apply:</p>

            <div className="space-y-2">
              <h3 className="text-base sm:text-lg font-bold text-[#101F70]">
                A. Cancellation Before Service Commencement
              </h3>
              <p>
                If a cancellation request is received before the commencement of the agreed services, refund eligibility will be assessed according to the cancellation terms communicated at the time of purchase.
              </p>
            </div>

            <div className="space-y-2 pt-1">
              <h3 className="text-base sm:text-lg font-bold text-[#101F70]">
                B. Cancellation After Service Commencement
              </h3>
              <p>
                Where academic counselling, profile evaluation, application preparation, documentation review or other agreed services have already commenced, any refund will be assessed in accordance with the applicable service agreement and the work completed.
              </p>
            </div>

            <div className="space-y-2 pt-1">
              <h3 className="text-base sm:text-lg font-bold text-[#101F70]">
                C. Third-Party and Institutional Fees
              </h3>
              <p>
                Fees paid directly to universities, educational institutions, examination bodies, certification providers or other third parties will be governed by their respective refund and cancellation policies.
              </p>
            </div>

            <div className="space-y-2 pt-1">
              <h3 className="text-base sm:text-lg font-bold text-[#101F70]">
                D. Rejection or Non-Selection
              </h3>
              <p>
                Admission, nomination, scholarship, certification and other institutional decisions are made by the relevant institution. A rejection or non-selection does not automatically establish entitlement to a refund for advisory services already delivered. Any applicable refund will be determined by the specific written agreement and applicable law.
              </p>
            </div>

            <div className="space-y-2 pt-1">
              <h3 className="text-base sm:text-lg font-bold text-[#101F70]">
                E. Duplicate or Incorrect Payments
              </h3>
              <p>
                Where a payment has been duplicated or an excess amount has been received due to a verified transaction error, CademyX will review the matter and process any eligible refund through the appropriate payment channel.
              </p>
            </div>

            <div className="space-y-2 pt-1">
              <h3 className="text-base sm:text-lg font-bold text-[#101F70]">
                F. Refund Requests
              </h3>
              <p>
                All cancellation or refund requests must be submitted in writing to{' '}
                <a
                  href="mailto:info@cademyx.com"
                  className="font-semibold text-[#182A9A] hover:underline"
                >
                  info@cademyx.com
                </a>
                , along with the relevant payment and service details.
              </p>
              <p>
                Refund requests will be reviewed individually, and eligible refunds will be processed within the applicable timeframe communicated to the user, subject to payment provider and banking procedures.
              </p>
            </div>

            <p>
              Important: The specific refund conditions applicable to a programme or service will be communicated before payment. In case of any difference between general website terms and a specific written service agreement, the specific agreement will govern the relevant service, subject to applicable law.
            </p>
          </section>

          {/* Section 9 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#101F70] border-b border-[#DCE3FF] pb-2">
              9. User Responsibilities
            </h2>
            <p>By using CademyX services, you agree to:</p>
            <ul className="list-disc pl-5 sm:pl-6 space-y-2 text-sm sm:text-base text-[#26345C]">
              <li>Provide accurate, complete and updated personal, academic and professional information.</li>
              <li>Submit genuine educational certificates, identification documents and supporting records.</li>
              <li>Avoid submitting forged, misleading, altered or fraudulent documents.</li>
              <li>Respond to requests for necessary documentation within reasonable timelines.</li>
              <li>Maintain the confidentiality of your account credentials, where applicable.</li>
              <li>Follow the rules, deadlines and procedures of the relevant institution.</li>
              <li>Use the website and services only for lawful purposes.</li>
              <li>Avoid activities that may disrupt, damage or compromise our website or services.</li>
              <li>Respect the intellectual property and legal rights of CademyX and third parties.</li>
            </ul>
            <p>
              CademyX shall not be responsible for delays, application rejections or other consequences arising from inaccurate information, incomplete documents or failure to meet institutional deadlines on the user&apos;s part.
            </p>
          </section>

          {/* Section 10 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#101F70] border-b border-[#DCE3FF] pb-2">
              10. Academic Integrity and Prohibited Activities
            </h2>
            <p>
              CademyX supports ethical academic practices and responsible educational guidance.
            </p>
            <p>Users must not:</p>
            <ul className="list-disc pl-5 sm:pl-6 space-y-2 text-sm sm:text-base text-[#26345C]">
              <li>Submit false academic credentials or professional experience.</li>
              <li>Misrepresent qualifications or eligibility.</li>
              <li>Attempt to obtain academic recognition through fraudulent means.</li>
              <li>Use our services for plagiarism, impersonation or academic misconduct.</li>
              <li>Misuse institutional names, logos, certificates or official documents.</li>
              <li>Attempt unauthorized access to our systems or information.</li>
              <li>Use our website for unlawful, misleading or fraudulent activities.</li>
            </ul>
            <p>
              CademyX reserves the right to refuse, suspend or discontinue services if any such activity is identified, subject to applicable law and contractual obligations.
            </p>
          </section>

          {/* Section 11 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#101F70] border-b border-[#DCE3FF] pb-2">
              11. Honorary Doctorate – Important Clarification
            </h2>
            <p>
              Honorary Doctorate recognition is different from an earned academic doctorate.
            </p>
            <p>
              An Honorary Doctorate is an honorary academic recognition that may be conferred by a university or authorized awarding institution in acknowledgement of exceptional professional achievements, leadership, contributions to society or other distinguished accomplishments.
            </p>
            <p>
              Users interested in an Honorary Doctorate should understand that:
            </p>
            <ul className="list-disc pl-5 sm:pl-6 space-y-2 text-sm sm:text-base text-[#26345C]">
              <li>Honorary recognition is subject to the policies and discretion of the awarding institution.</li>
              <li>CademyX may provide guidance regarding the nomination, application or relevant institutional process.</li>
              <li>Payment for advisory or application-related services does not guarantee nomination, selection or conferment.</li>
              <li>An Honorary Doctorate is not equivalent to an earned PhD or other research doctorate.</li>
              <li>Honorary recognition does not automatically provide academic, professional, employment or regulatory eligibility associated with an earned doctoral qualification.</li>
              <li>The recognition, title, certificate and associated privileges are determined by the awarding institution.</li>
            </ul>
            <p>
              Users should independently verify the awarding institution, the nature of the recognition and its intended use before proceeding.
            </p>
          </section>

          {/* Section 12 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#101F70] border-b border-[#DCE3FF] pb-2">
              12. No Guarantee of Admission or Career Outcomes
            </h2>
            <p>
              CademyX strives to provide reliable academic information and structured guidance. However, we do not guarantee:
            </p>
            <ul className="list-disc pl-5 sm:pl-6 space-y-2 text-sm sm:text-base text-[#26345C]">
              <li>Admission into any specific university or programme.</li>
              <li>Approval of an application or research proposal.</li>
              <li>Selection for scholarships, fellowships or other funding opportunities.</li>
              <li>Successful completion of a programme.</li>
              <li>Awarding of a degree, certificate or honorary recognition.</li>
              <li>Employment, salary increases, promotions or career advancement.</li>
              <li>Recognition or acceptance of a qualification by any particular employer, regulator or institution.</li>
            </ul>
            <p>
              All such decisions depend on the relevant institution, its policies, eligibility criteria, academic standards and other applicable factors.
            </p>
            <p>
              Our services are intended to support informed decision-making and do not replace the independent decision-making authority of educational institutions.
            </p>
          </section>

          {/* Section 13 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#101F70] border-b border-[#DCE3FF] pb-2">
              13. Third-Party Institutions, Websites and Services
            </h2>
            <p>
              Our website may reference or link to universities, colleges, certification providers, payment gateways, educational platforms and other third-party websites.
            </p>
            <p>
              These third parties operate independently and may have their own policies, eligibility conditions, fees, timelines and terms of service.
            </p>
            <p>
              CademyX does not control the internal operations, academic decisions, policies or website content of independent third parties.
            </p>
            <p>
              Any relationship, admission, enrollment, certification or payment directly involving a third party may be governed by a separate agreement between the user and that third party.
            </p>
            <p>Users should review the applicable third-party terms before proceeding.</p>
          </section>

          {/* Section 14 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#101F70] border-b border-[#DCE3FF] pb-2">
              14. Intellectual Property Rights
            </h2>
            <p>
              All content available on the CademyX website, unless otherwise indicated, is owned by or licensed to CademyX and is protected under applicable intellectual property laws.
            </p>
            <p>This includes:</p>
            <ul className="list-disc pl-5 sm:pl-6 space-y-2 text-sm sm:text-base text-[#26345C]">
              <li>Website design and layout.</li>
              <li>Text, written content and articles.</li>
              <li>Logos, trademarks and brand elements.</li>
              <li>Graphics, photographs and illustrations.</li>
              <li>Videos and other multimedia content.</li>
              <li>Website functionality and related materials.</li>
            </ul>
            <p>
              Users may access and use website content for personal, non-commercial and informational purposes.
            </p>
            <p>Without prior written permission from the rightful owner, users must not:</p>
            <ul className="list-disc pl-5 sm:pl-6 space-y-2 text-sm sm:text-base text-[#26345C]">
              <li>Copy or reproduce website content for commercial use.</li>
              <li>Republish or redistribute our content.</li>
              <li>Sell, license or commercially exploit our materials.</li>
              <li>Modify or create derivative works from protected content.</li>
              <li>Use CademyX trademarks, logos or brand assets without authorization.</li>
            </ul>
            <p>All rights not expressly granted are reserved.</p>
          </section>

          {/* Section 15 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#101F70] border-b border-[#DCE3FF] pb-2">
              15. Website Usage and Prohibited Conduct
            </h2>
            <p>You agree not to:</p>
            <ul className="list-disc pl-5 sm:pl-6 space-y-2 text-sm sm:text-base text-[#26345C]">
              <li>Use the website for unlawful or fraudulent activities.</li>
              <li>Attempt to gain unauthorized access to website systems or databases.</li>
              <li>Upload malicious software, viruses or harmful code.</li>
              <li>Interfere with website functionality or security.</li>
              <li>Collect or misuse information belonging to other users.</li>
              <li>Use automated tools to scrape or extract website content without authorization.</li>
              <li>Impersonate CademyX, its employees, partners or other users.</li>
              <li>Publish misleading, defamatory, abusive or unlawful content through our platforms.</li>
            </ul>
            <p>
              CademyX reserves the right to restrict access or take appropriate legal action in cases of misuse.
            </p>
          </section>

          {/* Section 16 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#101F70] border-b border-[#DCE3FF] pb-2">
              16. Website Availability and Accuracy
            </h2>
            <p>
              We make reasonable efforts to maintain the accuracy, reliability and availability of our website.
            </p>
            <p>However, we do not guarantee that:</p>
            <ul className="list-disc pl-5 sm:pl-6 space-y-2 text-sm sm:text-base text-[#26345C]">
              <li>The website will always remain available without interruption.</li>
              <li>All information will be free from errors or omissions.</li>
              <li>Website functionality will be compatible with every device or browser.</li>
              <li>External links and third-party platforms will remain operational.</li>
              <li>Technical issues, maintenance or service interruptions will never occur.</li>
            </ul>
            <p>
              We may update, modify or temporarily suspend any part of the website for maintenance, security or operational reasons.
            </p>
          </section>

          {/* Section 17 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#101F70] border-b border-[#DCE3FF] pb-2">
              17. Limitation of Liability
            </h2>
            <p>
              To the maximum extent permitted by applicable law, CademyX shall not be liable for losses arising from:
            </p>
            <ul className="list-disc pl-5 sm:pl-6 space-y-2 text-sm sm:text-base text-[#26345C]">
              <li>Decisions made independently by universities or educational institutions.</li>
              <li>Admission rejection or failure to meet institutional eligibility requirements.</li>
              <li>Changes in programme structures, fees, policies or admission deadlines made by third parties.</li>
              <li>Inaccurate or incomplete information submitted by users.</li>
              <li>Delays caused by universities, government authorities, payment providers or other external parties.</li>
              <li>Temporary website interruptions or technical failures beyond our reasonable control.</li>
              <li>Decisions made by users based on general educational information available on our website.</li>
            </ul>
            <p>
              Nothing in these Terms shall exclude or restrict liability where such exclusion or restriction is prohibited by applicable law, including liability arising from fraud, wilful misconduct or other non-excludable obligations.
            </p>
          </section>

          {/* Section 18 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#101F70] border-b border-[#DCE3FF] pb-2">
              18. Indemnification
            </h2>
            <p>
              To the extent permitted by applicable law, you agree to indemnify and hold CademyX and its authorized representatives harmless against third-party claims, losses, liabilities or reasonable expenses arising from:
            </p>
            <ul className="list-disc pl-5 sm:pl-6 space-y-2 text-sm sm:text-base text-[#26345C]">
              <li>Your breach of these Terms &amp; Conditions.</li>
              <li>Submission of forged, fraudulent or misleading information.</li>
              <li>Your unlawful use of the website or services.</li>
              <li>Violation of third-party intellectual property or legal rights.</li>
              <li>Misuse of services or unauthorized activities carried out through your account.</li>
            </ul>
            <p>
              This provision will not apply to the extent that the relevant loss results from CademyX&apos;s own unlawful conduct or other liability that cannot legally be excluded.
            </p>
          </section>

          {/* Section 19 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#101F70] border-b border-[#DCE3FF] pb-2">
              19. Privacy and Data Protection
            </h2>
            <p>
              Your use of our website and services is also governed by our Privacy Policy.
            </p>
            <p>
              Our Privacy Policy explains how we collect, use, process, store and protect your personal information.
            </p>
            <p>
              By using our services, you acknowledge that your personal information may be processed in accordance with our Privacy Policy and applicable data protection laws.
            </p>
            <p>
              You can review our Privacy Policy at:{' '}
              <Link
                href="/privacy-policy"
                className="font-semibold text-[#182A9A] hover:underline break-all"
              >
                https://cademyx.com/privacy-policy
              </Link>
            </p>
          </section>

          {/* Section 20 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#101F70] border-b border-[#DCE3FF] pb-2">
              20. Suspension and Termination of Services
            </h2>
            <p>
              CademyX reserves the right to suspend, restrict or discontinue access to its website or services where:
            </p>
            <ul className="list-disc pl-5 sm:pl-6 space-y-2 text-sm sm:text-base text-[#26345C]">
              <li>A user violates these Terms &amp; Conditions.</li>
              <li>Fraudulent, misleading or unauthorized activities are identified.</li>
              <li>False or forged documents are submitted.</li>
              <li>A user engages in abusive or unlawful conduct.</li>
              <li>Continued service delivery becomes legally or operationally impracticable.</li>
            </ul>
            <p>Where appropriate, we may provide notice before taking such action.</p>
            <p>
              Termination will not affect any rights, payment obligations or liabilities accrued before termination. Any refund following termination will be assessed under the applicable written service agreement and applicable law.
            </p>
          </section>

          {/* Section 21 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#101F70] border-b border-[#DCE3FF] pb-2">
              21. Force Majeure
            </h2>
            <p>
              CademyX shall not be held responsible for delays or failure to perform obligations to the extent caused by circumstances beyond its reasonable control.
            </p>
            <p>
              Such circumstances may include natural disasters, pandemics, government restrictions, war, civil unrest, internet or telecommunications failures, cyber incidents, strikes, institutional shutdowns or other unforeseen events.
            </p>
            <p>
              We will make reasonable efforts to minimize the impact of such events and resume affected services when practicable.
            </p>
          </section>

          {/* Section 22 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#101F70] border-b border-[#DCE3FF] pb-2">
              22. Governing Law and Jurisdiction
            </h2>
            <p>
              These Terms &amp; Conditions shall be governed by and interpreted in accordance with the laws of India.
            </p>
            <p>
              Any dispute arising from or relating to the use of our website or services shall be subject to the jurisdiction of the competent courts in Noida, Uttar Pradesh, India, subject to applicable laws governing jurisdiction and dispute resolution.
            </p>
            <p>
              Nothing in this clause limits any statutory rights or remedies available to users under applicable law.
            </p>
          </section>

          {/* Section 23 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#101F70] border-b border-[#DCE3FF] pb-2">
              23. Changes to These Terms &amp; Conditions
            </h2>
            <p>
              CademyX reserves the right to modify, update or replace these Terms &amp; Conditions at any time.
            </p>
            <p>
              Updated terms will be published on this page with a revised &quot;Last Updated&quot; date.
            </p>
            <p>
              Your continued use of the website or services after such changes take effect will constitute acceptance of the revised Terms, to the extent permitted by applicable law.
            </p>
            <p>We encourage users to review this page periodically.</p>
          </section>

          {/* Section 24 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#101F70] border-b border-[#DCE3FF] pb-2">
              24. Severability
            </h2>
            <p>
              If any provision of these Terms &amp; Conditions is found to be invalid, unlawful or unenforceable by a competent authority, the remaining provisions shall continue to remain in effect to the extent legally permissible.
            </p>
          </section>

          {/* Section 25 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#101F70] border-b border-[#DCE3FF] pb-2">
              25. Entire Agreement
            </h2>
            <p>
              These Terms &amp; Conditions, together with our Privacy Policy and any applicable written service agreement, payment terms or programme-specific conditions, constitute the agreement governing your use of the relevant CademyX website and services.
            </p>
            <p>
              Where a specific written agreement contains additional terms for a particular service, those terms will apply to that service to the extent of any inconsistency, subject to applicable law.
            </p>
          </section>

          {/* Section 26 */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#101F70] border-b border-[#DCE3FF] pb-2">
              26. Contact Information
            </h2>
            <p>
              For questions, clarifications, complaints or concerns regarding these Terms &amp; Conditions, please contact us:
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
                  <strong>Office Address:</strong> Office No. B11, A-1, A Block, Sector 59, Noida, Uttar Pradesh 201309, India.
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-4 w-4 text-[#182A9A] shrink-0" aria-hidden="true" />
                <span>
                  <strong>Business Hours:</strong> Monday to Saturday, 10:00 AM to 7:00 PM.
                </span>
              </div>
            </div>
          </section>

          {/* Closing Trust Note */}
          <div className="not-prose p-6 rounded-2xl bg-[#101F70] text-white border border-[#DCE3FF]/20 shadow-md">
            <p className="text-sm font-extrabold tracking-tight text-white mb-1">
              Thank you for choosing CademyX.
            </p>
            <p className="text-xs sm:text-sm text-[#DCE3FF]/90 leading-relaxed">
              We are committed to providing transparent academic guidance and helping you make informed decisions about your educational journey.
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
}
