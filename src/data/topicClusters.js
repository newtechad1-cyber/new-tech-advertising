/**
 * R0.7 — Topical Authority Map (refreshed 2026-12-08 around the Knowledge Library)
 * Defines topic clusters for SEO and AI search authority.
 * Each cluster has a pillar page and supporting content that
 * creates depth signals for Google and AI systems.
 *
 * Structure: Pillar → Supporting pages → Related articles → Videos
 * This file drives both the TopicalAuthorityMap component
 * and the internal linking recommendations engine.
 */

export const TOPIC_CLUSTERS = [
  {
    id: 'ai-search-visibility',
    name: 'AI Search & Visibility',
    description: 'How customers now find businesses through search and AI answers, and what makes a business easy to understand',
    icon: 'Search',
    color: 'blue',
    pillar: {
      title: 'What Is GEO? Getting Your Business Ready for AI Search',
      slug: 'what-is-geo-getting-your-business-ready-for-ai-search',
      url: '/knowledge/ai-foundations/what-is-geo-getting-your-business-ready-for-ai-search',
      type: 'lesson',
    },
    supporting: [
      { title: 'How can my business show up in ChatGPT and AI search?', url: '/knowledge/questions/how-can-my-business-show-up-in-chatgpt-and-ai-search', type: 'question', relationship: 'entry-point' },
      { title: 'I asked AI to SEO my website. Why wasn’t that enough?', url: '/knowledge/questions/why-didnt-asking-ai-to-seo-my-website-work', type: 'question', relationship: 'entry-point' },
      { title: 'AI Is Changing How Customers Find Businesses', url: '/knowledge/what-is-digital-trust/ai-is-changing-how-customers-find-businesses', type: 'lesson', relationship: 'education' },
      { title: 'AI Visibility Basics', url: '/ai-visibility-basics', type: 'article', relationship: 'education' },
      { title: 'Getting found on Google and in AI search', url: '/ai-seo', type: 'service', relationship: 'solution' },
    ],
    buyer_stages: ['Awareness', 'Consideration'],
    keywords: ['AI search optimization', 'SEO vs AI', 'AI visibility', 'Google AI Overview', 'zero click search', 'GEO'],
  },
  {
    id: 'digital-trust-authority',
    name: 'Digital Trust & Authority',
    description: 'How customers decide who to trust, online and in person',
    icon: 'Shield',
    color: 'emerald',
    pillar: {
      title: 'What Is Digital Trust?',
      slug: 'what-is-digital-trust',
      url: '/knowledge/what-is-digital-trust/what-is-digital-trust',
      type: 'lesson',
    },
    supporting: [
      { title: 'How do I build customer trust?', url: '/knowledge/questions/how-do-i-build-customer-trust', type: 'question', relationship: 'entry-point' },
      { title: 'What do customers check before they contact a business?', url: '/knowledge/questions/what-do-customers-check-before-contacting-a-business', type: 'question', relationship: 'entry-point' },
      { title: 'How Customers Decide Who to Trust', url: '/knowledge/how-customers-decide-who-to-trust', type: 'collection', relationship: 'deep-dive' },
      { title: 'Reputation Is Now a Growth Engine', url: '/reputation-is-now-a-growth-engine', type: 'article', relationship: 'extension' },
      { title: 'Web Accessibility Builds Trust', url: '/web-accessibility-trust', type: 'article', relationship: 'extension' },
      { title: 'Accessible Websites', url: '/ada-website-compliance', type: 'service', relationship: 'solution' },
    ],
    buyer_stages: ['Awareness', 'Consideration'],
    keywords: ['digital trust', 'online reputation', 'web accessibility', 'customer trust', 'review management', 'ADA compliance'],
  },
  {
    id: 'ai-local-marketing',
    name: 'Practical AI for Small Business',
    description: 'Putting AI to work on real jobs, with the owner and team keeping judgment',
    icon: 'Zap',
    color: 'purple',
    pillar: {
      title: 'Start With the Work, Not the Tool',
      slug: 'start-with-the-work-not-the-tool',
      url: '/knowledge/ai-foundations/start-with-the-work-not-the-tool',
      type: 'lesson',
    },
    supporting: [
      { title: 'Where should I start with AI?', url: '/knowledge/questions/where-should-i-start-with-ai', type: 'question', relationship: 'entry-point' },
      { title: 'Can AI help a small business compete with bigger companies?', url: '/knowledge/questions/can-ai-help-a-small-business-compete-with-bigger-companies', type: 'question', relationship: 'entry-point' },
      { title: 'Do I have to become an AI expert to benefit from it?', url: '/knowledge/questions/do-i-have-to-learn-ai-myself', type: 'question', relationship: 'entry-point' },
      { title: 'AI Foundations', url: '/knowledge/ai-foundations', type: 'collection', relationship: 'deep-dive' },
      { title: 'Practical AI help', url: '/practical-ai-for-small-business', type: 'service', relationship: 'solution' },
      { title: 'Putting AI to work on your marketing', url: '/ai-marketing-platform', type: 'service', relationship: 'solution' },
    ],
    buyer_stages: ['Awareness', 'Consideration', 'Decision'],
    keywords: ['small business AI', 'practical AI', 'AI for small business', 'marketing automation', 'AI teammate'],
  },
  {
    id: 'content-video-strategy',
    name: 'Content & Video Strategy',
    description: 'Turning customer questions and real stories into content that teaches',
    icon: 'Play',
    color: 'rose',
    pillar: {
      title: 'Customer Questions Reveal What the Business Should Teach',
      slug: 'customer-questions-reveal-what-the-business-should-teach',
      url: '/knowledge/turning-what-a-business-knows-into-an-asset/customer-questions-reveal-what-the-business-should-teach',
      type: 'lesson',
    },
    supporting: [
      { title: 'What content should a small business create?', url: '/knowledge/questions/what-content-should-a-small-business-create', type: 'question', relationship: 'entry-point' },
      { title: 'Stories Turn Experience Into Understanding', url: '/knowledge/turning-what-a-business-knows-into-an-asset/stories-turn-experience-into-understanding', type: 'lesson', relationship: 'education' },
      { title: 'Video that explains your work', url: '/ai-video-marketing', type: 'service', relationship: 'solution' },
      { title: 'Social media that fits your business', url: '/ai-social-media', type: 'service', relationship: 'solution' },
      { title: 'NTA Journal', url: '/journal', type: 'collection', relationship: 'example' },
      { title: 'Growth Show', url: '/growth-show', type: 'collection', relationship: 'example' },
    ],
    buyer_stages: ['Consideration', 'Decision'],
    keywords: ['video marketing small business', 'content strategy', 'social media content', 'video storytelling', 'customer questions'],
  },
  {
    id: 'small-business-growth',
    name: 'Small Business Growth Systems',
    description: 'Why growth comes from connected systems rather than more marketing alone',
    icon: 'TrendingUp',
    color: 'amber',
    pillar: {
      title: 'Why Growth Is a System',
      slug: 'why-growth-is-a-system',
      url: '/knowledge/truth-about-business-growth/why-growth-is-a-system',
      type: 'lesson',
    },
    supporting: [
      { title: 'What is a growth system, and does a small business need one?', url: '/knowledge/questions/what-is-a-growth-system', type: 'question', relationship: 'entry-point' },
      { title: 'Why isn’t more advertising growing my business?', url: '/knowledge/questions/why-isnt-more-advertising-growing-my-business', type: 'question', relationship: 'problem' },
      { title: 'Growth Systems vs. Campaigns', url: '/growth-systems-vs-campaigns', type: 'article', relationship: 'philosophy' },
      { title: 'Digital Risks Nobody Warns About', url: '/digital-risks', type: 'article', relationship: 'problem' },
      { title: 'Growth Conversation', url: '/growth-conversation', type: 'tool', relationship: 'entry-point' },
      { title: 'Finding where leads are lost', url: '/local-lead-systems', type: 'service', relationship: 'execution' },
    ],
    buyer_stages: ['Awareness', 'Consideration', 'Decision'],
    keywords: ['business growth systems', 'marketing ROI', 'growth roadmap', 'local business growth'],
  },
  {
    id: 'customer-relationships',
    name: 'Customer Relationships & Follow-Up',
    description: 'What happens after the sale: follow-up, feedback and referrals',
    icon: 'Users',
    color: 'emerald',
    pillar: {
      title: 'The Sale Is the Beginning, Not the End',
      slug: 'the-sale-is-the-beginning-not-the-end',
      url: '/knowledge/how-businesses-turn-trust-into-lasting-relationships/the-sale-is-the-beginning-not-the-end',
      type: 'lesson',
    },
    supporting: [
      { title: 'How can AI help with customer follow-up?', url: '/knowledge/questions/how-can-ai-help-with-customer-follow-up', type: 'question', relationship: 'entry-point' },
      { title: 'How do I get more referrals for my business?', url: '/knowledge/questions/how-do-i-get-more-referrals', type: 'question', relationship: 'entry-point' },
      { title: 'What should I do with customer feedback and complaints?', url: '/knowledge/questions/what-should-i-do-with-customer-feedback', type: 'question', relationship: 'entry-point' },
      { title: 'Follow-up and back-office systems', url: '/back-office-solutions', type: 'service', relationship: 'solution' },
    ],
    buyer_stages: ['Consideration', 'Decision'],
    keywords: ['customer follow-up', 'customer retention', 'referrals', 'customer feedback', 'back office'],
  },
  {
    id: 'founder-story',
    name: 'The Founder Journey',
    description: 'Rick Hesse’s story: a lifetime of business, early adoption, and building NTA in public',
    icon: 'User',
    color: 'cyan',
    pillar: {
      title: 'What a Lifetime in Business Taught Me',
      slug: 'what-a-lifetime-in-business-taught-me',
      url: '/knowledge/what-a-lifetime-in-business-taught-me',
      type: 'collection',
    },
    supporting: [
      { title: 'I Tried a Lot of Businesses', url: '/knowledge/what-a-lifetime-in-business-taught-me/i-tried-a-lot-of-businesses', type: 'lesson', relationship: 'context' },
      { title: 'Our Story', url: '/our-story', type: 'page', relationship: 'context' },
      { title: 'About', url: '/about', type: 'page', relationship: 'context' },
      { title: 'Our Work', url: '/our-work', type: 'page', relationship: 'proof' },
    ],
    buyer_stages: ['Awareness'],
    keywords: ['Rick Hesse', 'New Tech Advertising founder', 'mason city entrepreneur', 'AI marketing pioneer'],
  },
  {
    id: 'industry-hvac',
    name: 'Contractor Marketing',
    description: 'Marketing and follow-up for HVAC, plumbing and other contractors',
    icon: 'Thermometer',
    color: 'orange',
    pillar: {
      title: 'HVAC and Contractor Marketing in North Iowa',
      slug: 'hvac-marketing-north-iowa',
      url: '/hvac-marketing-north-iowa',
      type: 'industry',
    },
    supporting: [
      { title: 'Johnson Heating Case Study', url: '/case-studies/johnson-heating', type: 'case_study', relationship: 'proof' },
      { title: 'Monson Plumbing Case Study', url: '/case-studies/monson-plumbing', type: 'case_study', relationship: 'proof' },
      { title: 'How do I market a local service business?', url: '/knowledge/questions/how-do-i-market-a-local-service-business', type: 'question', relationship: 'entry-point' },
      { title: 'Finding where leads are lost', url: '/local-lead-systems', type: 'service', relationship: 'solution' },
    ],
    buyer_stages: ['Awareness', 'Consideration', 'Decision'],
    keywords: ['HVAC marketing', 'contractor marketing', 'plumbing marketing', 'HVAC leads', 'north iowa HVAC'],
  },
  {
    id: 'industry-restaurants',
    name: 'Restaurant Marketing',
    description: 'Helping restaurants be found, chosen and remembered',
    icon: 'Utensils',
    color: 'indigo',
    pillar: {
      title: 'Restaurant Solutions',
      slug: 'restaurants',
      url: '/restaurants',
      type: 'industry',
    },
    supporting: [
      { title: 'Is social media enough for a small business?', url: '/knowledge/questions/is-social-media-enough-for-a-small-business', type: 'question', relationship: 'entry-point' },
      { title: 'How do I get more Google reviews?', url: '/knowledge/questions/how-do-i-get-more-google-reviews', type: 'question', relationship: 'entry-point' },
      { title: 'Social media that fits your business', url: '/ai-social-media', type: 'service', relationship: 'solution' },
    ],
    buyer_stages: ['Awareness', 'Consideration', 'Decision'],
    keywords: ['restaurant marketing', 'restaurant social media', 'restaurant reviews', 'local restaurant'],
  },
];

