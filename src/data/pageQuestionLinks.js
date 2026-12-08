// Connects industry, town, case-study and hub pages to the Knowledge Library
// answers an owner arriving there is most likely to need. Client-first: each
// page leads with the questions owners already ask, not a list of what NTA does.
// Uses existing question pages only; never create a new URL to fill a list.
// Service pages use serviceQuestionLinks.js instead, which also links answers
// back to the service. Every slug must exist (tests/page-question-links.test.mjs).

const LOCAL_QUESTIONS = {
  eyebrow: 'Answers for local business owners',
  heading: 'Questions owners in this area ask',
  introduction: 'Start with the question on your mind. Each answer is short and practical, and it leads to the deeper lesson behind it.',
  questionSlugs: [
    'why-isnt-my-business-showing-up-on-google-maps',
    'how-do-i-market-a-local-service-business',
    'how-do-i-get-more-google-reviews',
    'why-isnt-my-website-generating-leads',
    'how-much-should-a-small-business-spend-on-marketing',
  ],
};

export const PAGE_QUESTION_LINKS = {
  '/hvac-marketing-north-iowa': {
    eyebrow: 'From the Knowledge Library',
    heading: 'Questions contractors ask before they spend more',
    introduction: 'Most contractors already have work coming in. These answers help you find where calls, reviews and follow-up are slipping before you buy anything new.',
    questionSlugs: [
      'how-can-ai-help-with-customer-follow-up',
      'why-isnt-my-business-showing-up-on-google-maps',
      'how-do-i-get-more-google-reviews',
      'how-do-i-know-whether-my-marketing-is-working',
      'how-do-i-market-a-local-service-business',
    ],
  },
  '/restaurants': {
    eyebrow: 'From the Knowledge Library',
    heading: 'Questions restaurant owners ask',
    introduction: 'Guests decide where to eat from what they find on their phones. These answers help you decide what deserves your limited time first.',
    questionSlugs: [
      'is-social-media-enough-for-a-small-business',
      'how-can-ai-help-with-social-media-for-my-business',
      'how-do-i-get-more-google-reviews',
      'why-isnt-my-business-showing-up-on-google-maps',
      'how-can-ai-use-knowledge-already-inside-my-company',
    ],
  },
  '/small-businesses-nationwide': {
    eyebrow: 'From the Knowledge Library',
    heading: 'Start with the question you already have',
    introduction: 'Wherever your business is, these are the questions owners bring to the first conversation.',
    questionSlugs: [
      'where-should-i-start-with-ai',
      'how-can-my-business-show-up-in-chatgpt-and-ai-search',
      'why-isnt-my-website-generating-leads',
      'how-can-ai-help-with-customer-follow-up',
    ],
  },
  '/services': {
    eyebrow: 'Not sure which service fits?',
    heading: 'Start with the problem, not the product',
    introduction: 'Read the answer to the question closest to what is happening in your business. It will point you to the right next step.',
    questionSlugs: [
      'where-should-i-start-with-ai',
      'why-isnt-my-website-generating-leads',
      'how-can-ai-help-with-customer-follow-up',
      'how-much-should-a-small-business-spend-on-marketing',
      'how-do-i-know-whether-my-marketing-is-working',
    ],
  },
  '/case-studies': {
    eyebrow: 'From the Knowledge Library',
    heading: 'The questions behind this work',
    introduction: 'Each project started with an owner trying to answer one of these questions.',
    questionSlugs: [
      'how-do-i-build-customer-trust',
      'how-do-i-know-whether-my-marketing-is-working',
      'where-should-i-start-with-ai',
    ],
  },
  '/case-studies/johnson-heating': {
    eyebrow: 'From the Knowledge Library',
    heading: 'Questions this work helps answer',
    introduction: 'Johnson Heating’s work centers on accurate information, being found, and seeing what is actually happening. These answers explain each one for your business.',
    questionSlugs: [
      'why-isnt-my-business-showing-up-on-google-maps',
      'how-can-my-business-show-up-in-chatgpt-and-ai-search',
      'how-do-i-know-whether-my-marketing-is-working',
    ],
  },
  '/case-studies/monson-plumbing': {
    eyebrow: 'From the Knowledge Library',
    heading: 'Questions this work helps answer',
    introduction: 'Monson’s work started with a website that explains the business and continues into the everyday back office. These answers explain each piece for your business.',
    questionSlugs: [
      'why-isnt-my-website-generating-leads',
      'why-isnt-my-business-showing-up-on-google-maps',
      'how-can-ai-save-me-time-in-my-business',
    ],
  },
  '/case-studies/how-nta-became-a-digital-growth-office': {
    eyebrow: 'From the Knowledge Library',
    heading: 'Questions this story helps answer',
    introduction: 'Building NTA’s own Digital Growth Office raised the same questions owners ask about putting AI to work.',
    questionSlugs: [
      'what-should-happen-before-i-add-ai-to-my-business',
      'how-can-ai-use-knowledge-already-inside-my-company',
      'how-can-ai-help-me-keep-track-of-several-projects',
    ],
  },
  '/mason-city-iowa': LOCAL_QUESTIONS,
  '/clear-lake-iowa': LOCAL_QUESTIONS,
  '/fort-dodge-iowa': LOCAL_QUESTIONS,
  '/rochester-minnesota': LOCAL_QUESTIONS,
  '/north-iowa-southern-minnesota': LOCAL_QUESTIONS,
};
