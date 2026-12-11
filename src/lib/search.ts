import { programs } from '@/data/programs';
import { SUBJECT_CATEGORIES } from '@/data/categories';
import { blogPosts } from '@/data/blog';

export type SearchResultType = 'Programme' | 'Blog' | 'Page';

export interface SearchDocument {
  id: string;
  type: SearchResultType;
  category: string;
  title: string;
  description: string;
  url: string;
  keywords: string[];
  body: string;
  boost?: number;
}

export interface SearchResultItem {
  id: string;
  type: SearchResultType;
  category: string;
  title: string;
  description: string;
  url: string;
  score: number;
}

export const POPULAR_SEARCH_TOPICS: string[] = [
  'Honorary Doctorate',
  'PhD Admission',
  'DBA Program',
  'Artificial Intelligence',
  'Data Science',
  'Management & Business',
  'Career opportunities',
  'Research programmes',
];

export const EMPTY_STATE_SUGGESTIONS: Array<Omit<SearchResultItem, 'score'>> = [
  {
    id: 'quick-honorary-doctorate',
    type: 'Programme',
    category: 'Doctorate',
    title: 'Honorary Doctorate',
    description:
      'Institutional recognition pathway for accomplished leaders, innovators, and public contributors.',
    url: '/programs/honorary-doctorate',
  },
  {
    id: 'quick-phd-admission',
    type: 'Programme',
    category: 'Doctorate',
    title: 'PhD Admission Program',
    description:
      'Doctoral research guidance, proposal structuring, and academic admission support.',
    url: '/programs/phd-admission-program',
  },
  {
    id: 'quick-dba-program',
    type: 'Programme',
    category: 'Doctorate',
    title: 'DBA Program',
    description:
      'Doctor of Business Administration guidance for senior professionals pursuing applied research.',
    url: '/programs/dba-program',
  },
  {
    id: 'quick-blog-pillar',
    type: 'Blog',
    category: 'Doctoral Education',
    title: 'Honorary Doctorate vs PhD vs DBA: Key Differences',
    description:
      'Compare purpose, eligibility, research requirements, recognition, and career relevance.',
    url: '/blog/honorary-doctorate-vs-phd-vs-dba',
  },
  {
    id: 'quick-consultation',
    type: 'Page',
    category: 'Advisory Services',
    title: 'Schedule a Consultation',
    description:
      'Book a 1-on-1 academic advisory session with the CademyX guidance team.',
    url: '/schedule-a-consultation',
  },
];

