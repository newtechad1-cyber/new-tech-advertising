import { knowledgeQuestions, getKnowledgeQuestionPath } from '../data/knowledgeQuestions.js';
import { masterCurriculumMap } from '../data/masterCurriculum.js';

const lesson = (collection, slug) => '/knowledge/' + collection + '/' + slug;
const question = slug => '/knowledge/questions/' + slug;

export const ANSWER_FINDER_CONTENT_DATE = '2026-12-05';
export const ANSWER_FINDER_ENTRY_PAGES = ['/', '/knowledge', '/knowledge/all'];
export const ANSWER_FINDER_CHANGED_PAGES = [...ANSWER_FINDER_ENTRY_PAGES, '/knowledge/questions'];

export const ANSWER_TOPICS = [
  {
    id: 'website', label: "My website isn't bringing inquiries",
    primaryPaths: [
      question('why-isnt-my-website-generating-leads'),
      lesson('how-customers-decide-who-to-trust', 'people-trust-what-they-can-understand'),
      lesson('what-is-digital-trust', 'your-website-is-no-longer-just-a-website'),
    ],
    questionSlugs: ['why-isnt-my-website-generating-leads', 'how-can-ai-help-my-small-business-website', 'how-do-i-build-customer-trust', 'can-ai-find-gaps-in-my-website-and-social-media', 'how-much-does-a-small-business-website-cost', 'do-i-need-a-website-if-i-have-a-facebook-page'],
    collections: ['what-is-digital-trust'],
  },
  {
    id: 'customers', label: "I'm losing track of customers",
    primaryPaths: [
      lesson('how-businesses-turn-trust-into-lasting-relationships', 'staying-connected-without-always-selling'),
      lesson('how-businesses-turn-trust-into-lasting-relationships', 'a-business-should-remember-its-customers'),
      question('how-can-ai-help-with-customer-follow-up'),
    ],
    questionSlugs: ['how-can-ai-help-with-customer-follow-up', 'how-do-i-know-what-my-customers-really-need', 'what-can-customer-questions-teach-my-business', 'why-should-a-business-listen-before-selling'],
    collections: ['how-businesses-turn-trust-into-lasting-relationships'],
  },
  {
    id: 'marketing', label: "I'm unsure what my marketing is doing",
    primaryPaths: [
      question('how-do-i-know-whether-my-marketing-is-working'),
      lesson('truth-about-business-growth', 'the-difference-between-activity-and-progress'),
      question('what-should-i-do-with-my-first-500-marketing-budget'),
    ],
    questionSlugs: ['how-do-i-know-whether-my-marketing-is-working', 'how-much-should-a-small-business-spend-on-marketing', 'what-should-i-do-with-my-first-500-marketing-budget', 'why-does-marketing-require-ongoing-spending', 'how-do-i-market-a-local-service-business', 'should-a-small-business-still-advertise-on-tv', 'why-isnt-my-business-showing-up-on-google-maps', 'how-do-i-get-more-google-reviews'],
    collections: ['truth-about-business-growth'],
  },
  {
    id: 'content', label: "I don't know what to post",
    primaryPaths: [
      lesson('turning-what-a-business-knows-into-an-asset', 'customer-questions-reveal-what-the-business-should-teach'),
      question('how-can-ai-help-with-social-media-for-my-business'),
      lesson('what-a-lifetime-in-business-taught-me', 'i-was-afraid-ai-would-take-my-voice-it-helped-me-find-it'),
    ],
    questionSlugs: ['what-can-customer-questions-teach-my-business', 'how-can-ai-help-with-social-media-for-my-business', 'is-social-media-enough-for-a-small-business', 'how-can-ai-help-market-my-small-business', 'how-much-does-social-media-management-cost'],
    collections: [],
  },
  {
    id: 'ai', label: 'I want practical help with AI',
    primaryPaths: [
      question('where-should-i-start-with-ai'),
      lesson('ai-foundations', 'start-with-the-work-not-the-tool'),
      question('what-ai-tools-does-a-small-business-really-need'),
    ],
    questionSlugs: knowledgeQuestions.filter(item => item.group === 'practical-ai').map(item => item.slug),
    collections: ['ai-foundations', 'building-a-small-business-with-ai'],
  },
  {
    id: 'knowledge', label: 'My work and information feel scattered',
    primaryPaths: [
      question('how-can-ai-use-knowledge-already-inside-my-company'),
      lesson('turning-what-a-business-knows-into-an-asset', 'the-most-valuable-knowledge-usually-lives-in-the-owners-head'),
      question('how-can-ai-help-me-keep-track-of-several-projects'),
    ],
    questionSlugs: ['how-can-ai-use-knowledge-already-inside-my-company', 'how-can-ai-help-me-keep-track-of-several-projects', 'what-if-a-new-idea-interrupts-my-work', 'can-ai-help-me-stop-starting-over-every-day', 'what-should-i-save-when-i-pause-ai-work', 'how-do-i-stay-in-control-when-ai-helps-with-many-projects'],
    collections: ['turning-what-a-business-knows-into-an-asset'],
  },
];

