import { getKnowledgeQuestionBySlug } from "../data/knowledgeQuestions.js";
import { getVideoWatchByPath } from "../data/videoSeo.js";
import { APPLIANCE_OUTLET_CASE } from "../data/applianceOutletCase.js";
import { LOCAL_SERVICE_PAGES } from "../data/localServicePages.js";
import { CONTRACTOR_MARKETING_PAGE } from "../data/contractorMarketingPage.js";
import { getCollectionBySlug, getLessonBySlug } from "../data/masterCurriculum.js";
import { SEED_GROWTH_SHOW_EPISODES } from "../data/growthShowEpisodes.js";
import { pointOfViewArticles } from "../data/povArticles.js";
import { flagshipArticleToolsVsSystem, flagshipArticleDIYToDFY } from "../data/flagshipArticles.js";

const SITE_ORIGIN = "https://newtechadvertising.com";

export { SITE_ORIGIN };

const DEFAULT_SEO = {
  title: "Practical AI Education and Digital Growth Systems | New Tech Advertising",
  description: "Practical AI education and connected digital growth systems for small-business owners. Learn how NTA helps improve visibility, trust, customer relationships, follow-up, and everyday work.",
  noIndex: false,
};

const STATIC_SEO = {
  "/business-planning-guide": { title: "Free AI Business Planning Guide | 50 Years of Experience | NTA", description: "Explore business ideas and build a practical plan with a free AI guide shaped by Rick Hesse's nearly 50 years in business." },
  "/business-planning-guide/questions/is-my-business-idea-worth-pursuing": { title: "How Do I Know If My Business Idea Is Worth Pursuing? | NTA", description: "Learn how to test a business idea, identify customers, compare alternatives and find evidence of demand before making a major investment." },
  "/business-planning-guide/questions/start-a-business-while-working-full-time": { title: "Can I Start a Business While Working Full-Time? | NTA", description: "Learn how to prepare a small business while employed, protect household income, check restrictions and plan a safer transition." },
  "/business-planning-guide/questions/how-much-money-to-start-small-business": { title: "How Much Money Do I Need to Start a Small Business? | NTA", description: "Separate startup costs from operating expenses and working capital, then build a practical budget before launching." },
  "/business-planning-guide/questions/borrow-money-or-start-small": { title: "Should I Borrow Money to Start a Business or Start Small? | NTA", description: "Compare startup borrowing with a lean launch, consider cash flow and family finances, and understand the risks before taking on debt." },
  "/business-planning-guide/questions/start-business-without-running-one-before": { title: "How Do I Start a Business Without Experience Running One? | NTA", description: "Learn the difference between doing the work and running a business, from pricing and bookkeeping to customer service and cash flow." },
  "/": {
    ...DEFAULT_SEO,
    title: "Practical AI, Websites & Marketing in Mason City, IA | NTA",
    description: "New Tech Advertising helps small businesses in Mason City, North Iowa and Southern Minnesota with websites, local search, social media, video and practical AI.",
  },
  "/about": {
    title: "Practical AI for Small Business Owners | About Rick Hesse & NTA",
    description: "Meet Rick Hesse, founder of New Tech Advertising. Learn how decades of business, advertising, sales, and technology experience shaped NTA's practical AI method.",
  },
  "/services": {
    title: "AI and Digital Growth Services for Small Business | NTA",
    description: "Connect advertising, customer experience, and everyday operations. Practical growth help for small retailers, online sellers, restaurants, and service businesses.",
  },
  "/contact": {
    title: "Contact NTA | Practical AI for Small Business",
    description: "Contact New Tech Advertising in Mason City, Iowa for practical AI education, small-business growth guidance, and connected digital systems.",
  },
  "/pricing": {
    title: "Practical AI and Small Business Growth Options | NTA",
    description: "Explore practical AI education and small-business growth options from New Tech Advertising. Start with free learning and choose help when it becomes useful.",
    canonical: "https://newtechadvertising.com/pricing",
  },
  "/learning-center/videos": {
    title: "Video Gallery | NTA Growth Show, AI & Business Videos",
    description: "Watch NTA videos, read related Knowledge Library lessons, and see examples of business video work. Browse by topic or continue on YouTube.",
    noIndex: false,
  },
  "/learning-center": {
    title: "AI Learning Center for Small Business Owners | NTA",
    description: "Free AI lessons and small-business education on AI search, digital trust, local visibility, and connected growth systems.",
  },
  "/knowledge/ai-humanity/ai-is-a-mirror-not-a-god": {
    title: "AI Is a Mirror, Not a God | NTA Knowledge Library",
    description: "AI reflects human knowledge, wisdom and mistakes. Rick Hesse explains how to use it with discernment, responsibility and human judgment.",
    noIndex: false,
  },
  "/knowledge": {
    title: "NTA Knowledge Library | Source of the NTA Authority System",
    description: "The public knowledge source behind the NTA Authority System: practical AI, business growth, customer trust, Q&A, videos, and lessons from Rick Hesse.",
  },
  "/knowledge/all": {
    title: "Browse All Lessons | NTA Knowledge Library",
    description: "Search and browse every lesson in the NTA Knowledge Library by topic, collection, level, or title.",
    noIndex: false,
  },
  "/knowledge/questions": {
    title: "Small Business Questions About AI, Marketing, and Growth | NTA",
    description: "Plainspoken answers to small-business questions about AI, customers, websites, follow-up, marketing, trust, and growth—plus the lessons behind each.",
  },
  "/ai-visibility-basics": {
    title: "How to Get Found in AI Search | AI Visibility Basics",
    description: "Learn practical ways to make a small business easier for search engines and AI answer systems to understand, verify, and cite.",
  },
  "/ai-seo": {
    title: "Get Found on Google, Maps & AI Search in North Iowa | NTA",
    description: "A one-time setup for North Iowa and Southern Minnesota businesses: Google Business Profile, Maps, Bing, AI search and listings, with a 30-day report.",
  },
  "/get-found-workshop": {
    title: "Free Workshop: Get Found on Google, Maps & AI | NTA",
    description: "Free 1-hour online workshop for North Iowa small businesses, Jan 14, 2027 at noon CT: Google Business Profile checklist plus 30 minutes of Q&A.",
  },
  "/google-business-profile": {
    title: "Google Business Profile Setup in North Iowa | NTA",
    description: "Get your Google Business Profile claimed, corrected and complete so nearby customers find the right hours, phone, service area and reviews on Google and Maps.",
  },
  "/ai-social-media": {
    title: "What Should My Business Post on Social Media? | NTA",
    description: "Build useful small-business social content from customer questions, employee knowledge, approved offers, and the work already happening.",
  },
  "/ai-websites": {
    title: "Do I Need a Better Business Website? | New Tech Advertising",
    description: "Understand what your website should do for your shop, online store, restaurant, or service business. Connect customer needs, advertising, and everyday work.",
  },
  "/ai-advertising": {
    title: "Should My Small Business Use Digital Advertising? | NTA",
    description: "Understand where Google, social, display, and video advertising may fit in a small-business Digital Growth Roadmap before spending more money.",
  },
  "/video-advertising-management": {
    title: "Video Advertising Management for Small Business | NTA",
    description: "NTA manages video-first digital advertising for small businesses: planning, scripting, creating, publishing, scheduling, and measuring content.",
    noIndex: false,
  },
  "/ai-videos": {
    title: "Video Production & Business Storytelling | NTA",
    description: "See NTA video examples and explore short business profiles, brand messages, educational videos, and stories that help people understand your work.",
    canonical: "https://newtechadvertising.com/ai-video-marketing",
    noIndex: true,
  },
  "/operating-system": {
    title: "Digital Growth Office for Small Business | NTA Authority System",
    description: "Connect business knowledge, customers, visibility, projects, approvals, reporting, and practical AI inside one NTA Digital Growth Office.",
  },
  "/work-with-nta": {
    title: "Work With New Tech Advertising | Digital Growth Office",
    description: "See how NTA uses education, experience, and connected digital systems to help business owners understand the next useful step.",
  },
  "/point-of-view": {
    title: "NTA Point of View: Practical AI and Small Business Growth",
    description: "Clear, experience-based perspectives on practical AI, digital trust, small-business growth, and the systems behind useful results.",
  },
  "/canon": {
    title: "Small Business Growth, AI, and Digital Trust | NTA Point of View",
    description: "Explore the NTA canon: practical principles for small-business owners learning how growth, trust, knowledge, and AI fit together.",
  },
  "/canon/collection/nta-principles": {
    title: "NTA Principles for Small Business Growth and Practical AI",
    description: "A collection of practical NTA principles about business growth, digital trust, owner knowledge, and responsible AI use.",
  },
  "/canon/the-work-you-dont-see-why-setup-matters": {
    title: "Why Setup Matters: The Work Behind Useful AI Systems",
    description: "A practical explanation of why thoughtful discovery, setup, and system design matter when technology is supposed to feel simple to use.",
  },
  "/books": {
    title: "Practical AI and Business Books for Small Business Owners | NTA",
    description: "Free practical business books from Rick Hesse on AI, trust, growth, and building stronger systems around the work you already do.",
  },
  "/better-business-book": {
    title: "The Better Business Building Book | NTA",
    description: "A practical business book for owners who want clearer decisions, stronger relationships, and growth that is built on more than constant advertising.",
  },
  "/practical-ai-for-small-business": {
    title: "Practical AI for Small Business | New Tech Advertising",
    description: "NTA's practical AI hub for small-business owners: clear answers, human judgment, lessons, examples, AI search visibility, and our free AI guide.",
  },
  "/i-build-with-ai": {
    title: "AI Doesn't Build for Me; I Build With AI. | New Tech Advertising",
    description: "Rick Hesse shares what decades of business experience and real work with AI taught him about thinking, communicating, solving problems, and building with technology.",
    noIndex: false,
  },
  "/ai-curious": {
    title: "AI Curious? A First Look at AI for Everyday People | NTA",
    description: "AI Curious? is a welcoming first look at artificial intelligence for everyday people. Read online or download the free guide from New Tech Advertising.",
    noIndex: false,
  },
  "/journal": {
    title: "NTA Journal: Practical AI and Small Business Growth Lessons",
    description: "Weekly practical lessons and observations about AI, business growth, digital trust, customer relationships, and connected systems.",
  },
  "/podcasts": {
    title: "Listen to NTA Podcasts | The NTA Growth Show",
    description: "Listen to complete business and AI conversations from Rick Hesse and the Free AI Guy. Explore podcast audio, related videos, lessons, books, and the RSS feed.",
    noIndex: false,
  },
  "/growth-show": {
    title: "The NTA Growth Show: Practical AI and Small Business Growth",
    description: "Listen, watch and learn with Rick Hesse about practical AI, digital growth, customer trust, and the real work of building a stronger small business.",
  },
  "/your-audit": {
    title: "Your Business Gap Audit | New Tech Advertising",
    description: "Questions about the Business Gap Audit Rick Hesse sent you? Ask Rick directly, pick a time to talk, or read the lessons behind it.",
    canonical: "https://newtechadvertising.com/your-audit",
    noIndex: true,
  },
  "/growth-guide": {
    title: "Your Digital Growth Guide™ | Conversational Entry to NTA",
    description: "Ask Your Digital Growth Guide about your business, website, customers, or practical AI. Start with your question or contact Rick directly.",
  },
  "/growth-conversation": {
    title: "Small Business Growth Conversation | New Tech Advertising",
    description: "Start a practical conversation about your business, current challenges, and the next useful step with New Tech Advertising.",
  },
  "/free-audit": {
    title: "Free Small Business Marketing and AI Gap Audit | NTA",
    description: "Start a free small-business gap audit to identify what is working, what is missing, and what deserves attention next.",
  },
  "/hidden-cost-of-outdated-marketing": {
    title: "The Hidden Cost of Outdated Marketing | New Tech Advertising",
    description: "See how outdated info, disconnected customer paths, weak follow-up, and mismatched marketing quietly cost small businesses real opportunities.",
  },
  "/rebuild-intake": {
    title: "Website Rebuild Request | New Tech Advertising",
    description: "Tell NTA about your current website and what you want to improve. Start a practical website rebuild conversation without committing to a package.",
  },
  "/book-call": {
    title: "Book a Small Business Growth Conversation | NTA",
    description: "Book a free Growth Conversation with Rick Hesse. Start with your business goals and agree on practical work, setup, ongoing support, and pricing together.",
  },
  "/why-nta": {
    title: "Why NTA Teaches Practical AI for Small Business Owners",
    description: "Understand Rick Hesse's human-centered approach to practical AI, digital trust, and connected systems for small-business growth.",
  },
  "/our-story": {
    title: "Our Story: Practical AI Education for Small Business | NTA",
    description: "Learn how New Tech Advertising grew from decades of business and advertising experience into a practical AI education platform for owners.",
  },
  "/our-work": {
    title: "Small Business Growth Work and Connected Systems | NTA",
    description: "See the kind of website, visibility, content, customer, and practical AI work New Tech Advertising helps small businesses connect.",
  },
  "/community-partner": {
    title: "Community Partner Opportunity | Free AI Education | NTA",
    description: "Help business owners learn practical AI for free. NTA partners build relationships; representatives and organizations can earn together under a written agreement.",
  },
  "/community-growth-conversation": {
    title: "Community Growth Conversation | AI Education Partner | NTA",
    description: "A free practical-AI education partnership for trusted people, Chambers, and organizations helping local owners learn and build relationships together.",
  },
  "/account-manager": {
    title: "Account Manager Role (Future Opening) | NTA",
    description: "Learn how NTA's developing Account Manager role will support active accounts later — distinct from the active Digital Growth Advisor opportunity.",
  },
  "/digital-growth-advisor": {
    title: "AI Business Opportunity for Advisors | New Tech Advertising",
    description: "Commission-based AI business opportunity: help local businesses use practical AI with researched prospects, audits, and hands-on support from NTA.",
  },
  "/regional-account-manager": {
    title: "Account Manager Role (Future Opening) | NTA",
    description: "Learn how NTA's developing Account Manager role will support active accounts later — distinct from the active Digital Growth Advisor opportunity.",
    canonical: "https://newtechadvertising.com/account-manager",
    noIndex: true,
  },
  "/local-lead-systems": {
    title: "Local Lead Generation Systems for Small Business | NTA",
    description: "Build a clearer path from local visibility to trust, inquiry, follow-up, and lasting customer relationships.",
  },
  "/seo-pages-for-local-businesses": {
    title: "Local SEO Pages for Small Businesses | NTA",
    description: "Learn when local SEO pages help a small business and how useful, specific content is different from thin doorway pages.",
    canonical: "https://newtechadvertising.com/ai-seo",
    noIndex: true,
  },
  "/services/website-rebuilds": {
    title: "AI Website Rebuilds for Small Business | NTA",
    description: "Rebuild a small-business website around clear messaging, search visibility, trust, accessibility, and useful customer action.",
    canonical: "https://newtechadvertising.com/ai-websites",
    noIndex: true,
  },
  "/website-rebuilds": {
    title: "AI Website Rebuilds for Small Business | NTA",
    description: "Rebuild a small-business website around clear messaging, search visibility, trust, accessibility, and useful customer action.",
    canonical: "https://newtechadvertising.com/services/website-rebuilds",
    noIndex: true,
  },
  "/social-media/mason-city-ia": {
    title: "Social Media Marketing in Mason City, IA | NTA",
    description: "Social media management for small businesses in Mason City, IA. This page has moved to NTA's Mason City page.",
    canonical: "https://newtechadvertising.com/mason-city-iowa",
    noIndex: true,
  },
  "/social-media/rochester-mn": {
    title: "Social Media Marketing in Rochester, MN | NTA",
    description: "Social media management for small businesses in Rochester, MN. This page has moved to NTA's North Iowa and Southern Minnesota page.",
    canonical: "https://newtechadvertising.com/rochester-minnesota",
    noIndex: true,
  },
  "/social-media/austin-mn": {
    title: "Social Media Marketing in Austin, MN | NTA",
    description: "Social media management for small businesses in Austin, MN. This page has moved to NTA's North Iowa and Southern Minnesota page.",
    canonical: "https://newtechadvertising.com/north-iowa-southern-minnesota",
    noIndex: true,
  },
  "/social-media/albert-lea-mn": {
    title: "Social Media Marketing in Albert Lea, MN | NTA",
    description: "Social media management for small businesses in Albert Lea, MN. This page has moved to NTA's North Iowa and Southern Minnesota page.",
    canonical: "https://newtechadvertising.com/north-iowa-southern-minnesota",
    noIndex: true,
  },
  "/website-rebuilds/mason-city-ia": {
    title: "Website Rebuilds in Mason City, IA | NTA",
    description: "Modern, mobile-first website rebuilds for Mason City businesses, built around local SEO, clearer messaging, and customer action.",
    canonical: "https://newtechadvertising.com/mason-city-iowa",
    noIndex: true,
  },
  "/website-rebuilds/rochester-mn": {
    title: "Website Rebuilds in Rochester, MN | NTA",
    description: "Modern website rebuilds for Rochester businesses, built around local SEO, clearer messaging, and Southeast Minnesota customer action.",
    canonical: "https://newtechadvertising.com/rochester-minnesota",
    noIndex: true,
  },
  "/website-rebuilds/austin-mn": {
    title: "Website Rebuilds in Austin, MN | NTA",
    description: "Modern website rebuilds for Austin businesses, built around local SEO, clearer messaging, and Southern Minnesota customer action.",
    canonical: "https://newtechadvertising.com/north-iowa-southern-minnesota",
    noIndex: true,
  },
  "/website-rebuilds/albert-lea-mn": {
    title: "Website Rebuilds in Albert Lea, MN | NTA",
    description: "Modern website rebuilds for Albert Lea businesses, built around local SEO, clearer messaging, and Southern Minnesota customer action.",
    canonical: "https://newtechadvertising.com/north-iowa-southern-minnesota",
    noIndex: true,
  },
  "/services/social-media-management": {
    title: "Social Media Marketing in Iowa & Southern Minnesota | NTA",
    description: "Practical social media management for small businesses across Iowa, North Iowa, and Southern Minnesota—useful content, local visibility, and follow-up.",
    canonical: "https://newtechadvertising.com/ai-social-media",
    noIndex: true,
  },
  "/social-media-content-system": {
    title: "Social Media Content System for Small Business | NTA",
    description: "Create a repeatable social media content system that keeps your business useful, recognizable, and connected to customer questions.",
    canonical: "https://newtechadvertising.com/ai-social-media",
    noIndex: true,
  },
  "/ai-video-marketing": {
    title: "Video Production & Business Storytelling | NTA",
    description: "See NTA video examples and explore short business profiles, brand messages, educational videos, and stories that help people understand your work.",
  },
  "/back-office-solutions": {
    title: "Back-Office Systems and Practical AI for Small Business | NTA",
    description: "Connect the information, follow-up, tasks, and processes behind a small business so the owner does not have to carry everything in memory.",
  },
  "/accessible-websites": {
    title: "Website Accessibility (ADA) Reviews for Small Business | NTA",
    description: "Find and fix website accessibility barriers with hands-on testing, repairs, and retesting. WCAG 2.2 AA as a practical benchmark, no overlays.",
    canonical: "https://newtechadvertising.com/ada-website-compliance",
    noIndex: true,
  },
  "/web-accessibility-trust": {
    title: "Website Accessibility and Digital Trust for Small Business",
    description: "Understand why accessibility, clarity, and usability are part of the trust a small-business website creates.",
  },
  "/digital-risks": {
    title: "Digital Risks Small Business Owners Should Understand | NTA",
    description: "Learn how outdated information, disconnected tools, weak access controls, and unclear online signals can create business risk.",
  },
  "/reputation-is-now-a-growth-engine": {
    title: "Why Online Reputation Drives Small Business Growth",
    description: "Learn how reviews, customer experience, consistency, and visible evidence shape whether people trust a small business.",
  },
  "/growth-systems-vs-campaigns": {
    title: "Growth Systems vs. Marketing Campaigns for Small Business",
    description: "Understand why short campaigns create activity while connected growth systems help a small business build momentum over time.",
  },
  "/small-business-marketing-north-iowa": {
    title: "Small Business Marketing in Iowa & Southern Minnesota | NTA",
    description: "Practical marketing, AI education, local visibility, and follow-up systems for small businesses across Iowa, North Iowa, and Southern Minnesota.",
    canonical: "https://newtechadvertising.com/north-iowa-southern-minnesota",
    noIndex: true,
  },
  "/contractor-marketing-north-iowa": {
    title: "Contractor Marketing in Iowa & Southern Minnesota | NTA",
    description: "Practical contractor marketing for Iowa, North Iowa, and Southern Minnesota: local SEO, useful content, social media, and follow-up systems.",
    canonical: "https://newtechadvertising.com/hvac-marketing-north-iowa",
    noIndex: true,
  },
  "/hvac-marketing-north-iowa": {
    title: CONTRACTOR_MARKETING_PAGE.title,
    description: CONTRACTOR_MARKETING_PAGE.description,
  },
  "/mason-city-iowa": {
    title: LOCAL_SERVICE_PAGES["/mason-city-iowa"].title,
    description: LOCAL_SERVICE_PAGES["/mason-city-iowa"].description,
  },
  "/north-iowa-southern-minnesota": {
    title: LOCAL_SERVICE_PAGES["/north-iowa-southern-minnesota"].title,
    description: LOCAL_SERVICE_PAGES["/north-iowa-southern-minnesota"].description,
  },
  "/clear-lake-iowa": {
    title: LOCAL_SERVICE_PAGES["/clear-lake-iowa"].title,
    description: LOCAL_SERVICE_PAGES["/clear-lake-iowa"].description,
  },
  "/fort-dodge-iowa": {
    title: LOCAL_SERVICE_PAGES["/fort-dodge-iowa"].title,
    description: LOCAL_SERVICE_PAGES["/fort-dodge-iowa"].description,
  },
  "/rochester-minnesota": {
    title: LOCAL_SERVICE_PAGES["/rochester-minnesota"].title,
    description: LOCAL_SERVICE_PAGES["/rochester-minnesota"].description,
  },
  "/small-businesses-nationwide": {
    title: "Practical AI and Digital Growth for Small Businesses Nationwide",
    description: "NTA helps small-business owners across the United States understand practical AI and build clearer, connected growth systems.",
    canonical: "https://newtechadvertising.com/small-businesses-nationwide",
  },
  "/case-studies": {
    title: "Small Business Growth Case Studies | New Tech Advertising",
    description: "Explore examples of websites, marketing, visibility, and connected growth work for local and small businesses.",
  },
  "/case-studies/appliance-outlet": {
    title: "Appliance Outlet Supercenter | Published Client Work | NTA",
    description: APPLIANCE_OUTLET_CASE.description,
  },
  "/case-studies/monson-plumbing": {
    title: "Monson Plumbing | Building a Connected Digital Presence | NTA",
    description: "How Monson Plumbing’s new website began bringing in business even while its Google Business Profile setup remained unresolved.",
  },
  "/case-studies/johnson-heating": {
    title: "Johnson Heating & AC | Long-Term Client Case Study | NTA",
    description: "An honest look at NTA’s long-term work with Johnson Heating & AC: website builds, accurate business info, search cleanup, and better reporting.",
  },
  "/case-studies/club-fitness": {
    title: "Club Fitness, Fort Dodge | Website Rebuild Case Study | NTA",
    description: "How New Tech Advertising rebuilt the website for Club Fitness in Fort Dodge, Iowa, and the honest lesson about keeping busy owners moving forward.",
  },
  "/case-studies/cattlemans-dining": {
    title: "Cattleman’s Dining, Belmond | Restaurant Case Study | NTA",
    description: "Over a year of ongoing work with Cattleman’s Dining in Belmond, Iowa: website, menu, events, reservations, and a practical Restaurant Growth Roadmap.",
  },
  "/case-studies/how-nta-became-a-digital-growth-office": {
    title: "How NTA Became a Digital Growth Office | Case Study",
    description: "How Rick Hesse organized more than 45 years of business, advertising, sales, and client-service experience into NTA's connected Digital Growth Office.",
  },
  "/privacy-policy": {
    title: "Privacy Policy | New Tech Advertising",
    description: "Read the privacy policy for New Tech Advertising. Learn how we protect your data and information.",
  },
  "/schooltv-deal-room": {
    title: "School Media Platform Demo | New Tech Advertising",
    description: "Evaluate launching your school's streaming TV network with student story submissions, moderation controls, and community streaming.",
    noIndex: true,
  },
  "/terms-of-service": {
    title: "Terms of Service | New Tech Advertising",
    description: "Terms and conditions for using New Tech Advertising services, website content, tools, and educational resources.",
  },
  "/signup": {
    title: "Create an Account | New Tech Advertising",
    description: "Create an account for New Tech Advertising.",
    noIndex: true,
  },
  "/growth-system": {
    title: "How NTA Connects Your Business Growth System | NTA",
    description: "Connect people, knowledge, customers, marketing, and practical tech through an NTA Digital Growth Office and Digital Growth Roadmap.",
  },
  "/local-business-marketing": {
    title: "Local Business Marketing | AI Marketing for Small Business",
    description: "AI-powered marketing for local businesses. Google Business Profile, social media, local SEO, and AI search optimization from New Tech Advertising.",
    canonical: "https://newtechadvertising.com/ai-marketing-platform",
    noIndex: true,
  },
  "/industries": {
    title: "Industry Marketing Systems for Small Business | NTA",
    description: "Explore practical marketing and digital growth systems built around the realities of local service businesses, restaurants, contractors, and other small businesses.",
  },
  "/ai-marketing-platform": {
    title: "How Can AI Help My Small Business? | New Tech Advertising",
    description: "Practical AI for small business: capture knowledge, organize information, prepare follow-up, and support better decisions inside a Digital Growth Office.",
  },
  "/ai-social-media-small-business": {
    title: "What Should My Business Post on Social Media? | NTA",
    description: "A practical approach to business social media built from customer questions, team knowledge, and a connected Digital Growth Roadmap.",
    canonical: "https://newtechadvertising.com/ai-social-media",
    noIndex: true,
  },
  "/restaurants": {
    title: "Restaurant Growth, Team Building & Digital Growth Roadmaps | NTA",
    description:
      "NTA helps restaurant owners build stronger teams, capture knowledge, improve communication, and set priorities with a Restaurant Growth Roadmap.",
  },
  "/restaurant-social-media": {
    title: "Restaurant Growth, Team Building & Digital Growth Roadmaps | NTA",
    description: "Build restaurant growth around team knowledge, customer learning, useful communication, and a practical Digital Growth Roadmap.",
    canonical: "https://newtechadvertising.com/restaurants",
    noIndex: true,
  },
  "/streaming-tv-advertising": {
    title: "Should My Business Use Streaming TV Advertising? | NTA",
    description: "Understand where streaming TV and connected TV advertising may fit in a small-business Digital Growth Roadmap.",
  },
  "/tv-commercial-script-generator": {
    title: "Free TV Commercial Script Generator | NTA",
    description: "Create a concise streaming TV commercial script for your local business in seconds.",
    noIndex: true,
  },
  "/hvac-industry": {
    title: "Growth Ideas for HVAC Businesses | New Tech Advertising",
    description: "A practical HVAC growth roadmap connecting technician knowledge, customer questions, seasonal visibility, follow-up, and business systems.",
    canonical: "https://newtechadvertising.com/hvac-marketing-north-iowa",
    noIndex: true,
  },
  "/ada-website-compliance": {
    title: "Website Accessibility (ADA) Reviews for Small Business | NTA",
    description: "Find and fix website accessibility barriers with hands-on testing, repairs, and retesting. WCAG 2.2 AA as a practical benchmark, no overlays.",
  },
  "/accessibility": {
    title: "Accessibility at New Tech Advertising | NTA",
    description: "Report a website accessibility barrier or request another way to access an NTA video, book, or service.",
  },
  "/get-started": {
    title: "Start a Free Growth Conversation | New Tech Advertising",
    description: "Begin a free conversation with NTA about your business, needs, and useful next steps.",
    canonical: "https://newtechadvertising.com/start",
    noIndex: true,
  },
  "/start": {
    title: "Get Started With New Tech Advertising",
    description: "Choose a practical starting point for learning about AI and small-business growth.",
    noIndex: true,
  },
  "/find-your-plan": {
    title: "Find Your Small Business Growth Starting Point | NTA",
    description: "Choose the next useful NTA starting point for your business.",
    canonical: "https://newtechadvertising.com/pricing",
    noIndex: true,
  },
};

