// Website accessibility (ADA) service page — one source for the React page and
// the crawler snapshot. /accessible-websites was merged into this page on
// Dec 14, 2026 and now redirects here. Keep claims to what NTA actually does;
// NTA does not give legal advice or promise legal compliance.

export const ADA_PAGE = {
  kicker: 'Website accessibility (ADA)',
  heading: 'Make Your Website Easier for People to Use',
  question: 'What does website accessibility work actually involve?',
  answer: 'Accessibility work means finding and fixing the barriers that stop people from reading your website, moving through it, or contacting you, including people who use a keyboard, a screen reader, zoom, or other assistive technology. It takes hands-on testing, content fixes, and retesting as the site changes. A quick scan, badge, or overlay cannot do it alone.',
  benefitsHeading: 'Why it matters for a small business',
  benefits: [
    { title: 'Customer trust', body: 'Give people more reliable ways to read, navigate, and reach you, including with assistive technology.' },
    { title: 'Search and AI visibility', body: 'Clear headings, descriptive links, and text alternatives also make your content easier for search engines and AI tools to understand. They do not guarantee rankings.' },
    { title: 'A better site on every device', body: 'Readable text, visible focus, and forms with clear instructions improve the experience on phones, tablets, and computers.' },
  ],
  stepsHeading: 'How a useful review works',
  steps: [
    { title: 'Identify barriers', body: 'Review representative pages and important tasks such as finding information, contacting you, signing up, and downloading resources.' },
    { title: 'Test the experience', body: 'Combine automated checks with keyboard, zoom, screen reader, and form testing. Include captions and documents in the review.' },
    { title: 'Fix and retest', body: 'Prioritize issues that block people, fix the underlying pages and content, and verify the tasks again after changes.' },
  ],
  checklistHeading: 'What we review and improve',
  checklist: [
    'Review against WCAG 2.2 AA as a practical benchmark',
    'Layouts that reflow at high zoom and on small screens',
    'Semantic structure and screen reader checks',
    'Keyboard navigation and visible focus',
    'Forms with labels, instructions, and useful errors',
    'Text and control contrast checks',
    'Text alternatives for meaningful images',
    'Headings, landmarks, and descriptive links',
    'Video captions and document alternatives review',
    'Retesting after changes and new content',
  ],
  legalHeading: 'About ADA and WCAG',
  legal: [
    'The ADA applies to services offered online by businesses open to the public. WCAG is a useful technical benchmark for the work, but a quick scan, badge, or overlay cannot establish accessibility or legal compliance. A claim about compliance calls for a defined scope and a real evaluation of the site and its content.',
    'NTA helps you find and fix barriers. We do not give legal advice; if you have received a demand letter or have a legal question, talk with an attorney.',
  ],
  faqHeading: 'Common questions',
  faqs: [
    {
      question: 'Will an accessibility widget or overlay make my website ADA compliant?',
      answer: 'No. An overlay or widget can change how a page looks, but it does not fix the underlying code, content, forms, or documents. Real improvement comes from testing the site and fixing the barriers people actually run into.',
    },
    {
      question: 'What standard do you check my website against?',
      answer: 'We use WCAG 2.2 AA as a practical benchmark, and we combine automated checks with hands-on keyboard, zoom, screen reader, and form testing.',
    },
    {
      question: 'Is accessibility a one-time fix?',
      answer: 'No. New pages, photos, videos, and documents can bring new barriers. A useful approach includes retesting after changes and checking new content as it is added.',
    },
    {
      question: 'How much does an accessibility review cost?',
      answer: 'It depends on the size of the site and which pages and tasks matter most. We agree on the scope and price with you before any work begins.',
    },
  ],
  ctaHeading: 'Start with a conversation',
  ctaBody: 'Tell us which pages or tasks need attention. An automated scan can find some issues; hands-on checks are part of a meaningful review.',
  ownSiteNote: 'If you are experiencing a barrier on our own site, tell us which page and task. We can help you access the information while we address the issue.',
};