// These are editorially mapped ways of asking existing questions, not claims
// about search volumes or generated answers. No visitor search is stored here.
export const ANSWER_SEARCH_ALIASES = {
  [question('why-isnt-my-website-generating-leads')]: [
    'People visit my website but nobody calls', 'Why is nobody calling from my website?',
    "My website isn't bringing inquiries", 'Website visits but no leads', 'Website visitors are not contacting me',
    'No one calls from my site', 'My site gets traffic but no enquiries',
  ],
  [lesson('turning-what-a-business-knows-into-an-asset', 'customer-questions-reveal-what-the-business-should-teach')]: [
    'What should I post?', "What can I post when I don't have anything new to say?",
    'Nothing new to post', 'Social media content ideas', 'What to post when nothing new is happening',
    'What should I post on Facebook?', 'What can I post on Instagram?', 'Facebook post ideas',
  ],
  [question('how-do-i-know-whether-my-marketing-is-working')]: [
    'Is my marketing doing anything?', 'Is my marketing working?', 'How do I know if advertising works?',
    'Marketing results', 'Marketing performance', 'Measuring marketing ROI', 'Are my ads worth it?',
  ],
  [lesson('how-businesses-turn-trust-into-lasting-relationships', 'staying-connected-without-always-selling')]: [
    'How do I stay in touch without always selling?', 'Stay connected without bothering people',
    'Keeping in touch with customers', 'Customer follow-up', 'Follow up', 'Staying in touch between purchases',
  ],
  [lesson('how-businesses-turn-trust-into-lasting-relationships', 'a-business-should-remember-its-customers')]: [
    'Returning customers have to explain everything again', 'Remember my customers',
    'Customer history', 'Customer records', 'Losing track of customers',
  ],
  [question('where-should-i-start-with-ai')]: [
    'Where do I start with AI?', 'How do I start using AI?', 'AI feels confusing', 'Practical help with AI',
  ],
  [question('how-can-ai-use-knowledge-already-inside-my-company')]: [
    'How do I capture what I know?', 'Knowledge in my head', 'Organize my business information',
    'Use what my business already knows', 'My work and information feel scattered',
  ],
  [question('how-can-ai-help-me-keep-track-of-several-projects')]: [
    'Losing track of projects', 'Too many projects', 'My work is scattered', 'Keep track of the work',
  ],
  [question('why-does-ai-give-bad-answers')]: [
    'AI makes things up', 'ChatGPT gives wrong answers', 'AI hallucinations',
  ],
  [question('how-can-my-business-show-up-in-chatgpt-and-ai-search')]: [
    'How do I get found on ChatGPT?', 'Will AI recommend my business?', 'Get found in AI search',
  ],
};

const STOP_WORDS = new Set('i my me we our the a an and or to of for with in on is are was do does did how why what can should it this that you your business small not no dont isnt doesnt when have from using use help need'.split(' '));
const WORD_FORMS = {
  sites: 'website', site: 'website', websites: 'website', webpage: 'website', webpages: 'website',
  calls: 'call', calling: 'call', phone: 'call', ringing: 'call', ring: 'call',
  visits: 'visit', visitors: 'visit', visitor: 'visit', traffic: 'visit',
  works: 'work', working: 'work', results: 'result',
  leads: 'inquiry', lead: 'inquiry', inquiries: 'inquiry', enquiries: 'inquiry', enquiry: 'inquiry',
  clients: 'customer', client: 'customer', customers: 'customer',
  posts: 'post', posting: 'post', posted: 'post',
  ads: 'advertising', ad: 'advertising', advertisements: 'advertising',
  costs: 'cost', spending: 'cost', spend: 'cost', budget: 'cost',
  remembering: 'remember', memory: 'remember',
  organising: 'organize', organised: 'organize', organizing: 'organize', organized: 'organize',
};