const LEGACY_CANONICALS = {
  // Merged into the AI cost guide (Dec 7, 2026).
  "/knowledge/questions/do-i-need-the-newest-ai-model-for-my-business": "/knowledge/questions/how-do-i-compare-ai-cost-with-business-value",
  "/knowledge/questions/when-is-a-cheaper-ai-model-good-enough": "/knowledge/questions/how-do-i-compare-ai-cost-with-business-value",
  "/knowledge/questions/when-should-i-pay-for-a-stronger-ai-model": "/knowledge/questions/how-do-i-compare-ai-cost-with-business-value",
  "/knowledge/questions/am-i-paying-for-too-many-ai-tools": "/knowledge/questions/how-do-i-compare-ai-cost-with-business-value",
  "/knowledge/questions/how-do-i-test-an-ai-model-on-real-work": "/knowledge/questions/how-do-i-compare-ai-cost-with-business-value",
  // Match the retired URL redirects and omit query strings from canonicals.
  "/services/ai-managed-marketing": "/ai-marketing-platform",
  "/services/ai-marketing-systems": "/ai-marketing-platform",
  "/socialmediacontentsystem": "/ai-social-media",
  "/social-media": "/ai-social-media",
  "/communitypartnerprogram": "/community-partner",
  "/getstarted": "/start",
  "/thehiddencostofoutdatedmarketing": "/hidden-cost-of-outdated-marketing",
  "/socialmediarochestermn": "/ai-social-media",
  "/book-a-call": "/book-call",
  "/home": "/",
  "/homepage": "/",
  "/index.html": "/",
  "/about": "/about",
  "/services": "/services",
  "/contact": "/contact",
  "/pricing": "/pricing",
  "/privacypolicy": "/privacy-policy",
  "/termsofservice": "/terms-of-service",
  "/free-audit": "/free-audit",
  "/aivideos": "/ai-videos",
  "/aisocialmedia": "/ai-social-media",
  "/aiwebsites": "/ai-websites",
  "/aiadvertising": "/ai-advertising",
  "/aiseo": "/ai-seo",
  "/restaurantmarketing": "/restaurants",
  "/hvacmarketing": "/hvac-marketing-north-iowa",
  "/contractormarketingnorthiowa": "/contractor-marketing-north-iowa",
  "/smallbusinessmarketingnorthiowa": "/small-business-marketing-north-iowa",
  "/bookcall": "/book-call",
  "/localleadsystems": "/local-lead-systems",
  "/localvisibility": "/local-visibility",
  "/marketingplangenerator": "/marketing-plan-generator",
  "/knowledgelibrary": "/knowledge",
  "/iwasearlyagain": "/i-was-early-again",
  "/aipolicy": "/ai-policy",
  "/socialmediamanagement": "/services/social-media-management",
  "/knowledgeprompts": "/knowledge/prompts",
  "/aihumanitycollection": "/knowledge/ai-humanity",
  "/ntajournal": "/journal",
  "/journallanding": "/journal",
  "/growthshow": "/growth-show",
  "/helpandsupport": "/help-and-support",
  "/learningcenter": "/learning-center",
  "/ourstory": "/our-story",
  "/ourwork": "/our-work",
  "/practicalai": "/practical-ai-for-small-business",
  "/practical-ai": "/practical-ai-for-small-business",
  "/practical-ai-for-small-businesses": "/practical-ai-for-small-business",
  "/whynta": "/why-nta",
  "/casestudies": "/case-studies",
  // PascalCase page keys retained from the original public app.
  "/growthshowepisode": "/growth-show",
  "/aivisibilitybasics": "/ai-visibility-basics",
  "/aifoundationscollection": "/knowledge/ai-foundations",
  "/businessfoundationscollection": "/knowledge/business-foundations",
  "/truthaboutbusinessgrowthcollection": "/knowledge/truth-about-business-growth",
  "/showmebeforeyousellme": "/knowledge/truth-about-business-growth/show-me-before-you-sell-me",
  "/businessownersaretiredofbeingsold": "/knowledge/truth-about-business-growth/business-owners-are-tired-of-being-sold",
  "/howcustomersdecidewhotrustcollection": "/knowledge/how-customers-decide-who-to-trust",
  "/howbusinessesturntrustintolastingrelationshipscollection": "/knowledge/how-businesses-turn-trust-into-lasting-relationships",
  "/turningwhatabusinessknowsintoanassetcollection": "/knowledge/turning-what-a-business-knows-into-an-asset",
  "/whatisdigitaltrustcollection": "/knowledge/what-is-digital-trust",
  "/growthguide": "/growth-guide",
  "/growthconversation": "/growth-conversation",
  // The former Business Journey redirects to the current client process.
  "/business-journey": "/work-with-nta",
  "/businessjourney": "/work-with-nta",
  "/workwithnta": "/work-with-nta",
  "/pointofview": "/point-of-view",
  "/localbusinessmarketing": "/local-business-marketing",
  "/socialmediacontentsystem": "/social-media-content-system",
  "/aivideomarketing": "/ai-video-marketing",
  "/backofficesolutions": "/back-office-solutions",
  "/smallbusinessesnationwide": "/small-businesses-nationwide",
  "/regional-account-manager": "/account-manager",
};

