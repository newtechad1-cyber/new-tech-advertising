// Connects each service page with the Knowledge Library questions that support
// it, in both directions. Service pages list these questions; a question page
// without its own `service` card links back to the first service that lists it.
// Every slug must exist in knowledgeQuestions (tests/service-area.test.mjs).

export const SERVICE_QUESTION_LINKS = {
  '/ai-websites': {
    title: 'Websites built around what customers need',
    description: 'NTA builds and rebuilds small-business websites that explain your work clearly and make it easy to call, text or ask a question.',
    label: 'See website help',
    questionSlugs: [
      'how-much-does-a-small-business-website-cost',
      'do-i-need-a-website-if-i-have-a-facebook-page',
      'why-isnt-my-website-generating-leads',
      'how-can-ai-help-my-small-business-website',
      'can-ai-find-gaps-in-my-website-and-social-media',
    ],
  },
  '/ai-seo': {
    title: 'Help getting found on Google and in AI search',
    description: 'NTA checks your Google Business Profile, website and listings together and fixes what keeps local customers from finding you.',
    label: 'See how NTA helps businesses get found',
    questionSlugs: [
      'why-isnt-my-business-showing-up-on-google-maps',
      'how-do-i-get-more-google-reviews',
      'how-do-i-market-a-local-service-business',
      'how-can-my-business-show-up-in-chatgpt-and-ai-search',
      'how-do-i-build-customer-trust',
    ],
  },
  '/ai-social-media': {
    title: 'Social media that fits your business',
    description: 'NTA plans and creates posts from your real work, with your approval, on the platforms your customers use.',
    label: 'See social media help',
    questionSlugs: [
      'how-much-does-social-media-management-cost',
      'is-social-media-enough-for-a-small-business',
      'how-can-ai-help-with-social-media-for-my-business',
      'what-can-customer-questions-teach-my-business',
    ],
  },
  '/ai-video-marketing': {
    title: 'Video that explains your work',
    description: 'NTA helps small businesses make short, honest videos for their website, YouTube and social channels.',
    label: 'See video help',
    questionSlugs: [
      'should-a-small-business-still-advertise-on-tv',
      'how-can-ai-help-market-my-small-business',
      'how-can-ai-help-me-get-more-customers',
    ],
  },
  '/practical-ai-for-small-business': {
    title: 'Practical AI help for your business',
    description: 'Plain-language help putting AI to work on real tasks, with people still making the decisions.',
    label: 'See practical AI help',
    questionSlugs: [
      'how-can-a-small-business-use-ai',
      'where-should-i-start-with-ai',
      'is-ai-worth-it-for-a-small-business',
      'how-do-i-compare-ai-cost-with-business-value',
      'what-ai-tools-does-a-small-business-really-need',
      'is-ai-safe-for-my-small-business-and-customer-data',
    ],
  },
  '/back-office-solutions': {
    title: 'Follow-up and back-office systems',
    description: 'NTA connects inquiries, follow-up, tasks and business knowledge so less depends on memory.',
    label: 'See back-office help',
    questionSlugs: [
      'how-can-ai-help-with-customer-follow-up',
      'what-should-i-automate-in-my-small-business',
      'how-can-ai-use-knowledge-already-inside-my-company',
      'how-can-ai-save-me-time-in-my-business',
      'how-can-ai-help-me-keep-track-of-several-projects',
    ],
  },
};

export function getServiceForQuestion(slug) {
  for (const [path, service] of Object.entries(SERVICE_QUESTION_LINKS)) {
    if (service.questionSlugs.includes(slug)) {
      return { title: service.title, description: service.description, path, label: service.label };
    }
  }
  return null;
}
