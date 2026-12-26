// Local and regional service-area pages. Plain data so the React pages, route
// metadata and the static crawler HTML (scripts/generate-seo-pages.mjs) all
// publish the same words. NTA is home-based: never add a street address here.
import {
  NTA_LOCAL_SERVICE_AREA,
  NTA_REGIONAL_SERVICE_AREA,
  formatAreaList,
} from '../config/serviceArea.js';

export const LOCAL_PAGES_LAST_MODIFIED = '2026-12-26';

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

// Clients named on a town page are real NTA clients Rick has confirmed may be
// named. A work item without href has no page of its own and renders as text.
const PAPA_EVERETTS = {
  name: "Papa Everett's Pizza",
  text: "A Clear Lake restaurant NTA worked with for ten years, until it was sold in May 2026.",
};

// Monson's own site lists its office in Mason City and a retail location at
// Brothers Ace Hardware in Clear Lake, and names Clear Lake as a town served.
const MONSON_CLEAR_LAKE = {
  name: 'Monson Plumbing, Heating & Excavating',
  href: '/case-studies/monson-plumbing',
  text: 'Serves Clear Lake and Mason City, with a retail location at Brothers Ace Hardware in Clear Lake. Owner Jay Monson says the new website NTA built is already bringing him business.',
};

const CLUB_FITNESS = {
  name: 'Club Fitness, Fort Dodge',
  href: '/case-studies/club-fitness',
  text: 'A live website rebuild at clubfitnessfd.com for an 18+ fitness and recovery center, built around clear service pages, 24/7 access and an easy way to join.',
};

const CATTLEMANS = {
  name: "Cattleman's Dining, Belmond",
  href: '/case-studies/cattlemans-dining',
  text: 'Over a year of ongoing work for this North Iowa steakhouse at Belmond Country Club — website, menu, events, reservations, and a Restaurant Growth Roadmap.',
};

const NTA_SELF_CASE = {
  name: 'New Tech Advertising (our own proof)',
  href: '/case-studies/how-nta-became-a-digital-growth-office',
  text: 'NTA tests everything on itself first — connecting our website, search visibility, Knowledge Library, and practical AI before ever offering a system to a client.',
};