const COLLECTION_SEARCH = {
  "business-foundations": {
    title: "Business Foundations for Small Business Owners",
    description: "Learn the foundations of small-business growth, trust, marketing, and practical decision-making.",
  },
  "truth-about-business-growth": {
    title: "The Truth About Small Business Growth",
    description: "Understand why small-business growth is a system, not a series of disconnected marketing activities.",
  },
  "how-customers-decide-who-to-trust": {
    title: "How Customers Decide Whether to Trust a Small Business",
    description: "Learn what customers look for before they choose to contact or hire a small business.",
  },
  "how-businesses-turn-trust-into-lasting-relationships": {
    title: "How Small Businesses Build Lasting Customer Relationships",
    description: "Learn how useful communication, memory, feedback, and trust turn transactions into lasting relationships.",
  },
  "turning-what-a-business-knows-into-an-asset": {
    title: "How to Turn Small Business Knowledge Into an Asset",
    description: "Learn how to document experience, answer customer questions, and make business knowledge useful beyond the owner's memory.",
  },
  "ai-foundations": {
    title: "Practical AI Foundations for Small Business",
    description: "A plainspoken introduction to using AI for real small-business work while keeping context, responsibility, and human judgment in control.",
  },
  "building-a-small-business-with-ai": {
    title: "Building a Small Business With AI",
    description: "Three connected lessons about using AI to give a small business more capability without losing its speed, humanity, or practical way of working.",
  },
  "ai-humanity": {
    title: "AI, Humanity & Responsibility",
    description: "Explore how artificial intelligence reflects human knowledge, wisdom, brokenness, power, faith, and responsibility.",
  },
  "what-is-digital-trust": {
    title: "What Is Digital Trust for a Small Business?",
    description: "Understand how websites, reviews, content, relationships, and consistent information help customers trust a business before they call.",
  },
};

