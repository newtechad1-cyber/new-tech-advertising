import { recentKnowledgeQuestions } from './recentLessonQuestions';
import { localBusinessQuestions } from './localBusinessQuestions.js';
import { lessonDoorwayQuestions } from './lessonDoorwayQuestions.js';
import { trendingDoorwayQuestions } from './trendingDoorwayQuestions.js';

export const KNOWLEDGE_QUESTION_LAST_UPDATED = '2026-09-11';

export const knowledgeQuestionGroups = [
  {
    id: 'practical-ai',
    title: 'Using AI in a real small business',
    description: 'Start with the work, keep people responsible, and let AI become more useful as it learns the business.'
  },
  {
    id: 'marketing-decisions',
    title: 'Making better marketing decisions',
    description: 'Build a foundation that can keep working instead of chasing a different shiny object every month.'
  },
  {
    id: 'trust-and-visibility',
    title: 'Trust, visibility, and local growth',
    description: 'Help the right people find, understand, and feel confident choosing your business.'
  }
];

export const knowledgeQuestions = [
  ...localBusinessQuestions,
  ...recentKnowledgeQuestions,
  ...lessonDoorwayQuestions,
  ...trendingDoorwayQuestions,
  {
    group: 'trust-and-visibility',
    slug: "why-should-a-business-listen-before-selling",
    updatedDate: '2026-09-29',
    question: "Why should a business listen before trying to sell?",
    seoTitle: "Why should a business listen before trying to sell? | NTA",
    description: "Listening helps you understand what someone is trying to do, what worries them, and what they need to know before deciding. An explanation that b",
    answer: "Listening helps you understand what someone is trying to do, what worries them, and what they need to know before deciding. An explanation that begins there is more useful than a pitch prepared before the conversation.",
    context: "Rick learned in business-to-business sales that teaching could come before selling. Customers, employees, and owners often see different parts of the same problem. Their experience should shape what the business offers.",
    nextStep: "In your next customer conversation, ask what they are trying to accomplish and listen for the part they find confusing. Explain that part before suggesting a product or service.",
    resources: [{ title: 'I Learned Business by Watching People', path: '/knowledge/what-a-lifetime-in-business-taught-me/i-learned-business-by-watching-people' }],
    relatedQuestionSlugs: ["what-can-customer-questions-teach-my-business","why-do-customers-say-one-thing-and-do-another","how-do-i-know-what-my-customers-really-need"]
  },
  {
    group: 'trust-and-visibility',
    slug: "what-can-customer-questions-teach-my-business",
    updatedDate: '2026-09-29',
    question: "What can customer questions teach my business?",
    seoTitle: "What can customer questions teach my business? | NTA",
    description: "A repeated customer question points to something your business may not have explained clearly enough. It can teach you what people value, what ma",
    answer: "A repeated customer question points to something your business may not have explained clearly enough. It can teach you what people value, what makes them hesitate, and where the experience needs a better answer.",
    context: "The answer may belong in a conversation, on a service page, in a short video, or in the way your team follows up. Start with the actual words customers use.",
    nextStep: "Write down three questions customers asked recently. For each, ask whether your website and team give the same clear, honest answer.",
    resources: [{ title: 'I Learned Business by Watching People', path: '/knowledge/what-a-lifetime-in-business-taught-me/i-learned-business-by-watching-people' }],
    relatedQuestionSlugs: ["why-should-a-business-listen-before-selling","why-do-customers-say-one-thing-and-do-another","how-do-i-know-what-my-customers-really-need"]
  },
  {
    group: 'trust-and-visibility',
    slug: "why-do-customers-say-one-thing-and-do-another",
    updatedDate: '2026-09-29',
    question: "Why do customers sometimes say one thing and do another?",
    seoTitle: "Why do customers sometimes say one thing and do another? | NTA",
    description: "A person may like an idea and still hesitate because of timing, cost, uncertainty, or something they have not said yet. You cannot know the reaso",
    answer: "A person may like an idea and still hesitate because of timing, cost, uncertainty, or something they have not said yet. You cannot know the reason from behavior alone. Make it easier for them to ask questions and decide.",
    context: "Rick has spent years watching the difference between what people say and what they do, including in his own decisions. That observation calls for humility and curiosity, not pressure.",
    nextStep: "When interest does not turn into action, check whether the next step is clear and invite an honest question. Avoid filling in the customer’s reason for them.",
    resources: [{ title: 'I Learned Business by Watching People', path: '/knowledge/what-a-lifetime-in-business-taught-me/i-learned-business-by-watching-people' }],
    relatedQuestionSlugs: ["why-should-a-business-listen-before-selling","what-can-customer-questions-teach-my-business","how-do-i-know-what-my-customers-really-need"]
  },
  {
    group: 'trust-and-visibility',
    slug: "how-do-i-know-what-my-customers-really-need",
    updatedDate: '2026-09-29',
    question: "How do I know what my customers really need?",
    seoTitle: "How do I know what my customers really need? | NTA",
    description: "Ask what customers are trying to accomplish, listen to the words they use, and notice where they hesitate. Then check your understanding with the",
    answer: "Ask what customers are trying to accomplish, listen to the words they use, and notice where they hesitate. Then check your understanding with them. One conversation is a clue; repeated patterns are more useful evidence.",
    context: "Owners know their work deeply, but customers see the experience from the outside. Employees also hear concerns that never reach the owner. Bringing those perspectives together helps solve the right problem.",
    nextStep: "Ask your team which customer question keeps coming back. Compare their answer with your website, then talk with a customer before changing the experience.",
    resources: [{ title: 'I Learned Business by Watching People', path: '/knowledge/what-a-lifetime-in-business-taught-me/i-learned-business-by-watching-people' }],
    relatedQuestionSlugs: ["why-should-a-business-listen-before-selling","what-can-customer-questions-teach-my-business","why-do-customers-say-one-thing-and-do-another"]
  },
  {
    group: 'practical-ai',
    slug: 'how-can-a-small-business-use-ai',
    question: 'How can AI help my small business?',
    seoTitle: 'How Can AI Help My Small Business? | NTA',
    description: 'A plainspoken answer for small-business owners who want AI to support real work while keeping human judgment in control.',
    answer: 'Start by giving AI one useful job that supports real work—organizing notes, drafting a first version, or preparing questions. Your people still provide the context, judgment, and final approval.',
    context: 'AI is most helpful when it is connected to a real piece of work instead of treated as a magic answer. Let it help the business prepare, organize, and think through work that a person remains responsible for.',
    nextStep: 'Choose one repeated task this week. Describe the outcome you want, give AI a little background, and review the result together before using it.',
    resources: [
      { title: 'Practical AI Foundations', path: '/knowledge/ai-foundations' },
      { title: 'Practical AI for Small Business', path: '/practical-ai-for-small-business' },
      { title: 'How to Build Your First AI Teammate', path: '/knowledge/ai-foundations/building-your-first-ai-teammate' }
    ],
    relatedQuestionSlugs: ['where-should-i-start-with-ai', 'what-can-chatgpt-do-for-a-small-business', 'how-can-employees-use-ai-at-work']
  },
  {
    group: 'practical-ai',
    slug: 'where-should-i-start-with-ai',
    publishedDate: '2026-09-11',
    updatedDate: '2026-12-05',
    question: 'How do I use AI in my small business?',
    seoTitle: 'How Do I Use AI in My Small Business? | NTA',
    description: 'Start using AI in a small business with one useful piece of work, not another product to buy.',
    answer: 'Start with a repeated or frustrating piece of work, not a product to buy. Define the outcome, give AI the right context, set boundaries, and keep a person responsible for the result.',
    context: 'A small business does not need to redesign itself around an AI tool. It needs one useful place to begin so the team can learn what works without creating more confusion.',
    nextStep: "Choose one repeated task, such as turning approved job notes into a customer update. Write down the input, the result you need, what AI must not do, and who will check it. Test that task before adding another tool or automating the next step.",
    resources: [
      { title: 'Start With the Work, Not the Tool', path: '/knowledge/ai-foundations/start-with-the-work-not-the-tool' },
      { title: 'Why AI Needs Business Context to Be Useful', path: '/knowledge/ai-foundations/ai-needs-context-before-it-can-be-helpful' },
      { title: 'How to Build Your First AI Teammate', path: '/knowledge/ai-foundations/building-your-first-ai-teammate' }
    ],
    relatedQuestionSlugs: ['how-can-a-small-business-use-ai', 'do-i-need-a-perfect-prompt', 'what-ai-tools-does-a-small-business-really-need']
  },
  {
    group: 'practical-ai',
    slug: 'what-can-chatgpt-do-for-a-small-business',
    publishedDate: '2026-09-11',
    updatedDate: '2026-10-07',
    question: 'How can I use ChatGPT for my small business?',
    seoTitle: 'How Can I Use ChatGPT for My Small Business? | NTA',
    description: 'Understand the practical ways ChatGPT can help a small business prepare, organize, explain, and communicate without replacing judgment.',
    answer: 'ChatGPT can help a small business draft customer replies, summarize approved notes, organize checklists, and prepare marketing content from its own knowledge. Give it the relevant facts and check its work. It can still make mistakes, and providing context never transfers responsibility for decisions or customer promises away from people.',
    context: 'Think of ChatGPT as a helpful first pass, not the final voice of the business. It can make the blank page less intimidating and help people organize what they already know.',
    nextStep: "Try this with approved, non-sensitive information: “Draft a reply to this customer question using only the facts below. Keep our tone clear and helpful. Do not invent a price, deadline, or promise. List anything you need me to confirm.” Check the draft against the original facts before using it.",
    resources: [
      { title: 'Start With the Work, Not the Tool', path: '/knowledge/ai-foundations/start-with-the-work-not-the-tool' },
      { title: 'Why AI Needs Business Context to Be Useful', path: '/knowledge/ai-foundations/ai-needs-context-before-it-can-be-helpful' },
      { title: 'Practical AI for Small Business', path: '/practical-ai-for-small-business' }
    ],
    relatedQuestionSlugs: ['how-can-a-small-business-use-ai', 'why-does-ai-give-bad-answers', 'how-can-ai-use-knowledge-already-inside-my-company']
  },
  {
    group: 'practical-ai',
    slug: 'do-i-need-a-perfect-prompt',
    question: 'Do I need a perfect prompt to use AI?',
    seoTitle: 'Do I Need a Perfect Prompt to Use AI? | NTA',
    description: 'A practical answer for business owners: a prompt begins an AI conversation; it does not have to be perfect.',
    answer: 'No. A prompt is the beginning of a conversation, not a test you either pass or fail. Start clearly, add context, ask follow-up questions, and correct the result as you go.',
    context: 'The best prompt is usually not a clever formula. It is a useful description of the job, the people involved, and the result you are trying to create.',
    nextStep: 'Start with one plain sentence about the work. When the first answer misses something, tell AI what it missed instead of starting over.',
    resources: [
      { title: 'Why AI Gives Wrong Answers and How to Correct It', path: '/knowledge/ai-foundations/a-prompt-is-the-beginning-of-a-conversation' },
      { title: 'Why AI Needs Business Context to Be Useful', path: '/knowledge/ai-foundations/ai-needs-context-before-it-can-be-helpful' },
      { title: 'Using AI for Business Decisions Without Giving Up Human Judgment', path: '/knowledge/ai-foundations/ai-can-assist-judgment-it-cannot-own-it' }
    ],
    relatedQuestionSlugs: ['where-should-i-start-with-ai', 'why-does-ai-give-bad-answers', 'what-can-chatgpt-do-for-a-small-business']
  },
  {
    group: 'practical-ai',
    slug: 'why-does-ai-give-bad-answers',
    publishedDate: '2026-09-11',
    updatedDate: '2026-11-12',
    question: 'Why does AI give bad answers?',
    seoTitle: 'Why Does AI Give Bad Answers? | NTA',
    description: 'Learn why AI can sound confident while missing facts or context, and how a small business can correct it responsibly.',
    answer: 'AI can sound confident while missing context, making assumptions, or simply being wrong. Treat a polished answer as a starting point: question it, add the facts it lacks, and verify anything important.',
    context: 'AI predicts useful language; it does not own the business consequences of a bad answer. The person closest to the work still has to decide what is accurate, appropriate, and safe to use.',
    nextStep: "Try the worked example below with made-up information first. Put the approved facts beside the AI draft, mark every added claim, and ask for a revision that uses only the facts. Have the person who knows the work check the final answer and any unanswered question.",
    resources: [
      { title: 'Why AI Gives Wrong Answers and How to Correct It', path: '/knowledge/ai-foundations/a-prompt-is-the-beginning-of-a-conversation' },
      { title: 'Why AI Needs Business Context to Be Useful', path: '/knowledge/ai-foundations/ai-needs-context-before-it-can-be-helpful' },
      { title: 'Using AI for Business Decisions Without Giving Up Human Judgment', path: '/knowledge/ai-foundations/ai-can-assist-judgment-it-cannot-own-it' }
    ],
    relatedQuestionSlugs: ['do-i-need-a-perfect-prompt', 'what-can-chatgpt-do-for-a-small-business', 'how-can-employees-use-ai-at-work']
  },
  {
    group: 'practical-ai',
    slug: 'what-ai-tools-does-a-small-business-really-need',
    publishedDate: '2026-09-11',
    updatedDate: '2026-12-05',
    question: 'What are the best AI tools for small business?',
    seoTitle: 'What Are the Best AI Tools for Small Business? | NTA',
    description: 'Most small businesses need a useful AI assistant, trusted company context, and one practical job before they need more tools.',
    answer: 'Most businesses do not need a long list of AI tools. Start with one dependable assistant, an approved way to handle company information, and one useful job; add tools only when the work truly requires them.',
    context: 'A crowded tool list can become another project to manage. The right tool is the one that helps a real person do a real job better without making the business more complicated.',
    nextStep: "Compare tools on the same real task using approved, non-sensitive information. Check output quality, review time, privacy controls, connections to the software you already use, and total cost. Choose the simplest option that meets the job rather than the longest feature list.",
    resources: [
      { title: 'How to Choose the Right AI Model for the Work', path: '/knowledge/ai-foundations/use-the-model-that-gets-the-job-done' },
      { title: 'Start With the Work, Not the Tool', path: '/knowledge/ai-foundations/start-with-the-work-not-the-tool' },
      { title: 'How to Build Your First AI Teammate', path: '/knowledge/ai-foundations/building-your-first-ai-teammate' }
    ],
    relatedQuestionSlugs: ['where-should-i-start-with-ai', 'how-can-employees-use-ai-at-work', 'how-can-ai-use-knowledge-already-inside-my-company']
  },
  {
    group: 'practical-ai',
    slug: 'how-can-employees-use-ai-at-work',
    publishedDate: '2026-09-11',
    updatedDate: '2026-11-12',
    question: 'Will AI replace employees in a small business?',
    seoTitle: 'Will AI Replace Employees in a Small Business? | NTA',
    description: 'Use AI to support employees with practical approved uses, privacy boundaries, and human accountability—not to replace their judgment or relationships.',
    answer: 'AI can support employees, but it should not replace the judgment, relationships, and accountability people bring to a small business. Give the team approved uses, examples, privacy boundaries, and a person responsible for the final answer.',
    context: 'Good use at work is not about turning people loose with a new tool and hoping for the best. It is about helping people use it in ways that support customers, protect information, and keep responsibility clear.',
    nextStep: "Try the same customer-update task with and without AI. Let the employee check both versions against the original facts. Compare the complete time, corrections, and finished quality together, then agree on the next small improvement. Treat this as a work trial, not evidence about future staffing.",
    resources: [
      { title: 'How AI Can Support a Small Business Team Without Replacing People', path: '/knowledge/business-foundations/ai-is-my-team-not-my-replacement' },
      { title: 'Using AI for Business Decisions Without Giving Up Human Judgment', path: '/knowledge/ai-foundations/ai-can-assist-judgment-it-cannot-own-it' },
      { title: 'How to Build Your First AI Teammate', path: '/knowledge/ai-foundations/building-your-first-ai-teammate' }
    ],
    relatedQuestionSlugs: ['how-can-a-small-business-use-ai', 'why-does-ai-give-bad-answers', 'what-ai-tools-does-a-small-business-really-need']
  },
  {
    group: 'marketing-decisions',
    slug: 'how-much-should-a-small-business-spend-on-marketing',
    publishedDate: '2026-09-11',
    updatedDate: '2026-12-07',
    question: 'How much should a small business spend on marketing?',
    seoTitle: 'How Much Should a Small Business Spend on Marketing? | NTA',
    description: 'There is no honest universal marketing budget. Start with an amount you can sustain and use it to build a stronger foundation.',
    answer: 'There is no honest universal number. Start with an amount you can sustain long enough to learn, then use it to strengthen the foundation, measurement, and follow-up before scattering money across disconnected activity.',
    context: 'The right amount depends on the business, its capacity, the customer it is trying to reach, and what already works. A smaller consistent investment that leaves something useful behind can matter more than a larger burst that disappears.',
    nextStep: 'Before choosing a dollar amount, decide what part of the customer path needs the most help: being found, being understood, being trusted, being contacted, or being followed up with.',
    resources: [
      { title: 'NTA Journal: Build With the Budget You Have', path: '/journal/issue-5-build-with-the-budget-you-have' },
      { title: 'Understanding Before Spending', path: '/knowledge/business-foundations/understanding-before-spending' },
      { title: 'Why Understanding Comes Before Small Business Advertising', path: '/knowledge/truth-about-business-growth/why-understanding-comes-before-advertising' }
    ],
    relatedQuestionSlugs: ['what-should-i-do-with-my-first-500-marketing-budget', 'why-does-marketing-require-ongoing-spending', 'how-do-i-know-whether-my-marketing-is-working']
  },
  {
    group: 'marketing-decisions',
    slug: 'what-should-i-do-with-my-first-500-marketing-budget',
    question: 'What should I do with my first $500 marketing budget?',
    seoTitle: 'What Should I Do With My First $500 Marketing Budget? | NTA',
    description: 'Use a first $500 marketing budget to improve a foundation you own instead of spreading it across a one-time campaign.',
    answer: 'Put the first dollars into something you own and can keep using: clearer customer information, local visibility, proof, a stronger website path, or follow-up. Do not spread it so thin that it disappears into a one-time campaign.',
    context: 'A first budget does not have to do every marketing job at once. It should make the next customer interaction clearer and make the next dollar more useful than the last one.',
    nextStep: 'Look for the first point where a customer gets confused or hesitates. Use the budget to improve that one part of the path before buying more attention.',
    resources: [
      { title: 'NTA Journal: Build With the Budget You Have', path: '/journal/issue-5-build-with-the-budget-you-have' },
      { title: 'Growth Systems vs. Marketing Campaigns', path: '/growth-systems-vs-campaigns' },
      { title: 'Why Understanding Comes Before Small Business Advertising', path: '/knowledge/truth-about-business-growth/why-understanding-comes-before-advertising' }
    ],
    relatedQuestionSlugs: ['how-much-should-a-small-business-spend-on-marketing', 'why-does-marketing-require-ongoing-spending', 'why-isnt-my-website-generating-leads']
  },
  {
    group: 'marketing-decisions',
    slug: 'why-does-marketing-require-ongoing-spending',
    question: 'Why does marketing require ongoing spending?',
    seoTitle: 'Why Does Marketing Require Ongoing Spending? | NTA',
    description: 'Marketing needs ongoing care to maintain visibility and trust, but the goal is to build assets that keep working over time.',
    answer: 'Marketing does not mean paying for ads forever, but visibility and trust require ongoing care. Some spending buys temporary attention; lasting progress comes from continually improving useful information, customer experience, follow-up, and proof.',
    context: 'Markets change, customers ask new questions, and a business has to keep its information accurate and useful. The purpose of ongoing work is not endless activity; it is to make the system stronger month after month.',
    nextStep: 'Separate what gives you a short burst of attention from what leaves an asset behind. Give the next investment a job in both the present and the future.',
    resources: [
      { title: 'Growth Systems vs. Marketing Campaigns', path: '/growth-systems-vs-campaigns' },
      { title: 'How Owned Digital Assets Support Small Business Growth', path: '/knowledge/what-is-digital-trust/digital-assets-keep-working' },
      { title: 'Why Traditional Marketing Is No Longer Enough for Small Business', path: '/knowledge/what-is-digital-trust/why-traditional-marketing-is-no-longer-enough' }
    ],
    relatedQuestionSlugs: ['how-much-should-a-small-business-spend-on-marketing', 'what-should-i-do-with-my-first-500-marketing-budget', 'how-do-i-know-whether-my-marketing-is-working']
  },
  {
    group: 'marketing-decisions',
    slug: 'how-do-i-know-whether-my-marketing-is-working',
    question: 'How do I know whether my marketing is working?',
    seoTitle: 'How Do I Know Whether My Marketing Is Working? | NTA',
    description: 'Measure marketing with qualified calls, booked work, new customers, repeat business, referrals, and what happens after people find you.',
    answer: 'Start with business outcomes: qualified calls, booked work, new customers, repeat business, referrals, and revenue—not likes alone. Track how people found you and what happened next, then improve the weak point in the path.',
    context: 'A campaign can create activity without creating progress. The point is to see whether the right people are moving from awareness to understanding, contact, purchase, and a relationship worth keeping.',
    nextStep: 'Pick two outcomes that matter most right now. Ask every new customer how they found you, then look for patterns in the path between attention and real business.',
    resources: [
      { title: 'Growth Systems vs. Marketing Campaigns', path: '/growth-systems-vs-campaigns' },
      { title: 'Small Business Activity vs. Progress: What Creates Growth?', path: '/knowledge/truth-about-business-growth/the-difference-between-activity-and-progress' },
      { title: 'Why Understanding Comes Before Small Business Advertising', path: '/knowledge/truth-about-business-growth/why-understanding-comes-before-advertising' }
    ],
    relatedQuestionSlugs: ['how-much-should-a-small-business-spend-on-marketing', 'why-does-marketing-require-ongoing-spending', 'what-should-i-do-with-my-first-500-marketing-budget']
  },
  {
    group: 'trust-and-visibility',
    slug: 'why-isnt-my-website-generating-leads',
    publishedDate: '2026-09-11',
    updatedDate: '2026-12-07',
    question: 'Why isn’t my website generating leads?',
    seoTitle: 'Why Isn’t My Website Generating Leads? | NTA',
    description: 'A website may need stronger visibility, clarity, proof, a clear next action, or better follow-up—not simply a new design.',
    answer: 'A website can get visits without helping people understand why they should choose you or what to do next. Check visibility, clarity, proof, an easy next action, and follow-up before assuming you simply need a new design.',
    context: 'A useful website acts like a front office. It should answer the questions a customer has before calling, show reasons to trust the business, and make the next step feel simple.',
    nextStep: 'Read the homepage as a new customer. In the first minute, can you tell who the business helps, why it is trustworthy, and what you should do next?',
    resources: [
      { title: 'Why a Small Business Website Is More Than a Brochure', path: '/knowledge/what-is-digital-trust/your-website-is-no-longer-just-a-website' },
      { title: 'Why Customers Trust What They Can Understand', path: '/knowledge/how-customers-decide-who-to-trust/people-trust-what-they-can-understand' },
      { title: 'AI Website Rebuilds for Small Business', path: '/ai-websites' }
    ],
    relatedQuestionSlugs: ['how-do-i-build-customer-trust', 'how-do-i-market-a-local-service-business', 'is-social-media-enough-for-a-small-business']
  },
  {
    group: 'trust-and-visibility',
    slug: 'how-do-i-build-customer-trust',
    question: 'How do I build customer trust?',
    seoTitle: 'How Do I Build Customer Trust? | NTA',
    description: 'Build customer trust by making the business understandable, showing real evidence, keeping promises, and communicating clearly.',
    answer: 'Make your business easy to understand, show real evidence, make promises you can keep, and communicate when something changes. Trust grows from consistent experiences—not a clever claim.',
    context: 'Customers begin deciding whether to trust a business before the first conversation. Your words, website, reviews, responsiveness, and follow-through all give them evidence about what it will be like to work with you.',
    nextStep: 'Choose one promise the business makes every day. Look for the place where a customer could be unsure that you will keep it, then make the proof easier to see.',
    resources: [
      { title: 'How Customers Decide Whether to Trust a Small Business', path: '/knowledge/how-customers-decide-who-to-trust' },
      { title: 'Why Customer Evidence Matters More Than Marketing Claims', path: '/knowledge/how-customers-decide-who-to-trust/customers-trust-evidence-more-than-claims' },
      { title: 'How Small Businesses Build Trust by Keeping Promises', path: '/knowledge/how-customers-decide-who-to-trust/trust-is-built-through-kept-promises' }
    ],
    relatedQuestionSlugs: ['why-isnt-my-website-generating-leads', 'how-do-i-market-a-local-service-business', 'is-social-media-enough-for-a-small-business']
  },
  {
    group: 'trust-and-visibility',
    slug: 'how-do-i-market-a-local-service-business',
    publishedDate: '2026-09-11',
    updatedDate: '2026-12-07',
    question: 'How do I market a local service business?',
    seoTitle: 'How Do I Market a Local Service Business? | NTA',
    description: 'Help local customers find, understand, trust, and contact your service business with accurate information, proof, and follow-up.',
    answer: 'Help people nearby find and understand you before they call: accurate local information, useful service explanations, proof, reviews, easy contact, and dependable follow-up. You do not need to outspend bigger companies; you need to make the local choice clearer and easier.',
    context: 'Local customers are often looking for a business they can understand and trust quickly. Clear service information, consistent local details, real proof, and a good response after the inquiry work together.',
    nextStep: 'Check the information a local customer sees first: Google, your website, and recent reviews. Make sure all three tell the same clear story about what you do and where you work.',
    resources: [
      { title: 'Local marketing in Mason City and North Iowa', path: '/mason-city-iowa' },
      { title: 'What Is Digital Trust for a Small Business?', path: '/knowledge/what-is-digital-trust/what-is-digital-trust' },
      { title: 'Why Traditional Marketing Is No Longer Enough for Small Business', path: '/knowledge/what-is-digital-trust/why-traditional-marketing-is-no-longer-enough' }
    ],
    relatedQuestionSlugs: ['why-isnt-my-website-generating-leads', 'how-do-i-build-customer-trust', 'is-social-media-enough-for-a-small-business']
  },
  {
    group: 'trust-and-visibility',
    slug: 'is-social-media-enough-for-a-small-business',
    publishedDate: '2026-09-11',
    updatedDate: '2026-12-07',
    question: 'Is social media enough for a small business?',
    seoTitle: 'Is Social Media Enough for a Small Business? | NTA',
    description: 'Social media can help a business earn attention, but it should connect to a clear website, local visibility, proof, and follow-up.',
    answer: 'No. Social media can build familiarity and earn attention, but it cannot carry the whole customer path by itself. Connect it to a useful website, local search visibility, proof, a clear next step, and follow-up.',
    context: 'Social media is useful when it helps people keep seeing the business and gives them a reason to learn more. It should be a doorway into a clearer system, not the only place the business exists online.',
    nextStep: 'Look at the last few posts. If someone is interested, can they quickly find the service details, proof, and next step they need somewhere you control?',
    resources: [
      { title: 'Social Media Marketing in Iowa and Southern Minnesota', path: '/ai-social-media' },
      { title: 'Why a Small Business Website Is More Than a Brochure', path: '/knowledge/what-is-digital-trust/your-website-is-no-longer-just-a-website' },
      { title: 'Local marketing in Mason City and North Iowa', path: '/mason-city-iowa' }
    ],
    relatedQuestionSlugs: ['how-do-i-market-a-local-service-business', 'why-isnt-my-website-generating-leads', 'how-do-i-build-customer-trust']
  },
  {
    group: 'trust-and-visibility',
    slug: 'should-a-small-business-still-advertise-on-tv',
    question: 'Should a small business still advertise on TV?',
    seoTitle: 'Should a Small Business Still Advertise on TV? | NTA',
    description: 'TV or streaming can help a small business when it reaches the right audience, supports a clear next step, and can be measured.',
    answer: 'Sometimes—but not just to look bigger. TV or streaming can make sense when it reaches the right local audience, supports a clear next step, can be measured, and fits the business’s capacity to respond.',
    context: 'A television message still needs somewhere useful to lead. It works best as part of a connected path that helps interested people learn more, contact the business, and receive a good response.',
    nextStep: 'Before buying a schedule, decide who it should reach, what they should do next, and how you will know whether the message helped create qualified opportunities.',
    resources: [
      { title: 'Streaming TV Advertising for Small Business', path: '/streaming-tv-advertising' },
      { title: 'Growth Systems vs. Marketing Campaigns', path: '/growth-systems-vs-campaigns' },
      { title: 'Why Understanding Comes Before Small Business Advertising', path: '/knowledge/truth-about-business-growth/why-understanding-comes-before-advertising' }
    ],
    relatedQuestionSlugs: ['how-do-i-know-whether-my-marketing-is-working', 'how-much-should-a-small-business-spend-on-marketing', 'what-should-i-do-with-my-first-500-marketing-budget']
  },
  {
    group: 'practical-ai',
    slug: 'how-can-ai-use-knowledge-already-inside-my-company',
    publishedDate: '2026-09-11',
    updatedDate: '2026-11-12',
    question: 'How can AI use knowledge already inside my company?',
    seoTitle: 'How Can AI Use Knowledge Already Inside My Company? | NTA',
    description: 'Capture and approve business knowledge first, then give AI trusted context to help people find, organize, and use it.',
    answer: 'Begin by capturing and approving the useful knowledge people already carry—customer questions, procedures, explanations, and hard-won lessons. Then give AI that trusted context so it can help people find, organize, and use it without inventing the business’s judgment.',
    context: 'The most valuable knowledge in a small business often lives in the owner’s head or in the habits of experienced people. AI becomes more useful when that knowledge is made clear enough for a person to review and improve.',
    nextStep: "Start with one approved procedure and one recurring customer question. Give the source an owner and review date, limit access to the people who need it, and test whether AI can prepare an answer that stays inside those facts. Keep missing or conflicting information visible for a person to resolve.",
    resources: [
      { title: 'Why AI Works Better When It Learns From the Business', path: '/knowledge/turning-what-a-business-knows-into-an-asset/ai-becomes-more-valuable-when-it-learns-from-the-business' },
      { title: 'Why the Owner’s Knowledge Is a Small Business Asset', path: '/knowledge/turning-what-a-business-knows-into-an-asset/the-most-valuable-knowledge-usually-lives-in-the-owners-head' },
      { title: 'How to Document a Small Business Process So It Can Be Repeated', path: '/knowledge/turning-what-a-business-knows-into-an-asset/documenting-a-process-makes-knowledge-repeatable' }
    ],
    relatedQuestionSlugs: ['what-can-chatgpt-do-for-a-small-business', 'what-ai-tools-does-a-small-business-really-need', 'how-can-employees-use-ai-at-work']
  },
  {
    group: 'trust-and-visibility',
    slug: 'how-can-ai-help-with-customer-follow-up',
    publishedDate: '2026-09-11',
    updatedDate: '2026-12-05',
    question: 'How can AI help with customer follow-up?',
    seoTitle: 'How Can AI Help With Customer Follow-Up? | NTA',
    description: 'Use AI to help organize and prepare better small-business customer follow-up while people remain responsible for the relationship and final response.',
    answer: 'AI can help a small business prepare, organize, summarize, and remember follow-up work. It should support a clear customer process with a person responsible for the relationship, the promise, and the final response.',
    context: 'Follow-up works when the business knows what happened, what the customer needs next, and who is responsible for moving the conversation forward. AI can make that work easier to prepare and organize, but it should never become a reason for a customer to feel ignored or handled carelessly.',
    nextStep: "Map one inquiry from arrival to response: who owns it, what information they need, when to check back, and when a person must take over. Let AI prepare a draft using approved facts. Have the owner of the inquiry check the message, send it through the approved process, and record the next step.",
    resources: [
      { title: 'A Business Should Remember Its Customers', path: '/knowledge/how-businesses-turn-trust-into-lasting-relationships/a-business-should-remember-its-customers' },
      { title: 'Automation Comes After Understanding', path: '/knowledge/ai-foundations/automation-comes-after-understanding' },
      { title: 'Local Lead Systems', path: '/local-lead-systems' }
    ],
    relatedQuestionSlugs: ['why-isnt-my-website-generating-leads', 'how-do-i-market-a-local-service-business', 'how-can-ai-use-knowledge-already-inside-my-company']
  },
  {
    group: 'marketing-decisions',
    slug: 'how-can-ai-help-market-my-small-business',
    publishedDate: '2026-09-11',
    updatedDate: '2026-10-07',
    question: 'How can AI help me market my small business?',
    seoTitle: 'How Can AI Help Me Market My Small Business? | NTA',
    description: 'Use AI to help a small business turn real customer questions and approved knowledge into clearer marketing—without replacing strategy, proof, or judgment.',
    answer: 'AI can help you organize customer questions, prepare first drafts, reuse useful teaching, and keep marketing work moving. It cannot decide what your business should promise, create real proof, or replace a clear customer path.',
    context: 'Marketing becomes more useful when it starts with what customers are trying to understand. AI can make that useful work easier to prepare and repeat, but the business still has to decide what is true, helpful, and worth saying.',
    nextStep: "Choose one question customers ask before buying and write the answer your team can stand behind. Use AI to adapt that approved answer into a website explanation, a short social post, and an email. Check that all three keep the same facts and lead to a useful next step. Measure qualified inquiries and follow-up, not just how much content you produced.",
    resources: [
      { title: 'The Role of AI in Local Marketing', path: '/role-of-ai-in-local-marketing' },
      { title: 'Start With the Work, Not the Tool', path: '/knowledge/ai-foundations/start-with-the-work-not-the-tool' },
      { title: 'Growth Systems vs. Marketing Campaigns', path: '/growth-systems-vs-campaigns' }
    ],
    relatedQuestionSlugs: ['how-can-ai-help-me-get-more-customers', 'how-can-ai-help-with-social-media-for-my-business', 'how-can-a-small-business-use-ai']
  },
  {
    group: 'trust-and-visibility',
    slug: 'how-can-ai-help-me-get-more-customers',
    question: 'How can AI help me get more customers?',
    seoTitle: 'How Can AI Help Me Get More Customers? | NTA',
    description: 'AI can help make a small business easier to find, understand, and follow up with; it cannot guarantee customers or replace trust.',
    answer: 'AI can help a business make useful information clearer, turn repeated questions into helpful content, and support timely follow-up. More customers still come from being found, understood, trusted, and served well.',
    context: 'Getting more customers is not one AI task. It is a connected path: the right people need to find the business, understand why it fits, see evidence, take a next step, and receive a good response.',
    nextStep: 'Look at the last five new inquiries. Find the point where people were most confused, hesitant, or delayed, then improve that one part of the customer path.',
    resources: [
      { title: 'Why a Small Business Website Is More Than a Brochure', path: '/knowledge/what-is-digital-trust/your-website-is-no-longer-just-a-website' },
      { title: 'Why Customer Evidence Matters More Than Marketing Claims', path: '/knowledge/how-customers-decide-who-to-trust/customers-trust-evidence-more-than-claims' },
      { title: 'Local marketing in Mason City and North Iowa', path: '/mason-city-iowa' }
    ],
    relatedQuestionSlugs: ['how-can-ai-help-market-my-small-business', 'why-isnt-my-website-generating-leads', 'how-can-ai-help-with-customer-follow-up']
  },
  {
    group: 'practical-ai',
    slug: 'how-can-ai-save-me-time-in-my-business',
    publishedDate: '2026-09-11',
    updatedDate: '2026-10-07',
    question: 'How can AI save me time in my business?',
    seoTitle: 'How Can AI Save Me Time in My Business? | NTA',
    description: 'Use AI to reduce repeated setup, organize work, and prepare first versions in a small business while keeping people responsible for the result.',
    answer: 'AI can save time by helping people prepare, organize, summarize, and start repeated work. The best use is usually one frustrating task with a clear result—not automating everything at once.',
    context: 'Time savings are real when the business removes repeated setup without losing the information and judgment that make the work good. The right test is whether a person can review the result faster and with more confidence.',
    nextStep: "Time one repeated task without AI, then try the same kind of task with AI. Count preparation, prompting, fact-checking, corrections, and final review. Compare total time and whether the finished work meets the same standard; a fast first draft is not a saving if it creates more rework.",
    resources: [
      { title: 'Automation Comes After Understanding', path: '/knowledge/ai-foundations/automation-comes-after-understanding' },
      { title: 'How to Document a Small Business Process So It Can Be Repeated', path: '/knowledge/turning-what-a-business-knows-into-an-asset/documenting-a-process-makes-knowledge-repeatable' },
      { title: 'How to Build Your First AI Teammate', path: '/knowledge/ai-foundations/building-your-first-ai-teammate' }
    ],
    relatedQuestionSlugs: ['where-should-i-start-with-ai', 'what-should-i-automate-in-my-small-business', 'is-ai-worth-it-for-a-small-business']
  },
  {
    group: 'marketing-decisions',
    slug: 'how-can-ai-help-with-social-media-for-my-business',
    publishedDate: '2026-09-11',
    updatedDate: '2026-12-05',
    question: 'How can AI help with social media for my business?',
    seoTitle: 'How Can AI Help With Social Media for My Business? | NTA',
    description: 'Use AI to prepare and organize more useful social content from real customer questions while keeping the business voice, judgment, and customer path clear.',
    answer: 'AI can help turn real customer questions, service knowledge, and local moments into draft posts, captions, ideas, and a steadier plan. A person still needs to make the content true, useful, and connected to a clear next step.',
    context: 'Social media works best as one doorway in a larger customer path. It should help people understand the business and find useful information, not become a stream of generic activity.',
    nextStep: "Choose one approved lesson and one question it answers. Prepare a short post that gives a useful answer in the business’s own voice, then link to the fuller website explanation. Check the facts and destination before publishing, and record any useful questions or inquiries that come back.",
    resources: [
      { title: 'Why a Small Business Website Is More Than a Brochure', path: '/knowledge/what-is-digital-trust/your-website-is-no-longer-just-a-website' },
      { title: 'Start With the Work, Not the Tool', path: '/knowledge/ai-foundations/start-with-the-work-not-the-tool' },
      { title: 'Social Media Marketing', path: '/ai-social-media' }
    ],
    relatedQuestionSlugs: ['how-can-ai-help-market-my-small-business', 'is-social-media-enough-for-a-small-business', 'how-can-ai-help-me-get-more-customers']
  },
  {
    group: 'trust-and-visibility',
    slug: 'how-can-ai-help-my-small-business-website',
    question: 'How can AI help my small-business website?',
    seoTitle: 'How Can AI Help My Small-Business Website? | NTA',
    description: 'AI can help a small-business website answer more real questions and keep information organized, but it cannot replace clarity, proof, or follow-up.',
    answer: 'AI can help you turn repeated customer questions into clearer website content, organize a first draft, and identify information that needs attention. It cannot make a weak offer trustworthy or replace the human follow-up after someone reaches out.',
    context: 'A website helps when it acts like a useful front office: clear about who the business helps, specific about what it does, grounded in real evidence, and easy to contact. AI should support that work, not cover up a missing customer path.',
    nextStep: 'Read one important page with a customer question in mind. Improve the first answer, the proof, and the next step before adding more pages or features.',
    resources: [
      { title: 'Why a Small Business Website Is More Than a Brochure', path: '/knowledge/what-is-digital-trust/your-website-is-no-longer-just-a-website' },
      { title: 'Why Customers Trust What They Can Understand', path: '/knowledge/how-customers-decide-who-to-trust/people-trust-what-they-can-understand' },
      { title: 'Why Isn’t My Website Generating Leads?', path: '/knowledge/questions/why-isnt-my-website-generating-leads' }
    ],
    relatedQuestionSlugs: ['why-isnt-my-website-generating-leads', 'how-can-my-business-show-up-in-chatgpt-and-ai-search', 'how-can-ai-help-me-get-more-customers']
  },
  {
    group: 'trust-and-visibility',
    slug: 'how-can-my-business-show-up-in-chatgpt-and-ai-search',
    publishedDate: '2026-09-11',
    updatedDate: '2026-12-07',
    question: 'How can my business show up in ChatGPT and AI search?',
    seoTitle: 'How Can My Business Show Up in ChatGPT and AI Search? | NTA',
    description: 'Help AI search systems understand a business with accurate, specific, consistent, and useful information across the website and public web—without chasing guarantees.',
    answer: 'There is no button that makes a business appear in ChatGPT or AI search. The practical work is to make the business easy to understand through accurate, specific, useful, and consistent information on the website and across the places customers find it.',
    context: 'AI search systems depend on available information and can change their answers. A business improves its chances by clearly explaining services, location or service area, evidence, and customer answers—then keeping those details consistent and current.',
    nextStep: "Choose one important service and one question a customer asks about it. Make the answer publicly accessible, explain your service area, include genuine supporting evidence, and link it from related pages. Check that search systems can crawl the page and that public business details agree. Track relevant queries and inquiries over time; a single AI response is not a reliable visibility measurement.",
    resources: [
      { title: 'What Is GEO? Getting Your Business Ready for AI Search', path: '/knowledge/ai-foundations/what-is-geo-getting-your-business-ready-for-ai-search' },
      { title: 'AI Visibility Basics', path: '/ai-visibility-basics' },
      { title: 'What Changed Online', path: '/what-changed-online' },
      { title: 'How Owned Digital Assets Support Small Business Growth', path: '/knowledge/what-is-digital-trust/digital-assets-keep-working' }
    ],
    relatedQuestionSlugs: ['how-can-ai-help-my-small-business-website', 'how-can-ai-help-me-get-more-customers', 'how-can-ai-help-market-my-small-business']
  },
  {
    group: 'practical-ai',
    slug: 'what-should-i-automate-in-my-small-business',
    publishedDate: '2026-09-11',
    updatedDate: '2026-11-12',
    question: 'What should I automate in my small business?',
    seoTitle: 'What Should I Automate in My Small Business? | NTA',
    description: 'Start small-business automation with a clear, repeated, low-risk task and a person accountable for what goes out to customers.',
    answer: 'Automate work that is repeated, clearly understood, and low risk when reviewed: reminders, status updates, organized notes, routine preparation, and handoffs. Keep people responsible for decisions, exceptions, promises, and sensitive customer situations.',
    context: 'Automation works after the business understands the work well enough to explain it. If the process is unclear or the outcome affects a customer in a meaningful way, fix the process and keep human review before automating more.',
    nextStep: "Choose one repeated process, such as preparing a reply to a new inquiry. Write down what starts it, what information it may use, what it may prepare, and who handles exceptions. Keep sending, prices, appointments, and promises with a person until you have separately approved and tested those actions.",
    resources: [
      { title: 'Automation Comes After Understanding', path: '/knowledge/ai-foundations/automation-comes-after-understanding' },
      { title: 'How to Document a Small Business Process So It Can Be Repeated', path: '/knowledge/turning-what-a-business-knows-into-an-asset/documenting-a-process-makes-knowledge-repeatable' },
      { title: 'Using AI for Business Decisions Without Giving Up Human Judgment', path: '/knowledge/ai-foundations/ai-can-assist-judgment-it-cannot-own-it' }
    ],
    relatedQuestionSlugs: ['how-can-ai-save-me-time-in-my-business', 'how-can-ai-help-with-customer-follow-up', 'how-can-employees-use-ai-at-work']
  },
  {
    group: 'practical-ai',
    slug: 'is-ai-safe-for-my-small-business-and-customer-data',
    publishedDate: '2026-09-11',
    updatedDate: '2026-10-07',
    question: 'Is AI safe for my small business and customer data?',
    seoTitle: 'Is AI Safe for My Small Business and Customer Data? | NTA',
    description: 'A calm small-business guide to using AI more safely: know the tool, set data boundaries, use approved information, and keep human accountability.',
    answer: 'AI can be used more safely when a business knows which tool it is using, sets clear data boundaries, uses approved information, and keeps people accountable for customer-facing work. Do not put sensitive or confidential information into a tool until you understand and approve how it will be handled.',
    context: 'Safety is not a simple yes-or-no setting. It depends on the tool, its account and privacy controls, the type of information, who can use it, and the rules the business gives its team. Some situations also require legal, privacy, or industry-specific guidance.',
    nextStep: "Write a team rule naming the approved tool and account, what information may be entered, what must stay out, who approves exceptions, and who reviews the result. Check the provider’s current data handling, retention, access, and training settings for that account. Use a made-up or anonymized example for the first test instead of a real customer record.",
    resources: [
      { title: 'NTA AI Policy', path: '/ai-policy' },
      { title: 'Why AI Needs Business Context to Be Useful', path: '/knowledge/ai-foundations/ai-needs-context-before-it-can-be-helpful' },
      { title: 'Using AI for Business Decisions Without Giving Up Human Judgment', path: '/knowledge/ai-foundations/ai-can-assist-judgment-it-cannot-own-it' }
    ],
    relatedQuestionSlugs: ['how-can-employees-use-ai-at-work', 'what-can-chatgpt-do-for-a-small-business', 'what-should-i-automate-in-my-small-business']
  },
  {
    group: 'practical-ai',
    slug: 'is-ai-worth-it-for-a-small-business',
    publishedDate: '2026-09-11',
    updatedDate: '2026-10-07',
    question: 'Is AI worth it for a small business?',
    seoTitle: 'Is AI Worth It for a Small Business? | NTA',
    description: 'Decide whether AI is worth it for a small business by testing one useful task, the time and quality it changes, and the responsibility it requires.',
    answer: 'AI is worth it when it helps a real person do useful work better, faster, or more consistently without creating new risk or confusion. It is not worth it just because another tool promises to do everything.',
    context: 'The value of AI is not the tool itself. It is the difference it makes in a real task: less repeated setup, clearer information, better preparation, or a more dependable customer path—while people remain responsible for the result.',
    nextStep: "Test one task and record the full cost: subscriptions, setup, use, review, and rework. Compare the finished result with your usual process. Decide whether the time saved, quality improved, or more dependable follow-up justifies that cost. Keep the useful approved answer or checklist even if you decide not to keep the tool.",
    resources: [
      { title: 'How Can AI Help My Small Business?', path: '/knowledge/questions/how-can-a-small-business-use-ai' },
      { title: 'What Are the Best AI Tools for Small Business?', path: '/knowledge/questions/what-ai-tools-does-a-small-business-really-need' },
      { title: 'Start With the Work, Not the Tool', path: '/knowledge/ai-foundations/start-with-the-work-not-the-tool' }
    ],
    relatedQuestionSlugs: ['how-can-ai-save-me-time-in-my-business', 'what-ai-tools-does-a-small-business-really-need', 'where-should-i-start-with-ai']
  }
];

