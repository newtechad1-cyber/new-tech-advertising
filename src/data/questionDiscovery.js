// Curated entrances to existing answers; never create a new URL for a keyword variation.
export const QUESTION_DISCOVERY_PAGES = [
  { page: '/', heading: 'Start with a question you already have.', introduction: 'Read a practical answer, see an example, and decide what would help your business next.', slugs: ['where-should-i-start-with-ai', 'how-can-my-business-show-up-in-chatgpt-and-ai-search', 'how-can-ai-help-with-customer-follow-up'] },
  { page: '/knowledge', heading: 'Find a useful answer before choosing a tool.', introduction: 'These questions connect a practical starting point to the deeper NTA teaching.', slugs: ['where-should-i-start-with-ai', 'what-ai-tools-does-a-small-business-really-need', 'how-can-ai-help-with-social-media-for-my-business'] },
  { page: '/practical-ai-for-small-business', heading: 'Put AI to work on one clear job.', introduction: 'Start small, use approved information, and check the result before expanding the work.', slugs: ['where-should-i-start-with-ai', 'what-ai-tools-does-a-small-business-really-need', 'what-can-chatgpt-do-for-a-small-business'] },
  { page: '/ai-seo', heading: 'Understand what it takes to be found.', introduction: 'Connect search visibility to useful website answers and the business response that follows.', slugs: ['how-can-my-business-show-up-in-chatgpt-and-ai-search', 'why-isnt-my-website-generating-leads', 'how-do-i-know-whether-my-marketing-is-working'] },
  { page: '/streaming-tv-advertising', heading: 'Decide how advertising fits the business.', introduction: 'Use these answers to connect the audience, spending decision, and evidence you need.', slugs: ['should-a-small-business-still-advertise-on-tv', 'what-should-i-do-with-my-first-500-marketing-budget', 'how-do-i-know-whether-my-marketing-is-working'] },
];

// Dates describe the substantive content/link or thumbnail repairs in this release.
export const SEARCH_RECOVERY_CONTENT_DATE = '2026-12-05';
export const SEARCH_RECOVERY_CHANGED_PAGES = [
  ...QUESTION_DISCOVERY_PAGES.map(item => item.page),
  '/growth-show/they-sold-me-the-tools-they-didnt-give-me-a-system',
  '/growth-show/i-didnt-set-out-to-build-an-ai-team',
  '/growth-show/nta-growth-show-episode-2',
];