const LESSON_SEARCH_TITLES = {
  "business-owners-are-tired-of-being-sold": "Business Owners Are Tired of Being Sold",
  "why-nta-exists": "Why Practical AI Education Matters for Small Business Owners",
  "how-businesses-really-grow": "How Small Businesses Really Grow: From Activity to Momentum",
  "marketing-isnt-magic": "Why Small Business Marketing Is Not Magic",
  "every-system-produces-exactly-what-it-was-designed-to-produce": "Why Small Business Results Reflect the System Behind Them",
  "understanding-before-spending": "What to Understand Before Spending on Small Business Marketing",
  "ai-is-my-team-not-my-replacement": "How AI Can Support a Small Business Team Without Replacing People",
  "why-trust-comes-before-marketing": "Why Customer Trust Comes Before Small Business Marketing",
  "what-building-my-own-digital-growth-office-taught-me": "Why Your Website Needs a Front Office and Back Office",
  "businesses-dont-need-more-marketing-they-need-a-better-growth-system": "Why More Marketing Does Not Fix a Weak Small Business Growth System",
  "marketing-doesnt-create-great-businesses": "Why Marketing Alone Does Not Create Small Business Growth",
  "every-business-is-already-perfectly-designed": "How a Small Business System Shapes Its Results",
  "the-difference-between-activity-and-progress": "Small Business Activity vs. Progress: What Creates Growth?",
  "why-growth-is-a-system": "Why Small Business Growth Is a System",
  "what-business-owners-really-buy": "What Small Business Owners Really Buy",
  "why-understanding-comes-before-advertising": "Why Understanding Comes Before Small Business Advertising",
  "trust-begins-before-the-first-conversation": "How Customers Decide Whether to Trust a Small Business",
  "people-trust-what-they-can-understand": "Why Customers Trust What They Can Understand",
  "customers-trust-evidence-more-than-claims": "Why Customer Evidence Matters More Than Marketing Claims",
  "trust-is-built-through-kept-promises": "How Small Businesses Build Trust by Keeping Promises",
  "people-remember-how-a-business-made-them-feel": "Why Customer Experience Matters to Small Business Growth",
  "trust-means-putting-the-relationship-before-the-transaction": "Why Relationships Matter More Than the Transaction",
  "the-sale-is-the-beginning-not-the-end": "How to Turn Small Business Customers Into Long-Term Relationships",
  "staying-connected-without-always-selling": "How to Stay Connected With Customers Without Always Selling",
  "a-business-should-remember-its-customers": "Why Small Businesses Should Remember Their Customers",
  "every-customer-relationship-should-teach-the-business-something": "How Customer Relationships Improve a Small Business",
  "customer-feedback-should-change-the-business": "How Customer Feedback Should Change a Small Business",
  "customers-become-loyal-when-they-help-shape-the-business": "How Customer Participation Builds Small Business Loyalty",
  "the-strongest-growth-comes-from-relationships-that-create-more-relationships": "How Relationships Create Sustainable Small Business Growth",
  "your-business-knows-more-than-it-has-documented": "How to Turn Small Business Knowledge Into a Business Asset",
  "the-most-valuable-knowledge-usually-lives-in-the-owners-head": "Why the Owner's Knowledge Is a Small Business Asset",
  "customer-questions-reveal-what-the-business-should-teach": "How Customer Questions Reveal What a Business Should Teach",
  "stories-turn-experience-into-understanding": "How Stories Turn Small Business Experience Into Understanding",
  "documenting-a-process-makes-knowledge-repeatable": "How to Document a Small Business Process So It Can Be Repeated",
  "ai-becomes-more-valuable-when-it-learns-from-the-business": "Why AI Works Better When It Learns From the Business",
  "knowledge-becomes-an-asset-when-it-can-keep-working-without-you": "How to Make Small Business Knowledge Keep Working Without the Owner",
  "ai-isnt-magic-either": "Is AI Magic? A Practical Introduction for Small Business",
  "start-with-the-work-not-the-tool": "How to Start Using AI in a Small Business: Begin With the Work",
  "ai-needs-context-before-it-can-be-helpful": "Why AI Needs Business Context to Be Useful",
  "ai-can-assist-judgment-it-cannot-own-it": "Using AI for Business Decisions Without Giving Up Human Judgment",
  "a-prompt-is-the-beginning-of-a-conversation": "Why AI Gives Wrong Answers and How to Correct It",
  "automation-comes-after-understanding": "When to Automate a Small Business Process: Start With Understanding",
  "building-your-first-ai-teammate": "How to Build Your First AI Teammate for Small Business",
  "when-ai-tells-you-youre-different": "How AI Can Help a Small Business Find Its Difference",
  "the-team-i-spent-my-life-trying-to-build": "What AI Changes About Building a Small Business Team",
  "ai-makes-complicated-work-easier": "How to Turn AI Conversations Into a Working Business System",
  "i-see-artificial-intelligence-differently": "A Practical Way to Think About AI for Small Business",
  "ai-does-not-have-to-be-a-monster": "How to Use AI Without Fear or Hype in a Small Business",
  "you-can-do-what-i-do-but-you-dont-have-to": "How Small Businesses Benefit from AI Without Learning Every Technology",
  "use-the-model-that-gets-the-job-done": "How to Choose the Right AI Model for the Work",
  "ai-finally-taught-me-how-to-multitask": "AI Finally Taught Me How to Multitask",
  "how-do-you-put-ai-to-work-in-a-real-business": "How Do You Put AI to Work in a Real Business?",
  "what-is-digital-trust": "How Digital Trust Is Built Before the Customer Calls",
  "your-website-is-no-longer-just-a-website": "Why a Small Business Website Is More Than a Brochure",
  "why-traditional-marketing-is-no-longer-enough": "Why Traditional Marketing Is No Longer Enough for Small Business",
  "digital-assets-keep-working": "How Owned Digital Assets Support Small Business Growth",
  "ai-is-changing-how-customers-find-businesses": "How AI Is Changing How Customers Find Small Businesses",
  "relationships-are-your-greatest-competitive-advantage": "Why Relationships Are a Small Business Competitive Advantage",
  "the-connected-business-is-the-future": "What a Connected Small Business Looks Like",
  "the-right-decision-should-make-sense": "Why the Right Small Business Growth Decision Should Make Sense",
  "the-problems-we-learn-to-live-with": "The Problems Small Businesses Learn to Live With",
  "ai-gives-small-business-its-speed-back": "How AI Gives Small Business Its Speed Back",
  "you-dont-have-to-become-an-ai-expert": "Use AI Without Learning Every Technology",
  "ai-is-a-mirror-not-a-god": "AI Is a Mirror, Not a God",
};