const PUBLIC_WEBSITE_PAGES: SearchDocument[] = [
  {
    id: 'page-home',
    type: 'Page',
    category: 'Website Page',
    title: 'CademyX Home — Academic Guidance & Doctoral Advisory',
    description:
      'Explore doctoral pathways, subject-based degree programmes, professional certifications, and academic mentorship.',
    url: '/',
    keywords: [
      'CademyX',
      'academic guidance',
      'doctoral programmes',
      'services',
      'advisory frameworks',
      'professional development',
      'career opportunities',
    ],
    body: 'Academic guidance mentorship services fast discovery doctoral pathways honorary doctorate PhD admission DBA certifications',
    boost: 5,
  },
  {
    id: 'page-about',
    type: 'Page',
    category: 'About CademyX',
    title: 'About CademyX — Mission, Educational Approach & Industries',
    description:
      'Learn about CademyX academic consultancy, core values, educational approach, and the professionals and industries we serve.',
    url: '/about',
    keywords: [
      'about',
      'mission',
      'vision',
      'services',
      'industries',
      'educational approach',
      'academic mentorship',
      'professional development',
    ],
    body: 'About CademyX brand story mission vision core values who we serve industries professionals executives researchers students',
    boost: 8,
  },
  {
    id: 'page-programs',
    type: 'Page',
    category: 'Programmes Directory',
    title: 'All Academic Programmes & Certifications',
    description:
      'Browse Doctorate pathways, 15 subject-based academic categories, and industry certifications.',
    url: '/programs',
    keywords: [
      'programmes',
      'programs',
      'courses',
      'degrees',
      'doctoral programmes',
      'certifications',
      'research programmes',
    ],
    body: 'Complete directory of Doctorate programmes, subject-based degrees, and professional certifications across 17 categories.',
    boost: 10,
  },
  {
    id: 'page-blog',
    type: 'Page',
    category: 'Editorial & Guides',
    title: 'CademyX Blog — Doctoral & Academic Insights',
    description:
      'Read in-depth guides on PhD vs DBA, Honorary Doctorates, working-professional doctorates, and academic pathways.',
    url: '/blog',
    keywords: [
      'blog',
      'articles',
      'guides',
      'doctoral education',
      'PhD vs DBA',
      'career opportunities',
      'research',
    ],
    body: 'Editorial guides and articles on doctoral education, research methodology, PhD admission, DBA research, and career growth.',
    boost: 8,
  },
  {
    id: 'page-consultation',
    type: 'Page',
    category: 'Advisory Services',
    title: 'Schedule a Consultation',
    description:
      'Book a 30-minute academic guidance and profile evaluation session with a CademyX advisor.',
    url: '/schedule-a-consultation',
    keywords: [
      'schedule',
      'consultation',
      'book',
      'appointment',
      'services',
      'advisory',
      'counselling',
    ],
    body: 'Schedule a 1-on-1 academic consultation via Calendly to discuss doctoral pathways, PhD admission, DBA, or subject programmes.',
    boost: 8,
  },
  {
    id: 'page-contact',
    type: 'Page',
    category: 'Support & Enquiries',
    title: 'Contact CademyX',
    description:
      'Get in touch with the CademyX academic guidance team by enquiry form, email, phone, or Noida office.',
    url: '/contact',
    keywords: [
      'contact',
      'enquiry',
      'support',
      'phone',
      'email',
      'address',
      'Noida',
      'services',
    ],
    body: 'Contact CademyX team for programme enquiries, PhD admission support, DBA guidance, and academic counselling.',
    boost: 8,
  },
  {
    id: 'page-privacy',
    type: 'Page',
    category: 'Legal',
    title: 'Privacy Policy',
    description: 'How CademyX collects, processes, and protects visitor and enquiry information.',
    url: '/privacy-policy',
    keywords: ['privacy policy', 'data protection', 'legal'],
    body: 'Privacy policy personal data enquiry handling cookies security CademyX',
  },
  {
    id: 'page-terms',
    type: 'Page',
    category: 'Legal',
    title: 'Terms & Conditions',
    description: 'Terms governing access to CademyX website and academic guidance services.',
    url: '/terms-and-conditions',
    keywords: ['terms', 'conditions', 'legal', 'services'],
    body: 'Terms and conditions CademyX academic guidance institutional independence',
  },
  {
    id: 'page-cookies',
    type: 'Page',
    category: 'Legal',
    title: 'Cookie Policy',
    description: 'Information about cookies and consent settings used on the CademyX website.',
    url: '/cookie-policy',
    keywords: ['cookie policy', 'cookies', 'legal'],
    body: 'Cookie policy essential analytics consent preferences CademyX',
  },
  {
    id: 'page-cookie-prefs',
    type: 'Page',
    category: 'Preferences',
    title: 'Cookie Preferences',
    description: 'Manage your CademyX website cookie and privacy consent settings.',
    url: '/cookie-preferences',
    keywords: ['cookie preferences', 'privacy settings', 'consent'],
    body: 'Manage cookie preferences accept reject customize CademyX',
  },
];

let cachedIndex: SearchDocument[] | null = null;

