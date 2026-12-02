import type { MetadataRoute } from 'next';

/**
 * Crawler access policy.
 *
 * SEARCH crawlers (always allowed): they fetch pages so they can appear in search
 * results or AI answers that link back to cademyx.com.
 *   - Googlebot, Bingbot: Google Search and Bing (Bing also powers Copilot answers)
 *   - OAI-SearchBot: ChatGPT search results
 *   - ChatGPT-User: pages fetched when a ChatGPT user asks about them
 *   - PerplexityBot / Perplexity-User: Perplexity answers
 *   - Claude-SearchBot / Claude-User: Claude search and user-requested fetches
 *   - Applebot: Siri / Spotlight
 *   - DuckDuckBot
 *
 * AI TRAINING crawlers (owner's choice): they collect content to train AI models.
 * Blocking them does NOT remove the site from Google Search, Bing, ChatGPT search
 * or Perplexity, which use the search crawlers above.
 *   - GPTBot (OpenAI model training), Google-Extended (Gemini training; not a
 *     separate crawler, Googlebot honours it), CCBot (Common Crawl), ClaudeBot,
 *     Applebot-Extended, meta-externalagent, Bytespider, Amazonbot
 *
 * Default: allowed, which matches the site's previous robots.txt (everything open).
 * To block them, set AI_TRAINING_CRAWLERS=disallow in the deployment environment.
 */
const SEARCH_CRAWLERS = [
  'Googlebot',
  'Bingbot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'PerplexityBot',
  'Perplexity-User',
  'Claude-SearchBot',
  'Claude-User',
  'Applebot',
  'DuckDuckBot',
];

const AI_TRAINING_CRAWLERS = [
  'GPTBot',
  'Google-Extended',
  'CCBot',
  'ClaudeBot',
  'anthropic-ai',
  'Applebot-Extended',
  'meta-externalagent',
  'Bytespider',
  'Amazonbot',
];

const PRIVATE_PATHS = ['/api/'];

export default function robots(): MetadataRoute.Robots {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://cademyx.com').replace(/\/+$/, '');
  const blockTraining = process.env.AI_TRAINING_CRAWLERS?.trim().toLowerCase() === 'disallow';

  return {
    rules: [
      { userAgent: SEARCH_CRAWLERS, allow: '/', disallow: PRIVATE_PATHS },
      blockTraining
        ? { userAgent: AI_TRAINING_CRAWLERS, disallow: '/' }
        : { userAgent: AI_TRAINING_CRAWLERS, allow: '/', disallow: PRIVATE_PATHS },
      { userAgent: '*', allow: '/', disallow: PRIVATE_PATHS },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
