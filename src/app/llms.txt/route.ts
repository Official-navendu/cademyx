import { BRAND, CONTACT_INFO } from '@/lib/constants';
import { getSiteUrl } from '@/lib/metadata';
import { SUBJECT_CATEGORIES } from '@/data/categories';
import { DOCTORATE_PROGRAMS, CERTIFICATION_PROGRAMS } from '@/data/programs';
import { blogPosts } from '@/data/blog';

/**
 * /llms.txt (https://llmstxt.org): a plain Markdown map of the site for AI
 * assistants. Generated from the same data the pages use, so it only states
 * what the website already publishes. It does not guarantee AI visibility.
 */
export function GET() {
  const site = getSiteUrl();
  const url = (path: string) => `${site}${path}`;
  const oneLine = (text: string) => text.replace(/\s+/g, ' ').trim();

  const lines: string[] = [
    `# ${BRAND.name}`,
    '',
    `> ${BRAND.description}`,
    '',
    `${BRAND.name} is an independent academic guidance platform based in ${CONTACT_INFO.city}, ${CONTACT_INFO.state}, ${CONTACT_INFO.country}. It does not itself operate as a university or degree-awarding institution: admission decisions, certification and the awarding of degrees are the responsibility of the respective institutions or awarding bodies, and ${BRAND.name} does not guarantee admission. See the [terms and conditions](${url('/terms-and-conditions')}).`,
    '',
    '## Key pages',
    '',
    `- [Home](${url('/')}): overview of ${BRAND.name} academic guidance and program advisory`,
    `- [About ${BRAND.name}](${url('/about')}): mission, values and advisory approach`,
    `- [All programs](${url('/programs')}): every program ${BRAND.name} provides guidance for`,
    `- [Schedule a consultation](${url('/schedule-a-consultation')}): book a one-to-one advisory session`,
    `- [Contact](${url('/contact')}): email, phone, WhatsApp and office address`,
    `- [Blog](${url('/blog')}): academic planning guides`,
    '',
    '## Program categories',
    '',
    ...SUBJECT_CATEGORIES.map(
      (c) => `- [${c.name}](${url(`/program-categories/${c.slug}`)}): ${oneLine(c.description)}`
    ),
    '',
    '## Doctorate guidance',
    '',
    ...DOCTORATE_PROGRAMS.map((p) => `- [${p.title}](${url(`/programs/${p.slug}`)}): ${oneLine(p.shortDescription)}`),
    '',
    '## Certification guidance',
    '',
    ...CERTIFICATION_PROGRAMS.map((p) => `- [${p.title}](${url(`/programs/${p.slug}`)}): ${oneLine(p.shortDescription)}`),
    '',
    '## Guides',
    '',
    ...blogPosts.map((p) => `- [${p.title}](${url(`/blog/${p.slug}`)}): ${oneLine(p.excerpt)}`),
    '',
    '## Contact',
    '',
    `- Email: ${CONTACT_INFO.primaryEmail}`,
    `- Phone and WhatsApp: ${CONTACT_INFO.phoneDisplay}`,
    `- Address: ${CONTACT_INFO.address}`,
    '',
    '## Optional',
    '',
    `- [Sitemap](${url('/sitemap.xml')}): full list of indexable pages, including every individual program page`,
    `- [Privacy policy](${url('/privacy-policy')})`,
    `- [Terms and conditions](${url('/terms-and-conditions')})`,
    `- [Cookie policy](${url('/cookie-policy')})`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
