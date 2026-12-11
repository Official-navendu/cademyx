export interface BlogAuthor {
  name: string;
  role: string;
  avatar?: string;
}

export interface BlogTableOfContentsItem {
  id: string;
  title: string;
}

export interface BlogSubsection {
  heading: string;
  paragraphs: string[];
  bulletPoints?: string[];
  orderedList?: string[];
}

export interface BlogContentSection {
  sectionId: string;
  heading: string;
  subheading?: string;
  paragraphs: string[];
  callout?: {
    type: 'quote' | 'highlight' | 'insight';
    text: string;
    citation?: string;
  };
  bulletPoints?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
  subsections?: BlogSubsection[];
  closingParagraphs?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  /** Optional search-optimised title (<=60 chars incl. brand); falls back to `title`. */
  seoTitle?: string;
  /** Optional meta description (<=160 chars); falls back to `excerpt`. */
  seoDescription?: string;
  /** Optional target keywords for the article. */
  keywords?: string[];
  category: string;
  excerpt: string;
  publishedAt: string;
  /** Optional ISO date string (YYYY-MM-DD) for exact schema/sitemap dates independent of timezone. */
  publishedDateIso?: string;
  readTime: string;
  author: BlogAuthor;
  coverImage: string;
  coverImageAlt?: string;
  introParagraphs?: string[];
  tableOfContents: BlogTableOfContentsItem[];
  keyTakeaways: string[];
  content: BlogContentSection[];
}
