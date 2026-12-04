// Public facts for NTA's free books. Keep identifiers and publication
// dates out until an official edition record supplies them.
export const BOOK_PAGES = [
  {
    path: '/better-business-book',
    title: 'The Better Business Building Book',
    description: 'A practical business guide from Rick Hesse about business foundations, customer trust, relationships, useful systems, and sustainable growth.',
    image: 'https://newtechadvertising.com/images/books/the-better-business-building-book.webp',
    companionPath: '/practical-ai-for-small-business',
    companionTitle: 'Practical AI for Small Business',
  },
  {
    path: '/practical-ai-for-small-business',
    title: 'Practical AI for Small Business',
    description: 'A plainspoken guide from Rick Hesse about using AI for real small-business work while preserving human judgment and customer trust.',
    image: 'https://media.base44.com/images/public/691f41a18de4a7f498c8f884/919f0b245_Practical_AI_for_Small_BusinessBookFrontCover.png',
    companionPath: '/better-business-book',
    companionTitle: 'The Better Business Building Book',
  },
  {
    path: '/i-build-with-ai',
    title: "AI Doesn't Build for Me; I Build With AI.",
    description: "Rick Hesse shares what decades of business experience and real work with AI taught him about thinking, communicating, solving problems, and building with technology.",
    image: 'https://media.base44.com/images/public/691f41a18de4a7f498c8f884/1b6c3960afa09783481645947da63c30_AI_Doesnt_Build_for_Me_Cover_Approved.png',
    companionPath: '/practical-ai-for-small-business',
    companionTitle: 'Practical AI for Small Business',
  },
  {
    path: '/ai-curious',
    title: 'AI Curious?',
    description: 'A welcoming first look at artificial intelligence for everyday people, no technical background required, no hype, just plain answers to the questions curious people actually ask.',
    image: 'https://media.base44.com/images/public/691f41a18de4a7f498c8f884/a9d6a747f_ai_curious_inspirational_landscape_cover.png',
    companionPath: '/practical-ai-for-small-business',
    companionTitle: 'Practical AI for Small Business',
  },
];

export function getBookByPath(pathname) {
  return BOOK_PAGES.find(book => book.path === String(pathname || '').replace(/\/+$/, '')) || null;
}

export function bookSchemaFor(book) {
  if (!book) return null;
  const url = 'https://newtechadvertising.com' + book.path;
  return {
    '@context': 'https://schema.org',
    '@type': 'Book',
    '@id': url + '#book',
    name: book.title,
    description: book.description,
    url,
    image: book.image,
    inLanguage: 'en',
    author: { '@type': 'Person', name: 'Rick Hesse', url: 'https://newtechadvertising.com/about' },
    publisher: { '@type': 'Organization', name: 'New Tech Advertising', url: 'https://newtechadvertising.com' },
  };
}