// Rochester has no NTA client yet. It is the expansion city in the same TV
// market (Nielsen's Rochester-Mason City-Austin DMA), so its page must say so
// plainly and show only real work from elsewhere in that market.
export const DMA_COUNTIES_TEXT = 'Olmsted, Dodge, Fillmore, Mower and Freeborn counties in Minnesota and Cerro Gordo, Floyd, Hancock, Howard, Mitchell, Winnebago and Worth counties in Iowa';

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
    townLinks: [{ href: '/clear-lake-iowa', label: 'Clear Lake, Iowa' }],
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
        answer: 'No. Mason City and the Clear Lake area are home, and NTA also serves North Iowa, Fort Dodge and Webster City, and Southern Minnesota, including Albert Lea, Austin, and Rochester.',
      },
    ],
  },
  '/north-iowa-southern-minnesota': {
    title: 'Websites & Marketing: North Iowa & Southern Minnesota | NTA',
    description: 'Websites, Google visibility, social media, video and practical AI for small businesses across North Iowa and Southern Minnesota, from Mason City-based NTA.',
    kicker: 'North Iowa and Southern Minnesota',
    heading: 'Websites, marketing and practical AI for small businesses across North Iowa and Southern Minnesota',
    intro: [
      'New Tech Advertising is based in Mason City, Iowa and works with small businesses throughout North Iowa and Southern Minnesota. That area is the Rochester–Mason City–Austin TV market, which is how Rick Hesse, with his background in TV advertising sales, has always thought about it.',
      'Whether you are in Clear Lake, Charles City, Fort Dodge, Albert Lea, Austin, or Rochester, the work starts the same way: a conversation about how your business works and what your customers need before anything is recommended.',
    ],
    servicesHeading: 'What NTA helps regional businesses with',
    services: SERVICES,
    workHeading: 'Examples from the region',
    work: [...LOCAL_WORK, CATTLEMANS, CLUB_FITNESS, PAPA_EVERETTS],
    areaHeading: 'Where NTA works',
    areaText: `Locally, NTA works with businesses in ${formatAreaList(NTA_LOCAL_SERVICE_AREA)}. Regionally, NTA serves the rest of North Iowa and Southern Minnesota, including ${formatAreaList(NTA_REGIONAL_SERVICE_AREA)}.`,
    areaLink: { href: '/mason-city-iowa', label: 'More about NTA in Mason City' },
    townLinks: [
      { href: '/clear-lake-iowa', label: 'Clear Lake, Iowa' },
      { href: '/fort-dodge-iowa', label: 'Fort Dodge and Webster City, Iowa' },
      { href: '/rochester-minnesota', label: 'Rochester, Minnesota' },
    ],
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
  '/clear-lake-iowa': {
    title: 'Websites, Marketing & Practical AI in Clear Lake, IA | NTA',
    description: 'Websites, Google Maps visibility, social media, video and practical AI for Clear Lake businesses, from New Tech Advertising in nearby Mason City.',
    kicker: 'Clear Lake, Iowa',
    heading: 'Websites, local marketing and practical AI for Clear Lake businesses',
    intro: [
      "New Tech Advertising is based in Mason City, about ten miles from Clear Lake. Rick Hesse has worked with Clear Lake businesses for years — from helping build The Lady Bug Bistro brand in Clear Lake years ago and ten years with Papa Everett's Pizza (until it was sold in May 2026), to working today with Monson Plumbing, Heating & Excavating, which serves Clear Lake and Mason City.",
      'Clear Lake businesses serve year-round neighbors and summer visitors, and both look you up on their phones, on Google Maps and increasingly in AI search. NTA helps you show up with the right details, explain what you offer, and make it easy to call, order, book, or ask a question.',
    ],
    servicesHeading: 'What NTA helps Clear Lake businesses with',
    services: SERVICES,
    workHeading: 'Work in Clear Lake and Mason City',
    work: [PAPA_EVERETTS, MONSON_CLEAR_LAKE, ...LOCAL_WORK.filter((item) => item.href !== MONSON_CLEAR_LAKE.href)],
    areaHeading: 'Clear Lake and the towns around it',
    areaText: `Clear Lake is part of NTA's home area. Locally, NTA works with businesses in ${formatAreaList(NTA_LOCAL_SERVICE_AREA)}.`,
    areaLink: { href: '/mason-city-iowa', label: 'More about NTA in Mason City' },
    faqs: [
      {
        question: 'My business is busier in summer. Does that change what I should do online?',
        answer: 'Usually it means your Google Business Profile hours, photos and menu or service details need to be right before the season starts, because visitors decide from their phones. NTA can check those details with you in the free conversation.',
      },
      {
        question: 'Can we meet in person?',
        answer: 'Yes. NTA is in Mason City, a short drive from Clear Lake. Start with a call or text to 641-420-8816 or a message through the contact page, and Rick will set a time.',
      },
      {
        question: 'What does it cost to get started?',
        answer: 'The first 30-minute conversation and the Business Gap Audit are free. If paid work would help, the scope, responsibilities, and price are agreed before it begins.',
      },
    ],
  },
  '/fort-dodge-iowa': {
    title: 'Websites, Marketing & Practical AI in Fort Dodge, IA | NTA',
    description: 'Websites, Google visibility, social media, video and practical AI for small businesses in Fort Dodge and Webster City, from New Tech Advertising.',
    kicker: 'Fort Dodge and Webster City, Iowa',
    heading: 'Websites, local marketing and practical AI for Fort Dodge and Webster City businesses',
    intro: [
      'New Tech Advertising is based in Mason City and works with businesses in Fort Dodge, including Club Fitness, whose website NTA rebuilt. NTA has also worked with businesses in Webster City.',
      'Most of the work happens by phone, text, video, and shared documents, so the distance is rarely a barrier. It starts with a conversation about how your business works and what your customers need before anything is recommended.',
    ],
    servicesHeading: 'What NTA helps Fort Dodge and Webster City businesses with',
    services: SERVICES,
    workHeading: 'Work in Fort Dodge and across Iowa',
    work: [CLUB_FITNESS, CATTLEMANS, ...LOCAL_WORK],
    areaHeading: 'Where NTA works',
    areaText: `NTA works with businesses in Fort Dodge and Webster City. Regionally, NTA serves North Iowa and Southern Minnesota, including ${formatAreaList(NTA_REGIONAL_SERVICE_AREA.filter(({ name }) => name !== 'Fort Dodge' && name !== 'Webster City'))}.`,
    areaLink: { href: '/north-iowa-southern-minnesota', label: 'See the full North Iowa and Southern Minnesota service area' },
    faqs: [
      {
        question: 'Do you work with businesses this far from Mason City?',
        answer: 'Yes. NTA already works with businesses in Fort Dodge. Meetings, reviews, and updates happen by phone, text, or video, and in person when the work calls for it.',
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
  '/rochester-minnesota': {
    title: 'Websites, Marketing & Practical AI in Rochester, MN | NTA',
    description: 'Websites, Google Maps visibility, social media, video and streaming TV planning for Rochester businesses, from NTA in the same TV market.',
    kicker: 'Rochester, Minnesota',
    heading: 'Websites, local marketing and practical AI for Rochester businesses',
    intro: [
      "Rochester, Austin, Albert Lea and Mason City share one TV market: the Rochester–Mason City–Austin DMA, twelve counties across Southern Minnesota and North Iowa. Rick Hesse's background is in TV advertising sales, so he has always worked this area as one market — and NTA tests every system on itself first before recommending it to a client.",
      'Founding Rochester Client Offer: For the first 2–3 Rochester businesses that start monthly support with NTA while Rick is personally doing the work, the one-time setup fee is waived in exchange for honest feedback and a 30-day case study. We earn the proof together.',
    ],
    servicesHeading: 'What NTA helps Rochester businesses with',
    services: [
      ...SERVICES,
      {
        name: 'Streaming TV planning across the market',
        href: '/streaming-tv-advertising',
        text: 'Streaming TV can usually be aimed at a whole TV market or at smaller areas such as ZIP codes. NTA helps decide whether it fits, and what has to be ready, before money is spent.',
      },
    ],
    workHeading: 'Work from the same TV market',
    work: [NTA_SELF_CASE, ...LOCAL_WORK, CATTLEMANS, CLUB_FITNESS],
    areaHeading: 'One market: Rochester, Austin, Albert Lea and Mason City',
    areaText: `The Rochester–Mason City–Austin TV market covers ${DMA_COUNTIES_TEXT}. NTA serves businesses across all of it.`,
    areaLink: { href: '/north-iowa-southern-minnesota', label: 'See the full North Iowa and Southern Minnesota service area' },
    faqs: [
      {
        question: 'Does NTA already have Rochester clients?',
        answer: "Not yet. NTA's current clients are in Mason City, Clear Lake, Belmond and Fort Dodge, and Rochester is where NTA is expanding. That is why the first 2–3 Rochester businesses that start monthly support qualify for our Founding Rochester Client Offer: the one-time setup fee is waived in exchange for honest feedback and a 30-day case study. Every example on this page is real work from the same TV market and beyond.",
      },
      {
        question: 'Can we meet in person?',
        answer: 'Yes. Rick can meet in Rochester when it helps. Much of the work also happens by phone, text, video, and shared documents.',
      },
      {
        question: 'What does it cost to get started?',
        answer: 'The first 30-minute conversation and the Business Gap Audit are free. If paid work would help, the scope, responsibilities, and price are agreed before it begins.',
      },
    ],
  },
};

export function getLocalServicePage(pathname) {
  return LOCAL_SERVICE_PAGES[pathname] || null;
}