function buildSearchIndex(): SearchDocument[] {
  if (cachedIndex) return cachedIndex;

  const programDocs: SearchDocument[] = programs.map((p) => {
    const isFlagshipDoctorate =
      p.slug === 'honorary-doctorate' ||
      p.slug === 'phd-admission-program' ||
      p.slug === 'dba-program';

    return {
      id: `program-${p.slug}`,
      type: 'Programme',
      category: p.category,
      title: p.title,
      description: p.shortDescription || p.description,
      url: `/programs/${p.slug}`,
      keywords: [
        p.category,
        p.discipline || '',
        ...(p.highlights || []),
        ...(p.keyLearningAreas || []),
        ...(isFlagshipDoctorate ? ['doctoral programmes', 'research programmes'] : []),
      ].filter(Boolean),
      body: [
        p.description,
        p.intendedAudience || '',
        ...(p.learningOutcomes || []),
        ...(p.curriculumHighlights || []),
      ]
        .filter(Boolean)
        .join(' '),
      boost: isFlagshipDoctorate ? 18 : p.featured ? 8 : 0,
    };
  });

  const categoryDocs: SearchDocument[] = SUBJECT_CATEGORIES.map((c) => ({
    id: `category-${c.slug}`,
    type: 'Programme',
    category: 'Subject Category',
    title: c.name,
    description: c.description || c.tagline,
    url: `/program-categories/${c.slug}`,
    keywords: [
      c.name,
      c.tagline,
      ...c.popularCourses.map((pc) => pc.title),
      ...c.disciplines.map((d) => d.name),
    ],
    body: [
      c.overview,
      c.targetAudience,
      c.scholasticOutcomes,
      ...c.disciplines.flatMap((d) => [d.description, ...d.sampleTracks]),
    ].join(' '),
    boost: 10,
  }));

  const blogDocs: SearchDocument[] = blogPosts.map((post) => {
    const sectionText = post.content
      .flatMap((sec) => [
        sec.heading,
        ...sec.paragraphs,
        ...(sec.bulletPoints || []),
        ...(sec.subsections?.flatMap((sub) => [
          sub.heading,
          ...sub.paragraphs,
          ...(sub.bulletPoints || []),
          ...(sub.orderedList || []),
        ]) || []),
        ...(sec.closingParagraphs || []),
      ])
      .join(' ');

    return {
      id: `blog-${post.slug}`,
      type: 'Blog',
      category: post.category,
      title: post.title,
      description: post.excerpt,
      url: `/blog/${post.slug}`,
      keywords: [...(post.keywords || []), post.category, post.author.name],
      body: [...(post.introParagraphs || []), sectionText].join(' '),
      boost: 12,
    };
  });

  cachedIndex = [...programDocs, ...categoryDocs, ...blogDocs, ...PUBLIC_WEBSITE_PAGES];
  return cachedIndex;
}

function normalize(str: string): string {
  return str.toLowerCase().replace(/\s+/g, ' ').trim();
}

export function searchWebsite(query: string, limit?: number): SearchResultItem[] {
  const cleanQuery = normalize(query);
  if (!cleanQuery) return [];

  const tokens = cleanQuery.split(' ').filter((t) => t.length > 0);
  if (tokens.length === 0) return [];

  const index = buildSearchIndex();
  const scored: SearchResultItem[] = [];

  for (const doc of index) {
    const titleLower = normalize(doc.title);
    const categoryLower = normalize(doc.category);
    const descLower = normalize(doc.description);
    const keywordsLower = normalize(doc.keywords.join(' '));
    const bodyLower = normalize(doc.body);
    const urlLower = normalize(doc.url);

    const combined = `${titleLower} ${categoryLower} ${keywordsLower} ${descLower} ${bodyLower} ${urlLower}`;

    // All query tokens must appear somewhere in the document for crisp relevance
    const allTokensMatch = tokens.every((token) => combined.includes(token));
    if (!allTokensMatch) continue;

    let score = doc.boost ?? 0;

    // Exact or phrase matches on title
    if (titleLower === cleanQuery) {
      score += 140;
    } else if (titleLower.startsWith(cleanQuery)) {
      score += 105;
    } else if (titleLower.includes(cleanQuery)) {
      score += 80;
    }

    // Phrase matches on category / keywords / description
    if (categoryLower.includes(cleanQuery)) score += 55;
    if (keywordsLower.includes(cleanQuery)) score += 50;
    if (descLower.includes(cleanQuery)) score += 35;
    if (bodyLower.includes(cleanQuery)) score += 15;

    // Per-token scoring
    for (const token of tokens) {
      if (titleLower.includes(token)) score += 28;
      if (categoryLower.includes(token)) score += 16;
      if (keywordsLower.includes(token)) score += 14;
      if (descLower.includes(token)) score += 8;
      if (bodyLower.includes(token)) score += 3;
    }

    scored.push({
      id: doc.id,
      type: doc.type,
      category: doc.category,
      title: doc.title,
      description: doc.description,
      url: doc.url,
      score,
    });
  }

  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.title.length - b.title.length;
  });

  return typeof limit === 'number' ? scored.slice(0, limit) : scored;
}