const PRIVATE_PREFIXES = [
  "/admin", "/agency", "/client", "/portal", "/ops", "/sales", "/reseller",
  "/dashboard", "/crm", "/leads", "/content-command", "/content-center",
  "/billing", "/settings", "/workspace", "/executive-dashboard", "/nta/",
  "/automations", "/workflows", "/approvals", "/proposal", "/deal-room",
  "/login", "/private", "/internal", "/contentqueue", "/site-map", "/sitemap",
  "/adminai", "/businessintel", "/businessprofile", "/inteladmin", "/industryintel",
  "/localmarketintel", "/locationpage", "/opportunitysignal", "/performancesignal",
  "/programmatic", "/scheduledqueue", "/socialaccounts", "/weeklyplan", "/websitevideo",
  "/workflowmap", "/youtube", "/founderscorecard", "/aiworkforce", "/aioperations",
  "/agentarchitecture", "/chatwidget", "/operationshub", "/ntacommand", "/ntaoperator",
  "/ntasales", "/ntadashboard", "/ntadeal", "/ntaonboarding", "/ntachannel", "/ntareseller",
  "/ntaaiforce", "/ntaacquisition", "/ntasubmissions", "/ntacompany", "/ntaopportunit",
  "/ntaclient", "/ntaproject", "/ntacampaign", "/ntatask", "/ntaactivity", "/ntasystem",
  "/ntamigration", "/schoolstudentdashboard", "/schoolstudentprofile", "/schoolstudentupload",
];

