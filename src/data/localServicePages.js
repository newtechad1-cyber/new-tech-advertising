// Local and regional service-area pages. Plain data so the React pages, route
// metadata and the static crawler HTML (scripts/generate-seo-pages.mjs) all
// publish the same words. NTA is home-based: never add a street address here.
import {
  NTA_LOCAL_SERVICE_AREA,
  NTA_REGIONAL_SERVICE_AREA,
  formatAreaList,
} from '../config/serviceArea.js';

export const LOCAL_PAGES_LAST_MODIFIED = '2026-12-07';

const SERVICES = [
  {
    name: 'Websites',
    href: '/ai-websites',
    text: 'New websites and rebuilds that explain what you do, load well on phones, and make it easy to call, text, or ask a question.',
  },
  {
    name: 'Getting found on Google and in AI search',
    href: '/ai-seo',
    text: 'Clear business information, a well-kept Google Business Profile, and pages that answer what customers actually search for.',
  },
  {
    name: 'Social media',
    href: '/ai-social-media',
    text: 'Useful, consistent posts that show your work and keep your business in front of the people who already know you.',
  },
  {
    name: 'Video',
    href: '/ai-video-marketing',
    text: 'Short videos that explain your work and products, used on your website, YouTube, and social channels.',
  },
  {
    name: 'Practical AI help',
    href: '/practical-ai-for-small-business',
    text: 'Plain-language help using AI on real tasks in your business, with people still making the decisions.',
  },
  {
    name: 'Follow-up and back-office systems',
    href: '/back-office-solutions',
    text: 'Connecting inquiries, follow-up, tasks, and business knowledge so less depends on memory.',
  },
];

const LOCAL_WORK = [
  {
    name: 'Appliance Outlet Supercenter',
    href: '/case-studies/appliance-outlet',
    text: 'A Mason City store whose December campaign, video, and customer website NTA keeps connected.',
  },
  {
    name: 'Monson Plumbing, Heating & Excavating',
    href: '/case-studies/monson-plumbing',
    text: 'A Mason City trades business with a new website that the owner says is already bringing in business.',
  },
  {
    name: 'Johnson Heating & Air Conditioning',
    href: '/case-studies/johnson-heating',
    text: 'A Mason City-area company NTA has worked with for roughly 14 years, from advertising and websites to accurate business information and reporting.',
  },
];

export const LOCAL_SERVICE_PAGES = {
  '/mason-city-iowa': {
    title: 'Websites, Marketing & Practical AI in Mason City, IA | NTA',
    description: 'New Tech Advertising helps Mason City and Clear Lake area businesses with websites, Google visibility, social media, video and practical AI.',
    kicker: 'Mason City, Iowa',
    heading: 'Websites, local marketing and practical AI for Mason City businesses',
    intro: [
      'New Tech Advertising is a Mason City business. Rick Hesse has helped local owners with advertising, websites, and marketing since 2012, and today that work includes practical AI.',
      'If you run a shop, restaurant, trade, or service business in Mason City or the surrounding area, NTA can help you get found, explain what you do, and follow up with the people who reach out.',
    ],
    servicesHeading: 'What NTA helps Mason City businesses with',
    services: SERVICES,
    workHeading: 'Work with Mason City businesses',
    work: LOCAL_WORK,
    areaHeading: 'Towns NTA serves locally',
    areaText: `Locally, NTA works with businesses in ${formatAreaList(NTA_LOCAL_SERVICE_AREA)}.`,
    areaLink: { href: '/north-iowa-southern-minnesota', label: 'See the full North Iowa and Southern Minnesota service area' },
    faqs: [
      {
        question: 'Does New Tech Advertising have an office I can visit?',
        answer: 'NTA is based in Mason City but does not have a storefront. Start with a call or text to 641-420-8816, a message through the contact page, or a free 30-minute conversation with Rick.',
      },
      {
        question: 'What does it cost to get started?',
        answer: 'The first 30-minute conversation and the Business Gap Audit are free. If paid work would help, the scope, responsibilities, and price are agreed before it begins.',
      },
      {
        question: 'Do you only work with Mason City businesses?',
        answer: 'No. Mason City and the Clear Lake area are home, and NTA also serves North Iowa and Southern Minnesota, including Albert Lea, Austin, and Rochester.',
      },
    ],
  },
  '/north-iowa-southern-minnesota': {
    title: 'Websites & Marketing: North Iowa & Southern Minnesota | NTA',
    description: 'Websites, Google visibility, social media, video and practical AI for small businesses across North Iowa and Southern Minnesota, from Mason City-based NTA.',
    kicker: 'North Iowa and Southern Minnesota',
    heading: 'Websites, marketing and practical AI for small businesses across North Iowa and Southern Minnesota',
    intro: [
      'New Tech Advertising is based in Mason City, Iowa and works with small businesses throughout North Iowa and Southern Minnesota.',
      'Whether you are in Clear Lake, Charles City, Albert Lea, Austin, or Rochester, the work starts the same way: a conversation about how your business works and what your customers need before anything is recommended.',
    ],
    servicesHeading: 'What NTA helps regional businesses with',
    services: SERVICES,
    workHeading: 'Examples from the region',
    work: LOCAL_WORK,
    areaHeading: 'Where NTA works',
    areaText: `Locally, NTA works with businesses in ${formatAreaList(NTA_LOCAL_SERVICE_AREA)}. Regionally, NTA serves the rest of North Iowa and Southern Minnesota, including ${formatAreaList(NTA_REGIONAL_SERVICE_AREA)}.`,
    areaLink: { href: '/mason-city-iowa', label: 'More about NTA in Mason City' },
    faqs: [
      {
        question: 'Can NTA work with a business that is not near Mason City?',
        answer: 'Yes. Much of the work happens by phone, text, video, and shared documents, so distance within North Iowa and Southern Minnesota is rarely a barrier. NTA can also work with businesses elsewhere in the United States.',
      },
      {
        question: 'What does it cost to get started?',
        answer: 'The first 30-minute conversation and the Business Gap Audit are free. If paid work would help, the scope, responsibilities, and price are agreed before it begins.',
      },
      {
        question: 'How do I start?',
        answer: 'Call or text 641-420-8816, send a message through the contact page, or book a free 30-minute conversation with Rick.',
      },
    ],
  },
};

export function getLocalServicePage(pathname) {
  return LOCAL_SERVICE_PAGES[pathname] || null;
}