// Shown in the "Questions owners are asking right now" strip at the top of the
// Find an Answer page (/knowledge/questions). Replace this list when the topics
// owners are discussing change; the questions themselves stay in the library.
export const askingNowQuestions = trendingDoorwayQuestions;

export const firstQuestionDoorwaySlugs = [
  'how-can-a-small-business-use-ai',
  'where-should-i-start-with-ai',
  'what-ai-tools-does-a-small-business-really-need',
  'how-can-ai-help-market-my-small-business',
  'how-can-ai-help-me-get-more-customers',
  'how-can-ai-save-me-time-in-my-business',
  'what-can-chatgpt-do-for-a-small-business',
  'how-can-ai-help-with-social-media-for-my-business',
  'how-can-ai-help-my-small-business-website',
  'how-can-my-business-show-up-in-chatgpt-and-ai-search',
  'how-can-ai-help-with-customer-follow-up',
  'what-should-i-automate-in-my-small-business',
  'is-ai-safe-for-my-small-business-and-customer-data',
  'how-can-employees-use-ai-at-work',
  'is-ai-worth-it-for-a-small-business'
];

export function getKnowledgeQuestionBySlug(slug) {
  return knowledgeQuestions.find((question) => question.slug === String(slug || '').toLowerCase()) || null;
}

export function getKnowledgeQuestionPath(questionOrSlug) {
  const slug = typeof questionOrSlug === 'string' ? questionOrSlug : questionOrSlug?.slug;
  return '/knowledge/questions/' + slug;
}

export function getRelatedKnowledgeQuestions(question, limit = 3) {
  const requested = question?.relatedQuestionSlugs || [];
  const related = requested
    .map((slug) => getKnowledgeQuestionBySlug(slug))
    .filter(Boolean);

  if (related.length >= limit) return related.slice(0, limit);

  return [
    ...related,
    ...knowledgeQuestions.filter((candidate) =>
      candidate.slug !== question?.slug &&
      candidate.group === question?.group &&
      !related.some((item) => item.slug === candidate.slug)
    )
  ].slice(0, limit);
}