/**
 * Get internal linking suggestions for a given page URL.
 * Returns pages from other clusters that would strengthen authority.
 */
export function getInternalLinkSuggestions(pageUrl) {
  const suggestions = [];
  const currentCluster = TOPIC_CLUSTERS.find(c =>
    c.pillar.url === pageUrl ||
    c.supporting.some(s => s.url === pageUrl)
  );

  if (!currentCluster) return suggestions;

  // Suggest pillar pages from related clusters
  TOPIC_CLUSTERS.forEach(cluster => {
    if (cluster.id === currentCluster.id) return;
    // Check for overlapping buyer stages
    const hasOverlap = cluster.buyer_stages.some(s =>
      currentCluster.buyer_stages.includes(s)
    );
    if (hasOverlap) {
      suggestions.push({
        url: cluster.pillar.url,
        title: cluster.pillar.title,
        cluster: cluster.name,
        reason: 'Related topic cluster — strengthens topical authority',
      });
    }
  });

  return suggestions.slice(0, 5);
}

/**
 * Get the authority depth for a topic cluster.
 * Returns a score based on how many supporting pages exist.
 */
export function getClusterDepth(clusterId) {
  const cluster = TOPIC_CLUSTERS.find(c => c.id === clusterId);
  if (!cluster) return 0;
  return {
    id: clusterId,
    name: cluster.name,
    pillar: cluster.pillar.title,
    supportingCount: cluster.supporting.length,
    buyerStages: cluster.buyer_stages.length,
    keywordCount: cluster.keywords.length,
    depth: Math.min(10, cluster.supporting.length + cluster.buyer_stages.length),
  };
}