// These published Journal pages own their detailed metadata in native page
// components. Other unknown paths must not become indexable merely because
// their first segment resembles a public content family.
const PUBLISHED_JOURNAL_PATHS = [
  "/journal/issue-23-google-had-my-business-in-the-wrong-city",
  "/journal/issue-22-google-was-looking-at-the-wrong-page",
  "/journal/issue-21-i-did-the-work-why-wasnt-anyone-finding-me",
  "/journal/issue-20-a-good-conversation-is-only-the-beginning",
  "/journal/issue-18-a-book-for-the-question-you-are-working-through",
  "/journal/issue-19-i-still-have-to-remind-myself-to-ask-first",
  "/journal/issue-17-the-person-behind-the-ai-matters",
  "/journal/issue-16-i-build-with-ai",
  "/journal/issue-15-can-ai-understand-your-business",
  "/journal/issue-14-i-asked-ai-to-seo-my-website-why-wasnt-that-enough",
  "/journal/issue-14-ai-seo-growth-show-video-follow-up",
  "/journal/issue-13-from-ideas-to-finished-work",
  "/journal/issue-12-representation-or-deception",
  "/journal/issue-11-show-me-before-you-sell-me",
  "/journal/issue-1-the-system-behind-the-work",
  "/journal/issue-2-what-i-learned-while-rebuilding-nta",
  "/journal/issue-3-what-i-learned-about-making-complicated-things-simple",
  "/journal/the-free-ai-guy-comes-to-life",
  "/journal/issue-5-build-with-the-budget-you-have",
  "/journal/issue-6-ai-finally-taught-me-how-to-multitask",
  "/journal/issue-7-are-you-building-a-business-or-just-a-website",
  "/journal/issue-8-your-business-already-knows-more-than-you-think",
  "/journal/issue-9-start-with-the-work-then-choose-the-ai",
  "/journal/issue-10-a-better-way-to-buy-advertising",
  "/journal/issue-4-the-free-ai-guy-comes-to-life",
  "/journal/what-changed-online",
  "/journal/accessible-websites",
  "/journal/web-accessibility-trust",
  "/journal/reputation-is-now-a-growth-engine",
  "/journal/building-digital-trust",
  "/journal/the-future-belongs-to-market-leaders",
  "/journal/campaigns-vs-authority",
  "/journal/i-was-early-again",
  "/journal/ai-brought-me-out-of-retirement",
  "/journal/seo-vs-ai-search",
  "/journal/role-of-ai-in-local-marketing",
  "/journal/digital-risks",
  "/journal/hidden-cost-of-outdated-marketing",
  "/journal/websites-as-salespeople",
  "/journal/video-storytelling-builds-confidence",
  "/journal/practical-ai-for-small-businesses",
  "/journal/ai-visibility-basics",
  "/journal/case-studies/johnson-heating",
  "/journal/case-study/monson-plumbing",
  "/journal/case-study/papa-everetts",
];

