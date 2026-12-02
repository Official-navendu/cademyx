export interface BlogAuthor {
  name: string;
  role: string;
  avatar?: string;
}

export interface BlogTableOfContentsItem {
  id: string;
  title: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  /** Optional search-optimised title (≤60 chars incl. brand); falls back to `title`. */
  seoTitle?: string;
  /** Optional meta description (≤160 chars); falls back to `excerpt`. */
  seoDescription?: string;
  /** Optional target keywords for the article. */
  keywords?: string[];
  category: string;
  excerpt: string;
  publishedAt: string;
  readTime: string;
  author: BlogAuthor;
  coverImage: string;
  tableOfContents: BlogTableOfContentsItem[];
  keyTakeaways: string[];
  content: {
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
  }[];
}