export function normalizeAnswerSearch(value) {
  return String(value || '').slice(0, 240).normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/['’]/g, '').replace(/follow[\s-]*up/g, 'followup')
    .replace(/[^a-z0-9]+/g, ' ').trim().replace(/\s+/g, ' ');
}

function tokens(value) {
  return [...new Set(normalizeAnswerSearch(value).split(' ')
    .map(word => WORD_FORMS[word] || word).filter(word => word && !STOP_WORDS.has(word)))];
}

export const ANSWER_SEARCH_RESOURCES = [
  ...knowledgeQuestions.map(item => ({
    path: getKnowledgeQuestionPath(item), slug: item.slug, kind: 'answer',
    title: item.question, summary: item.answer, collectionSlug: '', group: item.group,
  })),
  ...masterCurriculumMap.map(item => ({
    path: item.canonicalUrl, slug: item.canonicalUrl.split('/').pop(), kind: 'lesson',
    title: item.lessonTitle, summary: item.takeaway || item.lessonTitle,
    collectionSlug: item.collectionSlug, group: '',
  })),
].map(item => ({
  ...item,
  aliases: ANSWER_SEARCH_ALIASES[item.path] || [],
  topics: ANSWER_TOPICS.filter(topic => topic.primaryPaths.includes(item.path)
    || topic.questionSlugs.includes(item.slug)
    || (item.kind === 'lesson' && topic.collections.includes(item.collectionSlug))).map(topic => topic.id),
}));

function scoreResource(item, normalized, queryTokens) {
  const title = normalizeAnswerSearch(item.title);
  const aliases = item.aliases.map(normalizeAnswerSearch);
  if (title === normalized) return 1000;
  if (aliases.includes(normalized)) return 950;
  let score = 0;
  if (normalized.length > 3 && title.includes(normalized)) score += 180;
  if (aliases.some(alias => normalized.length > 3 && alias.includes(normalized)
    || tokens(alias).length >= 2 && normalized.includes(alias))) score += 160;
  const titleTokens = new Set(tokens(item.title));
  const aliasTokens = new Set(item.aliases.flatMap(tokens));
  const summaryTokens = new Set(tokens(item.summary));
  const hits = queryTokens.filter(word => titleTokens.has(word) || aliasTokens.has(word) || summaryTokens.has(word));
  if (!hits.length || hits.length / queryTokens.length < 0.6) return 0;
  score += queryTokens.reduce((sum, word) => sum
    + (titleTokens.has(word) ? 14 : 0)
    + (aliasTokens.has(word) ? 12 : 0)
    + (summaryTokens.has(word) ? 3 : 0), 0);
  return score + (item.kind === 'answer' ? 2 : 0);
}

export function findBusinessAnswers(query = '', topicId = 'all') {
  const normalized = normalizeAnswerSearch(query);
  const queryTokens = tokens(query);
  const topic = ANSWER_TOPICS.find(item => item.id === topicId);
  if (topicId !== 'all' && !topic) return [];
  if (String(query || '').trim() && !queryTokens.length) return [];
  const candidates = ANSWER_SEARCH_RESOURCES.filter(item => !topic || item.topics.includes(topic.id));
  if (!normalized) {
    if (!topic) return [];
    return [...candidates].sort((a, b) => {
      const position = item => {
        const index = topic.primaryPaths.indexOf(item.path);
        return index < 0 ? 100 : index;
      };
      return position(a) - position(b) || a.title.localeCompare(b.title);
    });
  }
  const ranked = candidates.map(item => ({ ...item, score: scoreResource(item, normalized, queryTokens) }))
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score || a.title.localeCompare(b.title));
  // An exact title/curated match should not be padded with weak single-word hits.
  return ranked[0]?.score >= 900 ? ranked.filter(item => item.score >= 25) : ranked;
}