function normalizePath(pathname) {
  const value = String(pathname || "/").split(/[?#]/, 1)[0] || "/";
  if (value === "/") return "/";
  return "/" + value.replace(/^\/+/, "").replace(/\/+$/, "").toLowerCase();
}

function clip(value, maxLength) {
  const text = String(value || "").replace(/\s+/g, " ").trim();
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - 1).replace(/\s+\S*$/, "") + "…";
}

function canonicalUrl(pathname) {
  return SITE_ORIGIN + (pathname === "/" ? "" : pathname);
}

export function getCollectionSearchMetadata(collectionSlug, collection) {
  const key = String(collectionSlug || "").toLowerCase();
  const override = COLLECTION_SEARCH[key];
  const title = override ? override.title : (collection && collection.title) || "Small Business Learning";
  const description = override ? override.description : (collection && collection.description) || DEFAULT_SEO.description;
  const path = "/knowledge/" + key;
  return {
    title: clip(title + " | NTA Knowledge Library", 72),
    description: clip(description, 158),
    canonical: canonicalUrl(path),
    noIndex: false,
  };
}

export function getLessonSearchMetadata(collectionSlug, lesson) {
  const collectionKey = String(collectionSlug || "").toLowerCase();
  const lessonSlug = String(lesson && lesson.slug || "").toLowerCase();
  const title = lesson && lesson.searchTitle
    ? lesson.searchTitle
    : (LESSON_SEARCH_TITLES[lessonSlug] || (lesson && lesson.title) || "Small Business Lesson");
  const description = lesson && lesson.searchDescription
    ? lesson.searchDescription
    : (lesson && lesson.description) || DEFAULT_SEO.description;
  const path = "/knowledge/" + collectionKey + "/" + lessonSlug;
  return {
    title: title + " | NTA Knowledge Library",
    description: clip(description, 158),
    canonical: canonicalUrl(path),
    noIndex: false,
  };
}

export function getSeoMetadata(pathname, { publishedJournal = false } = {}) {
  const normalized = normalizePath(pathname);
  const legacyCanonical = LEGACY_CANONICALS[normalized];
  const canonicalPath = legacyCanonical || normalized;
  const episode = SEED_GROWTH_SHOW_EPISODES.find(item => item.status === "Published" && canonicalPath === "/growth-show/" + item.slug);
  if (episode) {
    return {
      title: episode.title + " | NTA",
      description: clip(episode.summary, 158),
      canonical: canonicalUrl(canonicalPath),
      noIndex: false,
      routeSpecific: true,
    };
  }
  const video = getVideoWatchByPath(canonicalPath);
  if (video) {
    return {
      title: clip(video.title + " | New Tech Advertising", 80),
      description: clip(video.description, 158),
      canonical: canonicalUrl(video.path),
      noIndex: false,
      routeSpecific: true,
    };
  }

  // The six Point of View articles are public reading, not missing pages.
  const povArticle = canonicalPath.startsWith("/point-of-view/")
    ? pointOfViewArticles.find(item => canonicalPath === "/point-of-view/" + item.slug)
    : null;
  if (povArticle) {
    return {
      title: povArticle.seoTitle || povArticle.title + " | The NTA Point of View",
      description: clip(povArticle.metaDescription || povArticle.description, 158),
      canonical: canonicalUrl(canonicalPath),
      noIndex: false,
      routeSpecific: true,
    };
  }

  // Full-length flagship essays share their opening with a Point of View
  // article. They stay readable but point search engines to the Point of View
  // version, so the same text is indexed at one address only.
  const condensedPov = pointOfViewArticles.find(item => item.fullVersionPath && canonicalPath === item.fullVersionPath);
  if (condensedPov) {
    return {
      title: ([flagshipArticleToolsVsSystem, flagshipArticleDIYToDFY].find(item => condensedPov.fullVersionPath === "/knowledge/articles/" + item.slug)?.title || condensedPov.title) + " | Full Essay | NTA",
      description: clip(condensedPov.metaDescription || condensedPov.description, 158),
      canonical: canonicalUrl("/point-of-view/" + condensedPov.slug),
      noIndex: false,
      routeSpecific: true,
    };
  }

  if (STATIC_SEO[canonicalPath]) {
    return {
      ...DEFAULT_SEO,
      ...STATIC_SEO[canonicalPath],
      canonical: STATIC_SEO[canonicalPath].canonical || canonicalUrl(canonicalPath),
      routeSpecific: true,
    };
  }

  if (canonicalPath === "/knowledge/a-book-for-the-question-you-are-working-through") {
    return {
      title: "A Book for the Question You Are Working Through | NTA Knowledge Library",
      description: "Choose a question, explore three free NTA books, and put one practical business idea to work.",
      canonical: canonicalUrl(canonicalPath),
      noIndex: false,
      routeSpecific: true,
    };
  }

  const segments = canonicalPath.split("/").filter(Boolean);
  if (segments[0] === "knowledge" && segments[1] === "questions") {
    const question = segments.length === 3
      ? getKnowledgeQuestionBySlug(segments[2])
      : null;

    if (question) {
      return {
        title: question.seoTitle,
        description: clip(question.description, 158),
        canonical: canonicalUrl(canonicalPath),
        noIndex: false,
        routeSpecific: true,
      };
    }

    return {
      title: "Page Not Found | New Tech Advertising",
      description: "The requested question is not part of the public New Tech Advertising Knowledge Library.",
      canonical: canonicalUrl(canonicalPath),
      noIndex: true,
      routeSpecific: true,
    };
  }

  if (segments[0] === "knowledge" && segments[1]) {
    const knownCollection = COLLECTION_SEARCH[segments[1]] || getCollectionBySlug(segments[1]);
    if (segments.length === 2 && knownCollection) {
      const collection = knownCollection;
      return {
        title: clip(collection.title + " | NTA Knowledge Library", 72),
        description: clip(collection.description, 158),
        canonical: canonicalUrl(canonicalPath),
        noIndex: false,
        routeSpecific: true,
      };
    }
    if (segments.length === 3) {
      const lesson = getLessonBySlug(segments[1], segments[2]);
      if (lesson) return { ...getLessonSearchMetadata(segments[1], lesson), routeSpecific: true };
      return {
        title: "Page Not Found | New Tech Advertising",
        description: "This lesson is not part of the public NTA Knowledge Library.",
        canonical: canonicalUrl(canonicalPath),
        noIndex: true,
        routeSpecific: true,
      };
    }
  }

  if (PRIVATE_PREFIXES.some(prefix => canonicalPath === prefix || canonicalPath.startsWith(prefix))) {
    return {
      title: "Private NTA Workspace",
      description: "This NTA workspace is not part of the public website.",
      canonical: canonicalUrl(canonicalPath),
      noIndex: true,
      routeSpecific: true,
    };
  }

  if (PUBLISHED_JOURNAL_PATHS.includes(canonicalPath) || (publishedJournal === true && canonicalPath.startsWith("/journal/"))) {
    const label = canonicalPath === "/" ? "New Tech Advertising" : canonicalPath
      .split("/")
      .filter(Boolean)
      .pop()
      .split("-")
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
    return {
      title: clip(label + " | New Tech Advertising", 72),
      description: DEFAULT_SEO.description,
      canonical: canonicalUrl(canonicalPath),
      noIndex: false,
    };
  }

  return {
    title: "Page Not Found | New Tech Advertising",
    description: "The requested page is not part of the public New Tech Advertising website.",
    canonical: canonicalUrl(canonicalPath),
    noIndex: true,
  };
}

export function getLessonSearchTitleMap() {
  return { ...LESSON_SEARCH_TITLES };
}