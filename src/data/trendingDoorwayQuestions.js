// Owner questions that are being asked right now in the news and in small-business
// communities (AI search answers, falling clicks, AI phone answering, Reddit).
// Drafted 2026-12-10 strictly from existing NTA lessons, for Rick's review before
// Publish. The lessons remain the governing source; each answer is a short,
// practical entrance into teaching NTA has already approved. No outside statistics
// are stated as fact here, so nothing needs a citation or will go stale quickly.
// Fields follow knowledgeQuestions.js.

const UPDATED = '2026-12-10';
const lesson = (title, path) => ({ title, path });
const entry = (fields) => ({
  publishedDate: UPDATED,
  updatedDate: UPDATED,
  seoTitle: fields.question + ' | NTA',
  description: fields.answer.slice(0, 150),
  ...fields,
});

const AI_FINDING = lesson('AI Is Changing How Customers Find Businesses', '/knowledge/what-is-digital-trust/ai-is-changing-how-customers-find-businesses');
const GEO = lesson('What Is GEO? Getting Your Business Ready for AI Search', '/knowledge/ai-foundations/what-is-geo-getting-your-business-ready-for-ai-search');

export const trendingDoorwayQuestions = [
  entry({
    group: 'trust-and-visibility',
    slug: 'why-is-my-website-getting-less-traffic-from-google',
    question: 'Why is my website getting fewer visits from Google?',
    answer: 'More people now receive a summarized answer before they ever click a link, from AI in search results or from tools like ChatGPT. Fewer visits do not automatically mean fewer customers. The job has shifted from only being visible to being clearly understood.',
    context: 'Customers are asking complete questions in ordinary language instead of typing a few keywords. A business that has clearly answered real customer questions, kept its basic details accurate and consistent, and backed its claims with genuine evidence gives both people and AI more to work with. Pages written only to catch clicks have the least to offer.',
    nextStep: 'Do not judge this by website visits alone. Compare calls, inquiries, and booked work with the same months last year. Then pick the question customers ask most and make sure your website answers it plainly, with your service area and a clear next step.',
    resources: [
      AI_FINDING,
      GEO,
      lesson('Digital Assets Keep Working After the Advertising Stops', '/knowledge/what-is-digital-trust/digital-assets-keep-working'),
    ],
    relatedQuestionSlugs: ['how-can-my-business-show-up-in-chatgpt-and-ai-search', 'how-do-i-know-whether-my-marketing-is-working', 'is-seo-dead-now-that-ai-answers-questions'],
  }),
  entry({
    group: 'trust-and-visibility',
    slug: 'what-if-ai-gets-my-business-information-wrong',
    question: 'What should I do if ChatGPT or Google’s AI gets my business wrong?',
    answer: 'You cannot control every answer an AI system gives, but you can become the most dependable source of truth about your own business. Correct the basic facts where they live, make sure your website clearly states what you do today, and remove old or conflicting information.',
    context: 'AI combines information from many places. Old hours, a service you no longer offer, or a different service area on one listing can leave it uncertain about which version is correct. The problem is often not that AI ignored the business, but that it was never given clear, consistent knowledge to rely on.',
    nextStep: 'Ask two or three AI tools the questions a customer would ask about you, and write down anything that is wrong. Fix it first on your own website and Google Business Profile, then on other listings. Check again in a few weeks; a single answer is not a measurement.',
    resources: [
      AI_FINDING,
      lesson('What Is Digital Trust?', '/knowledge/what-is-digital-trust/what-is-digital-trust'),
      lesson('Trust Begins Before the First Conversation', '/knowledge/how-customers-decide-who-to-trust/trust-begins-before-the-first-conversation'),
    ],
    relatedQuestionSlugs: ['how-can-my-business-show-up-in-chatgpt-and-ai-search', 'why-isnt-my-business-showing-up-on-google-maps', 'why-is-my-website-getting-less-traffic-from-google'],
  }),
  entry({
    group: 'trust-and-visibility',
    slug: 'is-seo-dead-now-that-ai-answers-questions',
    question: 'Is SEO dead now that AI answers people’s questions?',
    answer: 'No. The basics still matter: accurate business details, pages that search systems can find and read, and information that agrees everywhere it appears. What is fading is writing pages mainly to catch keywords. AI-assisted search gives more weight to clear answers to real customer questions.',
    context: 'A better question than “What words do we need?” is “What does the customer need to understand, and can we give the clearest trustworthy answer?” Teaching naturally includes the questions, explanations, and language people use. No one can guarantee that an AI system will mention a business, but clear teaching improves the foundation.',
    nextStep: 'Read your most important service page as if you were a customer with a question. If it mostly describes you, add the plain answer, the situations you help with, where you work, and genuine evidence. Keep the technical basics in place while you improve the teaching.',
    resources: [
      lesson('I Asked AI to SEO My Website. Why Wasn’t That Enough?', '/knowledge/ai-foundations/i-asked-ai-to-seo-my-website-why-wasnt-that-enough'),
      GEO,
      AI_FINDING,
    ],
    relatedQuestionSlugs: ['why-didnt-asking-ai-to-seo-my-website-work', 'why-is-my-website-getting-less-traffic-from-google', 'how-can-my-business-show-up-in-chatgpt-and-ai-search'],
  }),
  entry({
    group: 'practical-ai',
    slug: 'should-my-business-use-ai-to-answer-the-phone',
    question: 'Should my small business use AI to answer the phone?',
    answer: 'It can help when missed calls are a real, repeated problem and you have decided exactly what it may say and do. Automation repeats whatever it is given, so settle the answers, the hand-off to a person, and the promises it must not make before it takes a single customer call.',
    context: 'Rick has watched many businesses learn to live with an unanswered phone until it simply became part of doing business. A thoughtful system can help fewer people fall through the cracks. A poorly designed one can give the same wrong answer to every caller. The phone should be answered as thoughtfully as the website speaks.',
    nextStep: 'For two weeks, count missed calls and note what each caller wanted. Write the answers to the most common requests, list what must go to a person (prices, exceptions, complaints), and decide how quickly someone will call back. Test it with a few calls of your own before a customer hears it.',
    resources: [
      lesson('The Problems We Learn to Live With', '/knowledge/building-a-small-business-with-ai/the-problems-we-learn-to-live-with'),
      lesson('Automation Comes After Understanding', '/knowledge/ai-foundations/automation-comes-after-understanding'),
      lesson('What Is Digital Trust?', '/knowledge/what-is-digital-trust/what-is-digital-trust'),
    ],
    relatedQuestionSlugs: ['what-should-i-automate-in-my-small-business', 'how-can-ai-help-with-customer-follow-up', 'which-business-decisions-should-ai-not-make'],
  }),
  entry({
    group: 'trust-and-visibility',
    slug: 'should-my-small-business-be-on-reddit',
    question: 'Should my small business be on Reddit?',
    answer: 'It can be worth your time as a place to listen and, when it fits, to help. It is a poor place to advertise. People ask honest questions there in their own words. Read first, answer without a pitch, and be open about who you are.',
    context: 'Customer questions show what a business should be teaching. Communities like these are a steady source of those questions, phrased the way real people phrase them. An answer that turns into a sales pitch spends the trust it was meant to build; a genuinely useful answer can earn it.',
    nextStep: 'Spend fifteen minutes a week reading a community where your kind of customer asks questions. Write down the questions that repeat, in their words. Answer one fully on your own website first, then share helpful answers where the community’s rules allow, identifying yourself.',
    resources: [
      lesson('Customer Questions Reveal What the Business Should Teach', '/knowledge/turning-what-a-business-knows-into-an-asset/customer-questions-reveal-what-the-business-should-teach'),
      lesson('Staying Connected Without Always Selling', '/knowledge/how-businesses-turn-trust-into-lasting-relationships/staying-connected-without-always-selling'),
    ],
    relatedQuestionSlugs: ['what-can-customer-questions-teach-my-business', 'why-should-a-business-listen-before-selling', 'what-content-should-a-small-business-create'],
  }),
  entry({
    group: 'trust-and-visibility',
    slug: 'how-do-i-know-if-customers-found-me-through-ai',
    question: 'How do I know whether customers are finding me through AI?',
    answer: 'Start by asking them. Add AI tools such as ChatGPT as a choice when you ask how someone heard about you, and check whether your website reports show visits arriving from those tools. Watch the pattern over months instead of trusting any single AI answer.',
    context: 'Activity is not the same as progress. A screenshot of one AI answer can change tomorrow; inquiries and booked work tell you more. Be honest about what cannot be known yet: many people read an AI answer and then call or search for the business by name, so the trail is often incomplete.',
    nextStep: 'This week, add “an AI tool like ChatGPT” to the way you ask new customers how they found you, and write the answers down. Review them each month alongside calls and inquiries before changing what you spend.',
    resources: [
      GEO,
      lesson('The Difference Between Activity and Progress', '/knowledge/truth-about-business-growth/the-difference-between-activity-and-progress'),
    ],
    relatedQuestionSlugs: ['how-do-i-know-whether-my-marketing-is-working', 'how-can-my-business-show-up-in-chatgpt-and-ai-search', 'why-is-my-website-getting-less-traffic-from-google'],
  }),
];
