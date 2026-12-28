import fs from "node:fs";
import { pageSchemaMarkup } from "../src/lib/seoSchema.js";
import { SEED_GROWTH_SHOW_EPISODES } from "../src/data/growthShowEpisodes.js";
import { GROWTH_SHOW_AUDIO } from "../src/data/growthShowAudio.js";
import { VERIFIED_VIDEO_SELECTION, NTA_YOUTUBE_CHANNEL_URL } from "../src/data/videoGallery.js";
import { BOOK_PAGES, getBookByPath, bookSchemaFor } from "../src/data/bookSeo.js";
import { VIDEO_WATCH_PAGES, getVideoWatchById, getVideoWatchByPath, videoSchemaFor, getVideoPublicationTimestamp } from "../src/data/videoSeo.js";
import { READ_WATCH_TOPICS, VIDEO_WORK_EXAMPLES, readingForVideo, videoWatchPath } from "../src/data/videoLearningConnections.js";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { getSeoMetadata } from "../src/config/seoMetadata.js";
import { NTA_SOCIAL_IMAGE_URL } from "../src/config/brandAssets.js";
import { NTA_GOOGLE_BUSINESS_PROFILE_URL, NTA_GOOGLE_REVIEWS } from "../src/config/serviceArea.js";
import { collectionsOrder, masterCurriculumMap } from "../src/data/masterCurriculum.js";
import {
  KNOWLEDGE_QUESTION_LAST_UPDATED,
  askingNowQuestions,
  knowledgeQuestions,
  getKnowledgeQuestionBySlug,
  getKnowledgeQuestionPath,
} from "../src/data/knowledgeQuestions.js";
import { getQuestionExperience } from "../src/data/questionExperience.js";
import { QUESTION_DISCOVERY_PAGES, SEARCH_RECOVERY_CONTENT_DATE, SEARCH_RECOVERY_CHANGED_PAGES } from "../src/data/questionDiscovery.js";
import { STREAMING_CAMPAIGN_GUIDE } from "../src/data/streamingCampaignGuide.js";
import { ANSWER_TOPICS, ANSWER_FINDER_CONTENT_DATE, ANSWER_FINDER_ENTRY_PAGES, ANSWER_FINDER_CHANGED_PAGES } from "../src/lib/businessAnswerSearch.js";
import { resolveYouTubeThumbnail } from "../src/lib/videoThumbnail.js";
import { getPublicJournalArchive } from "../src/lib/journalIssueIdentity.js";
import { APPLIANCE_OUTLET_CASE } from "../src/data/applianceOutletCase.js";
import { getLocalServicePage } from "../src/data/localServicePages.js";
import { ADA_PAGE } from "../src/data/adaPageContent.js";
import { GBP_PAGE } from "../src/data/googleBusinessProfilePage.js";
import { WORKSHOP } from "../src/data/getFoundWorkshop.js";
import { CONTRACTOR_MARKETING_PAGE } from "../src/data/contractorMarketingPage.js";
import { SERVICE_QUESTION_LINKS } from "../src/data/serviceQuestionLinks.js";
import { GET_FOUND_OFFER } from "../src/data/getFoundOffer.js";
import { FOUNDING_CLIENT_RATE } from "../src/data/foundingClientRate.js";
import { serviceAreaSchema } from "../src/config/serviceArea.js";
import { pointOfViewArticles } from "../src/data/povArticles.js";
import { AI_MIRROR_ARTICLE_CONTENT } from "../src/data/aiMirrorArticle.js";

// What visitors actually see on key sales, proof and service pages, captured from the
// rendered site by scripts/capture-page-snapshots.mjs. Crawlers get the same content.
const PAGE_SNAPSHOTS = (() => {
  try { return JSON.parse(fs.readFileSync(new URL("../src/data/pageSnapshots.json", import.meta.url), "utf8")); }
  catch { return {}; }
})();

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(root, "dist");
const sourceSitemap = path.join(root, "public", "sitemap.xml");
const sourceAiSitemap = path.join(root, "public", "ai-sitemap.json");
const sourceLlms = path.join(root, "public", "llms.txt");


const SITE_ORIGIN = "https://newtechadvertising.com";
const KNOWLEDGE_AUTHOR = "Rick Hesse";
const KNOWLEDGE_PUBLISHER = "New Tech Advertising";
const AI_HUMANITY_LAST_UPDATED = "2026-09-02";

function getPublishedJournalIssues() {
  if (!fs.existsSync(sourceAiSitemap)) return [];

  const data = JSON.parse(fs.readFileSync(sourceAiSitemap, "utf8"));
  return (data.journalIssues || [])
    .filter(issue =>
      issue?.publicStatus === "published" &&
      issue?.canonicalUrl &&
      issue?.title
    )
    .map(issue => ({
      ...issue,
      lastModified: requireEditorialDate(issue.lastModified, issue.canonicalUrl),
      pathname: new URL(issue.canonicalUrl).pathname.replace(/\/+$/, "")
    }));
}

const PUBLISHED_JOURNAL_ISSUES = getPublishedJournalIssues();
const JOURNAL_ISSUES_BY_PATH = new Map(
  PUBLISHED_JOURNAL_ISSUES.map(issue => [issue.pathname, issue])
);
const JOURNAL_METADATA_BY_PATH = new Map(
  PUBLISHED_JOURNAL_ISSUES.map(issue => [issue.pathname, {
    title: issue.title,
    description: issue.description || "The latest practical update from New Tech Advertising.",
    canonical: issue.canonicalUrl,
    noIndex: false,
  }])
);

const FEATURED_KNOWLEDGE_COLLECTION = {
  title: "AI, Humanity & Responsibility",
  canonicalUrl: SITE_ORIGIN + "/knowledge/ai-humanity",
  contentType: "LearningCollection",
  description: "Artificial intelligence is more than a new business tool. It reflects the knowledge, contradictions, hopes, fears, wisdom, and brokenness of the people who created it. This collection explores how we can understand AI without worshiping it, fearing it blindly, or surrendering our responsibility to think.",
  author: KNOWLEDGE_AUTHOR,
  publisher: KNOWLEDGE_PUBLISHER,
  lastModified: AI_HUMANITY_LAST_UPDATED,
  lessons: [
    {
      title: "AI Is a Mirror, Not a God",
      canonicalUrl: SITE_ORIGIN + "/knowledge/ai-humanity/ai-is-a-mirror-not-a-god",
      contentType: "LearningResource",
      description: "AI did not appear from somewhere outside humanity. We created it from our accumulated knowledge, which means it reflects both our wisdom and our brokenness. The appropriate response is neither blind trust nor automatic fear, but understanding, discernment, and responsibility.",
      author: KNOWLEDGE_AUTHOR,
      publisher: KNOWLEDGE_PUBLISHER,
      publicStatus: "published",
      lastModified: AI_HUMANITY_LAST_UPDATED
    }
  ]
};

// A build timestamp does not establish when the content changed. Keep saved
// editorial dates, and identify missing metadata before rewriting public files.
function requireEditorialDate(value, canonicalUrl) {
  const isDate = /^\d{4}-\d{2}-\d{2}$/.test(value || "");
  const parsed = isDate ? new Date(value + "T00:00:00Z") : null;
  if (!isDate || !Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== value) {
    throw new Error("SEO generation requires a saved YYYY-MM-DD content date for " + canonicalUrl
      + ". Add an editorial modification/publication date or restore lastModified; build time is not a content date.");
  }
  return value;
}

function latestDate(values, canonicalUrl) {
  const dates = values
    .filter(value => /^\d{4}-\d{2}-\d{2}$/.test(value || ""))
    .sort();
  return requireEditorialDate(dates[dates.length - 1], canonicalUrl);
}

function buildKnowledgeCollection(collection, existingCollection) {
  const existingLessons = new Map(
    (existingCollection?.lessons || []).map(lesson => [lesson.canonicalUrl, lesson])
  );

  const lessons = collection.lessons.map(lesson => {
    const canonicalUrl = SITE_ORIGIN + "/knowledge/" + collection.slug + "/" + lesson.slug;
    const existingLesson = existingLessons.get(canonicalUrl) || {};

    return {
      ...existingLesson,
      title: lesson.searchTitle || lesson.title,
      canonicalUrl,
      contentType: "LearningResource",
      description: lesson.searchDescription || lesson.description || lesson.takeaway || existingLesson.description || "",
      author: KNOWLEDGE_AUTHOR,
      publisher: KNOWLEDGE_PUBLISHER,
      publicStatus: "published",
      lastModified: requireEditorialDate(
        lesson.modifiedDate || lesson.publishedDate || existingLesson.lastModified,
        canonicalUrl
      )
    };
  });

  return {
    ...existingCollection,
    title: collection.title,
    canonicalUrl: SITE_ORIGIN + "/knowledge/" + collection.slug,
    contentType: "LearningCollection",
    description: collection.description,
    author: KNOWLEDGE_AUTHOR,
    publisher: KNOWLEDGE_PUBLISHER,
    lastModified: latestDate([
      ...lessons.map(lesson => lesson.lastModified),
      existingCollection?.lastModified
    ], SITE_ORIGIN + "/knowledge/" + collection.slug),
    lessons
  };
}

function buildFeaturedKnowledgeCollection(existingCollection) {
  const existingLessons = new Map(
    (existingCollection?.lessons || []).map(lesson => [lesson.canonicalUrl, lesson])
  );

  const featuredLesson = FEATURED_KNOWLEDGE_COLLECTION.lessons[0];
  const existingFeaturedLesson = existingLessons.get(featuredLesson.canonicalUrl);

  return {
    ...existingCollection,
    ...FEATURED_KNOWLEDGE_COLLECTION,
    lessons: [
      ...(existingCollection?.lessons || []).filter(lesson => lesson.canonicalUrl !== featuredLesson.canonicalUrl),
      { ...existingFeaturedLesson, ...featuredLesson }
    ]
  };
}

function buildKnowledgeCollections(existingAiSitemap) {
  const existingCollections = existingAiSitemap.knowledgeCollections || [];
  const existingByCanonical = new Map(
    existingCollections.map(collection => [collection.canonicalUrl, collection])
  );

  const managedCollections = [];
  for (const collection of collectionsOrder) {
    managedCollections.push(
      buildKnowledgeCollection(
        collection,
        existingByCanonical.get(SITE_ORIGIN + "/knowledge/" + collection.slug)
      )
    );

    if (collection.slug === "ai-foundations") {
      managedCollections.push(
        buildFeaturedKnowledgeCollection(
          existingByCanonical.get(FEATURED_KNOWLEDGE_COLLECTION.canonicalUrl)
        )
      );
    }
  }

  const managedCanonicals = new Set(managedCollections.map(collection => collection.canonicalUrl));
  const unmanagedCollections = existingCollections.filter(
    collection => !managedCanonicals.has(collection.canonicalUrl)
  );

  return [...managedCollections, ...unmanagedCollections];
}

function buildKnowledgeQuestionPages(existingPublicPages = []) {
  const existingByCanonical = new Map(
    existingPublicPages.map(page => [page.canonicalUrl, page])
  );

  const hubCanonicalUrl = SITE_ORIGIN + "/knowledge/questions";
  const hub = {
    ...existingByCanonical.get(hubCanonicalUrl),
    title: "Small Business Questions About AI, Marketing, and Growth",
    canonicalUrl: hubCanonicalUrl,
    contentType: "CollectionPage",
    description: "Plainspoken answers to practical small-business questions about AI, customers, websites, follow-up, marketing, trust, and growth—plus the NTA teaching behind each answer.",
    author: KNOWLEDGE_AUTHOR,
    publisher: KNOWLEDGE_PUBLISHER,
    publicStatus: "published",
    lastModified: KNOWLEDGE_QUESTION_LAST_UPDATED,
  };

  const questions = knowledgeQuestions.map(question => {
    const canonicalUrl = SITE_ORIGIN + getKnowledgeQuestionPath(question);
    return {
      ...existingByCanonical.get(canonicalUrl),
      title: question.question,
      canonicalUrl,
      contentType: "Article",
      description: question.description,
      author: KNOWLEDGE_AUTHOR,
      publisher: KNOWLEDGE_PUBLISHER,
      publicStatus: "published",
      lastModified: question.updatedDate || KNOWLEDGE_QUESTION_LAST_UPDATED,
    };
  });

  return [hub, ...questions];
}

function renderSitemapUrl(pathname, lastmod, changefreq = "monthly", priority = "0.7") {
  return [
    "  <url>",
    "    <loc>" + SITE_ORIGIN + pathname + "</loc>",
    "    <lastmod>" + lastmod + "</lastmod>",
    "    <changefreq>" + changefreq + "</changefreq>",
    "    <priority>" + priority + "</priority>",
    "  </url>"
  ].join("\n");
}

function getPathFromSitemapBlock(block) {
  const match = block.match(/<loc>([^<]+)<\/loc>/);
  if (!match) return null;

  const url = new URL(match[1]);
  return url.pathname === "/" ? "/" : url.pathname.replace(/\/+$/, "");
}


function buildLlmsKnowledgeSection(knowledgeCollections, questions) {
  const lines = [
    "## Knowledge Library",
    "",
    "The NTA Knowledge Library is the approved public knowledge source behind the NTA Authority System. It connects Rick Hesse's practical AI and business teaching with questions, lessons, videos, evidence, AI Search Visibility, the Digital Growth Office, and Your Digital Growth Guide.",
    "",
    "### [Start with a business question](" + SITE_ORIGIN + "/knowledge/questions)",
    "",
    "Plainspoken answers to common questions about AI, marketing, customer trust, websites, and local visibility. Each answer points to the NTA teaching that explains the connected idea.",
    ""
  ];

  for (const question of questions) {
    lines.push(
      "- [" + question.question + "](" + SITE_ORIGIN + getKnowledgeQuestionPath(question) + "): " + question.answer,
      ""
    );
  }

  for (const collection of knowledgeCollections) {
    lines.push(
      "### [" + collection.title + "](" + collection.canonicalUrl + ")",
      "",
      collection.description || "",
      ""
    );

    for (const lesson of collection.lessons || []) {
      const title = String(lesson.title || "").replace(" | NTA", "");
      lines.push(
        "- [" + title + "](" + lesson.canonicalUrl + "): " + (lesson.description || ""),
        ""
      );
    }
  }

  return lines.join("\n");
}

function syncLlmsKnowledgeIndex(knowledgeCollections, questions) {
  if (!fs.existsSync(sourceLlms)) return;

  const current = fs.readFileSync(sourceLlms, "utf8");
  const knowledgeMarker = "\n## Knowledge Library";
  const organizationMarker = "\n## Organization";
  const start = current.indexOf(knowledgeMarker);
  const end = current.indexOf(organizationMarker, start + knowledgeMarker.length);

  if (start < 0 || end < 0) return;

  const updated = [
    current.slice(0, start),
    "\n" + buildLlmsKnowledgeSection(knowledgeCollections, questions),
    current.slice(end)
  ].join("");

  fs.writeFileSync(sourceLlms, updated.trimEnd() + "\n");
}

function syncKnowledgeIndexes() {
  const aiSitemap = JSON.parse(fs.readFileSync(sourceAiSitemap, "utf8"));
  const knowledgeCollections = buildKnowledgeCollections(aiSitemap);
  for (const collection of knowledgeCollections) {
    requireEditorialDate(collection.lastModified, collection.canonicalUrl);
    for (const lesson of collection.lessons || []) {
      requireEditorialDate(lesson.lastModified || collection.lastModified, lesson.canonicalUrl);
    }
  }
  const questionPages = buildKnowledgeQuestionPages(aiSitemap.publicPages || []);
  const managedQuestionCanonicals = new Set(questionPages.map(page => page.canonicalUrl));
  const publicPages = [
    ...(aiSitemap.publicPages || []).filter(page => !managedQuestionCanonicals.has(page.canonicalUrl)),
    ...questionPages,
  ];

  fs.writeFileSync(
    sourceAiSitemap,
    JSON.stringify({ ...aiSitemap, publicPages, knowledgeCollections }, null, 2) + "\n"
  );

  const knowledgeLibraryLastModified = latestDate([
    ...knowledgeCollections.map(collection => collection.lastModified),
    KNOWLEDGE_QUESTION_LAST_UPDATED,
  ], SITE_ORIGIN + "/knowledge");
  const generatedRoutes = new Map();
  generatedRoutes.set(
    "/knowledge",
    renderSitemapUrl("/knowledge", knowledgeLibraryLastModified, "weekly", "0.8")
  );
  generatedRoutes.set(
    "/knowledge/questions",
    renderSitemapUrl("/knowledge/questions", KNOWLEDGE_QUESTION_LAST_UPDATED, "weekly", "0.8")
  );

  for (const question of knowledgeQuestions) {
    const questionPath = getKnowledgeQuestionPath(question);
    generatedRoutes.set(
      questionPath,
      renderSitemapUrl(questionPath, question.updatedDate || KNOWLEDGE_QUESTION_LAST_UPDATED, "monthly", "0.7")
    );
  }

  for (const collection of knowledgeCollections) {
    const collectionPath = new URL(collection.canonicalUrl).pathname.replace(/\/+$/, "");
    generatedRoutes.set(
      collectionPath,
      renderSitemapUrl(collectionPath, collection.lastModified, "monthly", "0.8")
    );

    for (const lesson of collection.lessons || []) {
      const lessonPath = new URL(lesson.canonicalUrl).pathname.replace(/\/+$/, "");
      generatedRoutes.set(
        lessonPath,
        renderSitemapUrl(lessonPath, lesson.lastModified || collection.lastModified, "monthly", "0.7")
      );
    }
  }

  const existingXml = fs.readFileSync(sourceSitemap, "utf8");
  const existingBlocks = [...existingXml.matchAll(/  <url>[\s\S]*?<\/url>/g)].map(match => match[0]);
  const seenPaths = new Set();

  const updatedBlocks = existingBlocks.map(block => {
    const pathname = getPathFromSitemapBlock(block);
    if (!pathname || !generatedRoutes.has(pathname)) return block;

    seenPaths.add(pathname);
    return generatedRoutes.get(pathname);
  });

  for (const [pathname, block] of generatedRoutes) {
    if (!seenPaths.has(pathname)) updatedBlocks.push(block);
  }

  const urlsetOpen = existingXml.match(/<urlset[^>]*>/)?.[0] || '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">';
  const updatedXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    urlsetOpen,
    ...updatedBlocks,
    "</urlset>",
    ""
  ].join("\n");

  fs.writeFileSync(sourceSitemap, updatedXml);
  syncLlmsKnowledgeIndex(knowledgeCollections, knowledgeQuestions);
}

function syncJournalIssueRoutes() {
  const generatedRoutes = new Map(
    PUBLISHED_JOURNAL_ISSUES.map(issue => [
      issue.pathname,
      renderSitemapUrl(issue.pathname, issue.lastModified, "weekly", "0.7")
    ])
  );

  if (!generatedRoutes.size) return;

  const existingXml = fs.readFileSync(sourceSitemap, "utf8");
  const existingBlocks = [...existingXml.matchAll(/  <url>[\s\S]*?<\/url>/g)].map(match => match[0]);
  const seenPaths = new Set();

  const updatedBlocks = existingBlocks.map(block => {
    const pathname = getPathFromSitemapBlock(block);
    if (!pathname || !generatedRoutes.has(pathname)) return block;

    seenPaths.add(pathname);
    return generatedRoutes.get(pathname);
  });

  for (const [pathname, block] of generatedRoutes) {
    if (!seenPaths.has(pathname)) updatedBlocks.push(block);
  }

  const urlsetOpen = existingXml.match(/<urlset[^>]*>/)?.[0] || '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">';
  const updatedXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    urlsetOpen,
    ...updatedBlocks,
    "</urlset>",
    ""
  ].join("\n");

  fs.writeFileSync(sourceSitemap, updatedXml);
}


function escapeHtml(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function cleanPath(value) {
  const url = new URL(value);
  const pathname = url.pathname === "/" ? "/" : url.pathname.replace(/\/+$/, "");
  return pathname || "/";
}

function regionalAccountManagerStaticBody() {
  return `<main data-prerendered="true" class="seo-shell">
    <article>
      <p class="seo-kicker">Regional Account Manager Opportunity</p>
      <h1>Regional Account Manager Opportunity in North Iowa &amp; Southern Minnesota</h1>
      <p>New Tech Advertising is looking for a relationship-driven Regional Account Manager to help local business owners across North Iowa and Southern Minnesota. NTA is rooted in Mason City, Iowa, with Rochester, Minnesota, as an important early focus.</p>
      <h2>A relationship-driven account-management opportunity</h2>
      <p>This is not a traditional corporate sales job. The work starts with meeting business owners, listening well, and helping the right NTA conversation begin.</p>
      <h2>You do not have to be every kind of expert</h2>
      <p>NTA provides recruiting videos, the Knowledge Library, Your Digital Growth Guide™ and the Digital Growth Office behind the relationship. You can keep learning and use those same resources with business owners.</p>
      <h2>Where the opportunity is focused</h2>
      <p>The territory includes Mason City, Iowa, North Iowa, Clear Lake, Rochester, Minnesota, and Southern Minnesota business communities. Territory details are discussed together as the opportunity develops.</p>
      <h2>Questions candidates often ask</h2>
      <p><strong>Is this a traditional sales job?</strong> No. It is a relationship-driven account-management and business-development opportunity.</p>
      <p><strong>Do I need to be an AI or marketing expert?</strong> No. NTA’s website and systems provide the learning, tools, and support behind the conversation.</p>
      <p><strong>How does compensation work?</strong> This is performance-based work. The complete arrangement is discussed privately before either side makes a commitment.</p>
      <h2>Explore the opportunity</h2>
      <p><a href="https://www.youtube.com/playlist?list=PLbPNsoazKwmw">Watch the eight-video recruiting series on YouTube</a></p>
      <p><a href="/regional-account-manager#start-conversation">Start a private conversation with NTA</a></p>
      <nav aria-label="Related NTA resources">
        <a href="/knowledge">Knowledge Library</a>
        <a href="/growth-guide">Your Digital Growth Guide™</a>
        <a href="/growth-show">NTA Growth Show</a>
        <a href="/community-partner">Community Partners</a>
      </nav>
    </article>
  </main>`;
}

const OPPORTUNITY_PAGE_DATA = {
  "/account-manager": {
    learning: {
      name: "NTA Account Manager Learning Path",
      description: "Free practical AI education and guided business-conversation resources for people building relationship-based client work with NTA.",
    },
    faqs: [
      {
        question: "Do I need to buy a course, training, or system to begin?",
        answer: "No. NTA's Knowledge Library, videos, Free AI Guy, and Your Digital Growth Guide are free to explore. You bring curiosity and honest effort.",
      },
      {
        question: "Do I need to be an AI, advertising, or marketing expert?",
        answer: "No. NTA provides learning resources and support behind the conversation. The work begins with listening well and helping a business owner find a useful next step.",
      },
      {
        question: "Can I build residual income with NTA?",
        answer: "The goal is to build active client relationships over time. Under a written NTA agreement, ongoing residual compensation can apply while clients you introduced remain active. Earnings are performance-based and not guaranteed.",
      },
      {
        question: "Who can explore this opportunity?",
        answer: "It can fit curious people at different stages of life, including working professionals and retired or semi-retired people with strong business relationships.",
      },
    ],
  },
  "/community-partner": {
    learning: {
      name: "NTA Community Partner Learning Path",
      description: "Free practical AI education for trusted people, Chambers, and organizations helping local business owners understand technology and digital growth.",
    },
    faqs: [
      {
        question: "Does a Community Partner have to buy a program or a course?",
        answer: "No. NTA gives people a place to learn first through free practical AI resources. A partner is not asked to pressure people into a purchase.",
      },
      {
        question: "How does a Community Partner earn income?",
        answer: "The work is relationship-based. Under a written NTA agreement, a partner can be compensated for eligible client relationships they help introduce. Compensation is performance-based and not guaranteed.",
      },
      {
        question: "Can a representative and an organization participate together?",
        answer: "Yes. When a person represents a Chamber or other organization, the written NTA agreement can provide for both the representative and the organization to participate in eligible compensation.",
      },
      {
        question: "Does this only fit a Chamber of Commerce?",
        answer: "No. It can be explored by trusted people, professional groups, associations, local organizations, and community-minded business connectors.",
      },
    ],
  },
  "/community-growth-conversation": {
    learning: {
      name: "Community Growth Conversation",
      description: "A guided conversation for trusted people and organizations exploring how free practical AI education can help local business owners learn.",
    },
    faqs: [],
  },
};

function opportunityDataForPath(pathname) {
  if (pathname === "/regional-account-manager") {
    return OPPORTUNITY_PAGE_DATA["/account-manager"];
  }

  return OPPORTUNITY_PAGE_DATA[pathname] || null;
}

function accountManagerStaticBody() {
  return [
    '<main data-prerendered="true" class="seo-shell">',
    '  <article>',
    '    <p class="seo-kicker">Free AI Education &bull; NTA Account Manager Opportunity</p>',
    '    <h1>Learn practical AI. Help business owners understand it. Build relationship-based residual income.</h1>',
    '    <p>NTA is for curious people who enjoy talking with business owners and want a better way to learn than buying another course. The Knowledge Library, Free AI Guy, videos, and Your Digital Growth Guide&trade; are free to explore.</p>',
    '    <h2>Start the conversation, not the sales pitch</h2>',
    '    <p>You do not need to arrive as the expert. Listen to what a business owner is trying to accomplish, use NTA&rsquo;s resources to learn together, and help bring the right next conversation forward.</p>',
    '    <h2>What you are building toward</h2>',
    '    <p>This is relationship-based work. Under a written NTA agreement, ongoing residual compensation can apply while clients you introduce remain active. It is performance-based work, and earnings are not guaranteed.</p>',
    '    <h2>Who it can fit</h2>',
    '    <p>It can fit people at different stages of life, including working professionals and retired or semi-retired people who have real business relationships and want to keep learning.</p>',
    '    <h2>Questions people ask</h2>',
    '    <p><strong>Do I have to buy training?</strong> No. The practical-AI learning resources are free.</p>',
    '    <p><strong>Do I need to be an AI expert?</strong> No. NTA supplies the learning and support behind the conversation.</p>',
    '    <p><strong>Can I build residual income?</strong> Under the written agreement, it can apply to active client relationships you introduced. It is not guaranteed.</p>',
    '    <p><a href="/account-manager#start-conversation">Start a private opportunity conversation</a></p>',
    '    <nav aria-label="Related NTA resources">',
    '      <a href="/knowledge">Knowledge Library</a>',
    '      <a href="/growth-guide">Your Digital Growth Guide&trade;</a>',
    '      <a href="/growth-show">NTA Growth Show</a>',
    '      <a href="/community-partner">Community Partner opportunity</a>',
    '    </nav>',
    '  </article>',
    '</main>',
  ].join("\n");
}

function communityPartnerStaticBody() {
  return [
    '<main data-prerendered="true" class="seo-shell">',
    '  <article>',
    '    <p class="seo-kicker">Free AI Education &bull; NTA Community Partner Opportunity</p>',
    '    <h1>Help your community learn practical AI &mdash; and build relationship-based income together.</h1>',
    '    <p>New Tech Advertising helps trusted people, Chambers, and organizations give local business owners a place to understand AI, technology, and digital growth without a hard sell. The knowledge is free to explore.</p>',
    '    <h2>Give away the understanding first</h2>',
    '    <p>There is no course to buy, script to memorize, or decision required before people learn what they are looking at. NTA was built as a different answer to the shiny-object programs that leave people alone after the sale.</p>',
    '    <h2>Build value for yourself and your organization</h2>',
    '    <p>When a representative brings an organization to NTA, the relationship can build value for both the representative and the organization. Under a written NTA agreement, both can participate in eligible compensation. It is performance-based and not guaranteed.</p>',
    '    <h2>Who can help</h2>',
    '    <p>Chambers, associations, professional groups, trusted connectors, and community-minded people can begin with the relationships they already have.</p>',
    '    <p><a href="/community-partner#start-conversation">Start a community partnership conversation</a></p>',
    '    <nav aria-label="Related NTA resources">',
    '      <a href="/community-growth-conversation">Community Growth Conversation</a>',
    '      <a href="/knowledge">Knowledge Library</a>',
    '      <a href="/growth-guide">Your Digital Growth Guide&trade;</a>',
    '      <a href="/account-manager">Account Manager opportunity</a>',
    '    </nav>',
    '  </article>',
    '</main>',
  ].join("\n");
}

function communityGrowthConversationStaticBody() {
  return [
    '<main data-prerendered="true" class="seo-shell">',
    '  <article>',
    '    <p class="seo-kicker">Free AI Education &bull; Community Growth Conversation</p>',
    '    <h1>See how free practical-AI learning can strengthen local business relationships.</h1>',
    '    <p>This guided NTA conversation helps trusted people, Chambers, and organizations explore how they can help local business owners understand AI, technology, and digital growth without a hard sell.</p>',
    '    <h2>Explore before you commit</h2>',
    '    <p>The purpose is understanding, not pressure. Use the conversation to see what local owners are trying, where they are stuck, and what free NTA learning resources could help.</p>',
    '    <h2>Build community value together</h2>',
    '    <p>When the partnership is a fit, NTA can help a representative and their organization build relationships around useful education. Any compensation is governed by a written NTA agreement and is performance-based.</p>',
    '    <p><a href="/community-partner#start-conversation">Talk with NTA about a community partnership</a></p>',
    '    <nav aria-label="Related NTA resources">',
    '      <a href="/community-partner">Community Partner opportunity</a>',
    '      <a href="/knowledge">Knowledge Library</a>',
    '      <a href="/account-manager">Account Manager opportunity</a>',
    '    </nav>',
    '  </article>',
    '</main>',
  ].join("\n");
}

function opportunityStaticBody(pathname) {
  if (pathname === "/account-manager" || pathname === "/regional-account-manager") {
    return accountManagerStaticBody();
  }

  if (pathname === "/community-partner") {
    return communityPartnerStaticBody();
  }

  if (pathname === "/community-growth-conversation") {
    return communityGrowthConversationStaticBody();
  }

  return "";
}

function journalInline(value) {
  const text = String(value || '');
  const tokens = /\[([^\]]+)\]\((https:\/\/[^\s)]+)\)|\*\*([^*]+)\*\*/g;
  let result = '';
  let cursor = 0;
  for (const match of text.matchAll(tokens)) {
    result += escapeHtml(text.slice(cursor, match.index));
    if (match[3] !== undefined) {
      result += '<strong>' + escapeHtml(match[3]) + '</strong>';
    } else {
      let allowed = false;
      try {
        const target = new URL(match[2]);
        allowed = target.protocol === 'https:' && ['newtechadvertising.com', 'www.newtechadvertising.com', 'youtube.com', 'www.youtube.com', 'youtu.be'].includes(target.hostname.toLowerCase());
      } catch {}
      result += allowed
        ? '<a href="' + escapeHtml(match[2]) + '" style="color:#2563eb;text-decoration:underline;">' + escapeHtml(match[1]) + '</a>'
        : escapeHtml(match[1]);
    }
    cursor = match.index + match[0].length;
  }
  return result + escapeHtml(text.slice(cursor));
}

function journalContentHtml(value) {
  return String(value || "")
    .trim()
    .split(/\n{2,}/)
    .filter(Boolean)
    .map(block => {
      const lines = block.split("\n").map(line => line.trim()).filter(Boolean);
      const isList = lines.every(line => /^[-*]\s+|^\d+\.\s+/.test(line));

      if (isList) {
        return "<ul>" + lines
          .map(line => "<li>" + journalInline(line.replace(/^[-*]\s+|^\d+\.\s+/, "")) + "</li>")
          .join("") + "</ul>";
      }

      return "<p>" + journalInline(lines.join(" ")) + "</p>";
    })
    .join("");
}

function journalArchiveStaticBody(pathname) {
  if (pathname !== '/journal') return '';
  const issues = getPublicJournalArchive(PUBLISHED_JOURNAL_ISSUES.map(issue => ({
    ...issue,
    issue_number: issue.issueNumber,
    slug: issue.pathname.split('/').pop(),
    date: issue.datePublished || issue.lastModified,
    status: issue.publicStatus === 'published' ? 'Published' : 'Draft',
    series: issue.pathname.endsWith('-follow-up') ? 'NTA Journal Follow-up' : '',
    from_ricks_desk: issue.sections?.[0]?.body,
  })));
  return '<main data-prerendered="true" data-static-journal-archive="true" class="seo-shell"><article>' +
    '<p class="seo-kicker">Journal Archive</p><h1>Complete editions of The NTA Journal</h1>' +
    '<p>Read past issues of NTA’s free weekly publication for practical business thinking, useful AI guidance, and honest lessons from doing the work.</p>' +
    '<p>' + issues.length + ' published issues · Every Tuesday morning CT</p>' +
    '<p><a href="/nta-journal#subscribe">Learn about the Journal and subscribe</a></p>' +
    '<h2>Published issues</h2><ol>' +
    issues.map(issue => '<li><h3><a href="' + escapeHtml(issue.pathname) + '">Issue #' +
      escapeHtml(issue.issueNumber) + ': ' + escapeHtml(issue.title) + '</a></h3>' +
      '<p>' + escapeHtml(issue.description || '') + '</p></li>').join('') +
    '</ol><p><a href="/knowledge">Explore the Knowledge Library</a></p></article></main>';
}

function journalStaticBody(pathname) {
  const issue = JOURNAL_ISSUES_BY_PATH.get(pathname);
  if (!issue?.sections?.length) return "";

  const article = issue.primaryArticle || {};
  const video = issue.featuredVideo || {};
  const articleCard = article.url && article.title
    ? `<section class="journal-static-card">
        <p class="seo-kicker">Continue reading</p>
        <h2>${escapeHtml(article.title)}</h2>
        <p>${escapeHtml(article.excerpt || "")}</p>
        <p><a href="${escapeHtml(article.url)}">Read this article on NTA's website</a></p>
      </section>`
    : "";
  const videoCard = video.url && video.title
    ? `<section class="journal-static-card">
        <p class="seo-kicker">This week's video</p>
        <h2>${escapeHtml(video.title)}</h2>
        <p>${escapeHtml(video.description || "")}</p>
        <p><a href="${escapeHtml(video.url)}">Watch the video on YouTube</a></p>
      </section>`
    : "";

  return `<main data-prerendered="true" data-static-journal="true" class="seo-shell journal-static">
    <article>
      <nav aria-label="NTA Journal navigation">
        <a href="/">New Tech Advertising</a>
        <a href="/journal">Journal archive</a>
        <a href="/nta-journal#subscribe">Subscribe</a>
      </nav>
      <p class="seo-kicker">The NTA Journal · Issue #${escapeHtml(issue.issueNumber)}</p>
      <h1>${escapeHtml(issue.title)}</h1>
      ${issue.subtitle ? `<p class="journal-static-subtitle">${escapeHtml(issue.subtitle)}</p>` : ""}
      <p class="journal-static-byline">${escapeHtml(issue.author || "Rick Hesse")} · ${escapeHtml(issue.lastModified || "")} · ${escapeHtml(issue.estimatedReadingTime || "")}</p>
      ${issue.introductoryMessage ? `<div class="journal-static-intro">${journalContentHtml(issue.introductoryMessage)}</div>` : ""}
      ${issue.sections.map(section => `<section class="journal-static-section">
        <h2>${escapeHtml(section.heading)}</h2>
        ${journalContentHtml(section.body)}
      </section>`).join("")}
      ${articleCard}
      ${videoCard}
      ${issue.closingMessage ? `<div class="journal-static-closing">${journalContentHtml(issue.closingMessage)}</div>` : ""}
      <nav aria-label="Continue with NTA">
        <a href="/journal">Read the Journal archive</a>
        <a href="/nta-journal#subscribe">Subscribe to the NTA Journal</a>
        <a href="/contact">Contact NTA</a>
      </nav>
    </article>
  </main>`;
}

// The homepage FAQ lives as a plain data literal in FAQSection.jsx (the same
// literal tests/homepage-business-audiences.test.mjs inspects). Read it without
// executing any imports so crawlers get the same answers visitors can open.
function readHomepageFaqs() {
  const source = fs.readFileSync(path.join(root, "src", "components", "home-conversion", "FAQSection.jsx"), "utf8");
  const literal = source.match(/export const HOMEPAGE_FAQS\s*=\s*(\[[\s\S]*?\n\s*\]);/)?.[1];
  if (!literal) throw new Error("HOMEPAGE_FAQS literal not found in FAQSection.jsx");
  const faqs = vm.runInNewContext("(" + literal + ")", {}, { timeout: 1000 });
  if (!Array.isArray(faqs) || !faqs.length) throw new Error("HOMEPAGE_FAQS must be a nonempty array");
  return faqs;
}

function homeStaticBody(pathname) {
  if (pathname !== "/") return "";

  // Keep in step with src/components/home-conversion/HeroSection.jsx.
  const paths = [
    {
      label: "Get found by more local customers",
      description: "Show up when people nearby search Google or ask AI tools like ChatGPT for what you offer.",
      href: "/ai-seo",
    },
    {
      label: "Stop losing inquiries",
      description: "Make sure every call, form, and message gets a quick, helpful reply, with AI handling the routine parts.",
      href: "/knowledge/questions/how-can-ai-help-with-customer-follow-up",
    },
    {
      label: "Get work off your plate",
      description: "Turn repeated questions, follow-ups, and busywork into a system your team can run without you.",
      href: "/operating-system",
    },
  ];

  return `<main data-prerendered="true" class="seo-shell">
    <article>
      <h1 class="seo-kicker">Practical AI, websites and local marketing for small businesses in Mason City, North Iowa and Southern Minnesota</h1>
      <p class="seo-headline"><strong>Get found on Google and in AI answers. One fix at a time.</strong></p>
      <p class="seo-lead">Find the one thing holding your business back, and fix that first.</p>
      <p class="speakable">Customers can’t find you. Inquiries slip through the cracks. Too much of the work depends on you. A free written Business Gap Audit shows where you stand and which fix matters most, with no call required and no obligation.</p>
      <nav aria-label="Start here"><a href="/free-audit">Get my free Business Gap Audit</a> · <a href="tel:+16414208816">Call or text Rick: 641-420-8816</a></nav>
      <p><a href="${NTA_GOOGLE_BUSINESS_PROFILE_URL}">${NTA_GOOGLE_REVIEWS.rating} from ${NTA_GOOGLE_REVIEWS.count} Google reviews</a></p>
      <p><a href="https://calendar.app.google/p6ieYanvwhixXxZ67">Book a free 30-minute conversation with Rick</a> · <a href="/growth-guide">Your Digital Growth Guide™</a> · <a href="/contact">Other ways to reach Rick</a></p>
      <blockquote><p>The brand setup was spot-on from day one. They used what I submitted and the content actually sounded like me.</p><footer>— Jay Monson, Monson Plumbing, Heating &amp; Excavating, Mason City. <a href="/case-studies/monson-plumbing">Read the Monson story</a></footer></blockquote>
      <h2>Or start with what’s slowing you down</h2>
      <ul>${paths.map(item => '<li><a href="' + escapeHtml(item.href) + '"><strong>' + escapeHtml(item.label) + '</strong></a>: ' + escapeHtml(item.description) + '</li>').join("")}</ul>
      <h2>A free, 30-minute conversation with Rick.</h2>
      <p>Start with one business problem. We will focus on what deserves attention first and a useful next step. If paid work would help, we agree on the scope, responsibilities and price before it begins.</p>
      <p>A first project might improve one website inquiry path, answer a recurring customer question, or try AI on a task your team already does.</p>
      <p><a href="/contact">Call, text, or send a question</a></p>
      <h2>Why NTA works this way</h2>
      <p>Start with the business. Teach before selling. Keep people in control. AI, websites, search, content, automation, and marketing are useful only when they help solve the right problem.</p>
      <h2>See the work, not just the claims</h2>
      <p>These examples show what is finished, what is still being built, and what has actually been learned.</p>
      ${publishedClientWorkHtml(true)}
      <p><a href="/case-studies">Explore case studies</a> · <a href="/work-with-nta">See how NTA works</a></p>
      <h2>My mission</h2>
      <blockquote><p>My mission is to help everyday people and small-business owners understand AI—to clear up the confusion, make it less intimidating, and help them see where it can be useful in their own lives. I want people to have a place to ask their questions and get explanations they can understand, without pressure, judgment, or hype.</p><footer>— Rick Hesse</footer></blockquote>
      <h2>Frequently asked questions</h2>
      ${readHomepageFaqs().map(faq => '<h3>' + escapeHtml(faq.question) + '</h3><p>' + escapeHtml(faq.answer) + '</p>').join("")}
      <h2>Find out what to fix first, with a free written audit.</h2>
      <p>Share your website and email. You’ll get a short written Business Gap Audit: what’s working, three practical opportunities, and quick wins you can act on yourself. No call required, and no obligation.</p>
      <nav aria-label="Homepage next steps"><a href="/free-audit">Get my free Business Gap Audit</a> · <a href="tel:+16414208816">Call or text Rick: 641-420-8816</a> · <a href="https://calendar.app.google/p6ieYanvwhixXxZ67">Book a free 30-minute conversation with Rick</a> · <a href="/growth-guide">Your Digital Growth Guide™</a> · <a href="/knowledge">Knowledge Library</a></nav>
    </article>
  </main>`;
}

function lessonCatalogStaticBody(pathname) {
  if (pathname !== '/knowledge/all') return '';
  return '<main data-prerendered="true" class="seo-shell"><article>'
    + '<nav aria-label="NTA Knowledge Library"><a href="/knowledge">Knowledge Library</a></nav>'
    + '<h1>Browse all ' + masterCurriculumMap.length + ' lessons</h1>'
    + '<p>Explore the existing NTA lessons by Rick Hesse. Search by topic or title on the page, or follow a lesson below.</p>'
    + '<h2>Every lesson in the Knowledge Library</h2><ul>'
    + masterCurriculumMap.map(item => '<li><a href="' + escapeHtml(item.canonicalUrl) + '">'
      + escapeHtml(item.lessonTitle) + '</a><p>' + escapeHtml(item.takeaway || item.lessonTitle) + '</p></li>').join('')
    + '</ul></article></main>';
}

function knowledgeQuestionHubStaticBody(pathname) {
  if (pathname !== "/knowledge/questions") return "";

  const questionLinks = knowledgeQuestions
    .map(question => '<li><a href="' + escapeHtml(getKnowledgeQuestionPath(question)) + '"><strong>' + escapeHtml(question.question) + '</strong></a>: ' + escapeHtml(question.answer) + '</li>')
    .join("");

  return `<main data-prerendered="true" class="seo-shell">
    <article>
      <nav aria-label="NTA Knowledge Library navigation">
        <a href="/">New Tech Advertising</a>
        <a href="/knowledge">Knowledge Library</a>
      </nav>
      <p class="seo-kicker">Start with your question</p>
      <h1>Find an answer for your business</h1>
      <p>You do not need to learn everything at once. Begin with the question in front of you, get a clear answer, then follow the connected teaching only as far as it is useful.</p>
      <p>These answers draw on Rick Hesse’s business experience, customer conversations and practical work with AI. Search answers and lessons in your own words, or follow a familiar problem below.</p>
      ${askingNowQuestions.length ? '<h2>Questions owners are asking right now</h2><ul>' + askingNowQuestions.map(question => '<li><a href="' + escapeHtml(getKnowledgeQuestionPath(question)) + '">' + escapeHtml(question.question) + '</a></li>').join('') + '</ul>' : ''}
      <h2>Or start with a familiar problem</h2>
      <ul>${ANSWER_TOPICS.map(topic => '<li><a href="' + escapeHtml(topic.primaryPaths[0]) + '">' + escapeHtml(topic.label) + '</a></li>').join('')}</ul>
      <h2>Browse the answers</h2>
      <ul>${questionLinks}</ul>
      <h2>Keep the conversation useful</h2>
      <p>Ask Your Digital Growth Guide™ a question, or Talk to My Office™ when a human conversation would help.</p>
      <nav aria-label="Question hub next steps">
        <a href="/growth-guide">Ask Your Digital Growth Guide™</a>
        <a href="/growth-conversation">Talk to My Office™</a>
      </nav>
    </article>
  </main>`;
}

function knowledgeQuestionStaticBody(pathname) {
  const prefix = "/knowledge/questions/";
  if (!pathname.startsWith(prefix)) return "";

  const question = getKnowledgeQuestionBySlug(pathname.slice(prefix.length));
  if (!question || pathname !== getKnowledgeQuestionPath(question)) return "";

  const experience = getQuestionExperience(question.slug);
  const resourceLinks = (question.resources || [])
    .map(resource => '<a href="' + escapeHtml(resource.path) + '">' + escapeHtml(resource.title) + '</a>')
    .join("");
  const relatedLinks = (question.relatedQuestionSlugs || [])
    .map(slug => getKnowledgeQuestionBySlug(slug))
    .filter(Boolean)
    .slice(0, 3)
    .map(related => '<a href="' + escapeHtml(getKnowledgeQuestionPath(related)) + '">' + escapeHtml(related.question) + '</a>')
    .join("");
  const exampleMarkup = experience?.examples?.length
    ? '<h2>Practical examples</h2><ul>' + experience.examples
      .map(example => '<li><strong>' + escapeHtml(example.title) + '</strong>: ' + escapeHtml(example.text)
        + (example.link ? ' <a href="' + escapeHtml(example.link.path) + '">' + escapeHtml(example.link.label) + '</a>' : '') + '</li>')
      .join("") + '</ul>'
    : "";
  const worksheetMarkup = experience?.worksheet
    ? '<section class="journal-static-card"><h2>' + escapeHtml(experience.worksheet.title) + '</h2>'
      + '<p>' + escapeHtml(experience.worksheet.introduction) + '</p><div style="overflow-x:auto"><table>'
      + '<caption>' + escapeHtml(experience.worksheet.title) + '</caption><thead><tr>'
      + experience.worksheet.columns.map(column => '<th scope="col">' + escapeHtml(column) + '</th>').join("")
      + '</tr></thead><tbody>'
      + experience.worksheet.rows.map(row => '<tr><th scope="row">' + escapeHtml(row[0]) + '</th>'
        + row.slice(1).map(cell => '<td>' + escapeHtml(cell) + '</td>').join("") + '</tr>').join("")
      + '</tbody></table></div><p>' + escapeHtml(experience.worksheet.note) + '</p></section>'
    : "";
  const guideMarkup = experience?.guide?.sections?.length
    ? '<section data-static-question-guide="true">' + experience.guide.sections
      .map(section => '<h2>' + escapeHtml(section.heading) + '</h2>'
        + (section.paragraphs || []).map(paragraph => '<p>' + escapeHtml(paragraph) + '</p>').join("")
        + (section.steps?.length ? '<ol>' + section.steps.map(step => '<li>' + escapeHtml(step) + '</li>').join("") + '</ol>' : ""))
      .join("")
      + (experience.guide.mistakes?.items?.length
        ? '<h2>' + escapeHtml(experience.guide.mistakes.heading) + '</h2><ul>' + experience.guide.mistakes.items.map(item => '<li>' + escapeHtml(item) + '</li>').join("") + '</ul>'
        : "")
      + '</section>'
    : "";
  const aiRoleMarkup = experience?.aiCanHelp || experience?.aiCannotHelp
    ? '<h2>What AI can and cannot help with</h2>'
      + (experience.aiCanHelp ? '<p><strong>AI can help with:</strong> ' + escapeHtml(experience.aiCanHelp) + '</p>' : "")
      + (experience.aiCannotHelp ? '<p><strong>AI cannot replace:</strong> ' + escapeHtml(experience.aiCannotHelp) + '</p>' : "")
    : "";
  const videoMarkup = experience?.video
    ? '<section class="journal-static-card"><p class="seo-kicker">Related NTA video</p><h2>' + escapeHtml(experience.video.title) + '</h2><p>' + escapeHtml(experience.video.description || "") + '</p><p><a href="' + escapeHtml(experience.video.href) + '" target="_blank" rel="noopener noreferrer">Watch the video</a></p></section>'
    : "";
  const caseStudyMarkup = experience?.caseStudy
    ? '<section class="journal-static-card"><p class="seo-kicker">Related case study</p><h2>' + escapeHtml(experience.caseStudy.title) + '</h2><p>' + escapeHtml(experience.caseStudy.description || "") + '</p><p><a href="' + escapeHtml(experience.caseStudy.path) + '">Read the case study</a></p></section>'
    : "";
  const serviceMarkup = experience?.service
    ? '<section class="journal-static-card"><p class="seo-kicker">When human help fits</p><h2>' + escapeHtml(experience.service.title) + '</h2><p>' + escapeHtml(experience.service.description || "") + '</p><p><a href="' + escapeHtml(experience.service.path) + '">' + escapeHtml(experience.service.label || "Explore support") + '</a></p></section>'
    : "";

  return `<main data-prerendered="true" data-static-question="true" class="seo-shell">
    <article>
      <nav aria-label="NTA Knowledge Library navigation">
        <a href="/knowledge">Knowledge Library</a>
        <a href="/knowledge/questions">Small-business questions</a>
      </nav>
      <p class="seo-kicker">Small-business question</p>
      <h1>${escapeHtml(question.question)}</h1>
      <p>By Rick Hesse &middot; <time datetime="${question.updatedDate || KNOWLEDGE_QUESTION_LAST_UPDATED}">Updated ${question.updatedDate || KNOWLEDGE_QUESTION_LAST_UPDATED}</time></p>
      <h2>Short answer</h2>
      <p class="speakable">${escapeHtml(question.answer)}</p>
      <h2>Where this fits in a real small business</h2>
      <p>${escapeHtml(question.context)}</p>
      <h2>One useful next step</h2>
      <p>${escapeHtml(question.nextStep)}</p>
      ${guideMarkup}
      ${exampleMarkup}
      ${worksheetMarkup}
      ${aiRoleMarkup}
      <h2>Explore the teaching behind this answer</h2>
      <nav aria-label="Related NTA resources">${resourceLinks}</nav>
      ${videoMarkup}
      ${caseStudyMarkup}
      ${serviceMarkup}
      <h2>Still thinking it through?</h2>
      <p>Ask Your Digital Growth Guide™ the question still on your mind. When a human conversation would be useful, Talk to My Office™ and NTA can help sort out the next step.</p>
      <nav aria-label="Question next steps">
        <a href="/growth-guide">Ask Your Digital Growth Guide™</a>
        <a href="/growth-conversation">Talk to My Office™</a>
      </nav>
      <h2>Related questions</h2>
      <nav aria-label="Related small-business questions">${relatedLinks}</nav>
    </article>
  </main>`;
}

function knowledgeQuestionSchemaMarkup(pathname, metadata) {
  const prefix = "/knowledge/questions/";
  if (!pathname.startsWith(prefix)) return "";

  const question = getKnowledgeQuestionBySlug(pathname.slice(prefix.length));
  if (!question || pathname !== getKnowledgeQuestionPath(question)) return "";

  const canonical = metadata.canonical;
  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      "@id": canonical + "#article",
      "headline": question.question,
      "description": question.description,
      "author": {
        "@type": "Person",
        "@id": SITE_ORIGIN + "/#rick-hesse",
        "name": KNOWLEDGE_AUTHOR,
      },
      "publisher": {
        "@type": "Organization",
        "@id": SITE_ORIGIN + "/#organization",
        "name": KNOWLEDGE_PUBLISHER,
      },
      "datePublished": question.publishedDate || question.updatedDate || KNOWLEDGE_QUESTION_LAST_UPDATED,
      "dateModified": question.updatedDate || KNOWLEDGE_QUESTION_LAST_UPDATED,
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": canonical,
      },
      "url": canonical,
    },
    {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "@id": canonical + "#learning-resource",
      "name": question.question,
      "description": question.description,
      "url": canonical,
      "learningResourceType": "Q&A lesson",
      "educationalLevel": "Beginner",
      "isAccessibleForFree": true,
      "inLanguage": "en-US",
      "provider": { "@id": SITE_ORIGIN + "/#organization" },
      "author": { "@id": SITE_ORIGIN + "/#rick-hesse" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": question.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": question.answer,
          },
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": SITE_ORIGIN + "/" },
        { "@type": "ListItem", "position": 2, "name": "Knowledge Library", "item": SITE_ORIGIN + "/knowledge" },
        { "@type": "ListItem", "position": 3, "name": "Small-business questions", "item": SITE_ORIGIN + "/knowledge/questions" },
        { "@type": "ListItem", "position": 4, "name": question.question, "item": canonical },
      ],
    },
  ];

  return schemas
    .map(schema => '<script type="application/ld+json" data-seo-static-question-schema="true">' + JSON.stringify(schema).replace(/</g, "\\u003c") + '</script>')
    .join("\n");
}

function opportunitySchemaMarkup(pathname, metadata) {
  const opportunity = opportunityDataForPath(pathname);
  if (!opportunity) return "";

  const canonical = metadata.canonical;
  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": canonical + "#webpage",
      "url": canonical,
      "name": metadata.title,
      "description": metadata.description,
      "isPartOf": { "@id": SITE_ORIGIN + "/#website" },
      "publisher": { "@id": SITE_ORIGIN + "/#organization" },
      "inLanguage": "en-US",
    },
    {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "@id": canonical + "#learning-resource",
      "name": opportunity.learning.name,
      "description": opportunity.learning.description,
      "url": canonical,
      "learningResourceType": "Guided learning",
      "educationalLevel": "Beginner",
      "isAccessibleForFree": true,
      "inLanguage": "en-US",
      "provider": { "@id": SITE_ORIGIN + "/#organization" },
    },
  ];

  if (opportunity.faqs.length) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": opportunity.faqs.map((faq) => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.answer,
        },
      })),
    });
  }

  return schemas
    .map((schema) => '<script type="application/ld+json">' + JSON.stringify(schema).replace(/</g, "\\u003c") + '</script>')
    .join("\n");
}

function connectedLearningStaticBody(pathname) {
  const page = pathname.replace(/\/+$/, "");
  if (!["/knowledge", "/ai-video-marketing"].includes(page)) return "";
  const library = page === "/knowledge";
  const items = library
    ? READ_WATCH_TOPICS.map(topic => '<li><h2>' + escapeHtml(topic.title) + '</h2><a href="' + escapeHtml(topic.href) + '">Read the lesson</a> · <a href="' + escapeHtml(videoWatchPath(topic.video)) + '">Watch the related video: ' + escapeHtml(topic.video.title) + '</a></li>').join("\n")
    : VIDEO_WORK_EXAMPLES.map(example => '<li><h2>' + escapeHtml(example.video.title) + '</h2><p>' + escapeHtml(example.note) + '</p><a href="/learning-center/videos/' + escapeHtml(example.videoId) + '">Watch here</a> · <a href="https://www.youtube.com/watch?v=' + escapeHtml(example.videoId) + '">Watch on YouTube</a></li>').join("\n");
  return '<main data-prerendered="true" class="seo-shell"><article>' +
    (library ? '<p class="seo-kicker">NTA Knowledge Library · Authority System</p><h1>The approved public knowledge source behind the NTA Authority System.</h1><p class="speakable">The NTA Knowledge Library turns Rick Hesse\'s experience, lessons, questions, videos, and working observations into connected knowledge that can be learned from, reused, verified, and carried into real business work.</p><h2>How the knowledge connects</h2><p>Questions lead to deeper lessons. Practical AI turns approved knowledge into understandable guidance. AI Search Visibility gives search and AI systems trustworthy source material. The Digital Growth Office carries that knowledge into approved work, tracking, results, and retained evidence. Your Digital Growth Guide helps people enter the system conversationally.</p>' : '<h1>Help people see what your business does.</h1><p>Selected public examples of NTA video work: business profiles, brand messages, and educational conversations.</p>') +
    '<ul>' + items + '</ul><nav aria-label="Read or watch"><a href="/knowledge">Knowledge Library</a> · <a href="/knowledge/questions">Business Questions</a> · <a href="/practical-ai-for-small-business">Practical AI</a> · <a href="/ai-seo">AI Search Visibility</a> · <a href="/operating-system">Digital Growth Office</a> · <a href="/growth-guide">Your Digital Growth Guide</a> · <a href="/learning-center/videos">Video Gallery</a> · <a href="/growth-show">Growth Show</a></nav></article></main>';
}

function videoGalleryStaticBody(pathname) {
  if (pathname.replace(/\/+$/, "") !== "/learning-center/videos") return "";
  const links = VERIFIED_VIDEO_SELECTION.map(video => {
    const reading = readingForVideo(video.youtubeId);
    const watch = getVideoWatchById(video.youtubeId);
    return '<li>' + (watch ? '<a href="' + escapeHtml(watch.path) + '">' + escapeHtml(video.title) + '</a>' : escapeHtml(video.title)) +
      ' · <a href="https://www.youtube.com/watch?v=' + escapeHtml(video.youtubeId) + '">YouTube</a>' +
      (reading ? ' · <a href="' + escapeHtml(reading.href) + '">Read the related lesson: ' + escapeHtml(reading.title) + '</a>' : '') + '</li>';
  }).join("\n");
  return '<main data-prerendered="true" class="seo-shell"><article>' +
    '<p class="seo-kicker">Watch. Learn. See the work.</p><h1>NTA Video Gallery</h1>' +
    '<p>Business ideas, practical AI, and stories told through video. Explore the NTA Growth Show and a selection of our work. Watch here or continue on YouTube.</p>' +
    '<p><a href="' + NTA_YOUTUBE_CHANNEL_URL + '/videos">Visit our YouTube channel</a> · <a href="/growth-show">Explore the Growth Show</a></p>' +
    '<p>Prefer to read? <a href="/knowledge">Explore the Knowledge Library</a>.</p>' +
    '<h2>Selected NTA videos</h2><ul>' + links + '</ul>' +
    '<h2>Help people see what you do.</h2><p><a href="/ai-video-marketing">Explore NTA video services</a></p>' +
    '</article></main>';
}

function videoWatchStaticBody(pathname) {
  const video = getVideoWatchByPath(pathname);
  if (!video) return "";
  const parent = video.category === 'Growth Show' ? '/growth-show' : '/learning-center/videos';
  return '<main data-prerendered="true" class="seo-shell"><article>' +
    '<p class="seo-kicker">' + escapeHtml(video.category) + '</p>' +
    '<h1>' + escapeHtml(video.title) + '</h1><p>' + escapeHtml(video.description) + '</p>' +
    '<iframe title="' + escapeHtml(video.title) + '" src="' + escapeHtml(video.embedUrl) + '" width="640" height="360" allowfullscreen></iframe>' +
    '<p><a href="' + escapeHtml(video.youtubeUrl) + '">Watch on YouTube</a></p>' +
    (video.reading ? '<p><a href="' + escapeHtml(video.reading.href) + '">Read the related lesson: ' + escapeHtml(video.reading.title) + '</a></p>' : '') +
    (video.relatedUrl ? '<p><a href="' + escapeHtml(video.relatedUrl) + '">Explore the related NTA story</a></p>' : '') +
    '<p><a href="' + parent + '">Explore more NTA videos</a></p></article></main>';
}

function videoSchemaMarkup(pathname) {
  const episode = SEED_GROWTH_SHOW_EPISODES.find(e => e.status === 'Published' && pathname === '/growth-show/' + e.slug);
  const watchVideo = getVideoWatchByPath(pathname);
  const videoSchema = episode ? {
    '@context': 'https://schema.org', '@type': 'VideoObject',
    name: episode.title, description: episode.summary,
    thumbnailUrl: resolveYouTubeThumbnail(episode.youtube_video_id, episode.thumbnail_url),
    uploadDate: getVideoPublicationTimestamp(episode.youtube_video_id),
    embedUrl: 'https://www.youtube-nocookie.com/embed/' + episode.youtube_video_id + '?rel=0',
    url: SITE_ORIGIN + pathname,
  } : videoSchemaFor(watchVideo);

  if (!videoSchema) return '';
  const schemas = [videoSchema];
  const isEducational = Boolean(episode || watchVideo?.reading);
  if (isEducational) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'LearningResource',
      '@id': SITE_ORIGIN + pathname + '#learning-resource',
      name: episode?.title || watchVideo.title,
      description: episode?.summary || watchVideo.description,
      url: SITE_ORIGIN + pathname,
      learningResourceType: episode ? 'Educational video episode' : 'Educational video',
      educationalLevel: 'Beginner',
      isAccessibleForFree: true,
      inLanguage: 'en-US',
      provider: { '@id': SITE_ORIGIN + '/#organization' },
      author: { '@id': SITE_ORIGIN + '/#rick-hesse' },
    });
  }

  return schemas.map((schema) =>
    '<script type="application/ld+json" data-seo-static-video-schema="true">' + JSON.stringify(schema).replace(/</g, '\\u003c') + '</script>'
  ).join('\n');
}

function bookStaticBody(pathname) {
  if (pathname === '/books') {
    const links = BOOK_PAGES.map(book =>
      '<li><h2><a href="' + escapeHtml(book.path) + '">' + escapeHtml(book.title) + '</a></h2><p>' + escapeHtml(book.description) + '</p></li>'
    ).join('');
    return '<main data-prerendered="true" class="seo-shell"><article><p class="seo-kicker">NTA books</p>' +
      '<h1>Free Practical Business Books for Small-Business Owners</h1>' +
      '<p>Free books by Rick Hesse connect business foundations, practical AI, and real business experience.</p><ul>' + links + '</ul>' +
      '<p><a href="/knowledge">Explore the NTA Knowledge Library</a></p></article></main>';
  }
  const book = getBookByPath(pathname);
  if (!book) return "";
  return '<main data-prerendered="true" class="seo-shell"><article><p class="seo-kicker">An NTA business guide</p>' +
    '<h1>' + escapeHtml(book.title) + '</h1><p>By Rick Hesse</p><p>' + escapeHtml(book.description) + '</p>' +
    '<img src="' + escapeHtml(book.image) + '" alt="' + escapeHtml(book.title) + ' cover by Rick Hesse" width="320" />' +
    '<p>Request this free book on this page to access the PDF.</p>' +
    '<p><a href="' + escapeHtml(book.companionPath) + '">Explore the companion book: ' + escapeHtml(book.companionTitle) + '</a></p>' +
    '<p><a href="/books">See all NTA books</a> · <a href="/knowledge">Explore related lessons</a></p></article></main>';
}

function bookSchemaMarkup(pathname) {
  const book = getBookByPath(pathname);
  const schema = bookSchemaFor(book);
  if (!schema) return '';
  const schemas = [schema];
  if (book.path !== '/practical-ai-for-small-business') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'LearningResource',
      '@id': SITE_ORIGIN + book.path + '#learning-resource',
      name: book.title,
      description: book.description,
      url: SITE_ORIGIN + book.path,
      learningResourceType: 'Book and practical guide',
      educationalLevel: 'Beginner',
      isAccessibleForFree: true,
      inLanguage: 'en-US',
      provider: { '@id': SITE_ORIGIN + '/#organization' },
      author: { '@id': SITE_ORIGIN + '/#rick-hesse', name: 'Rick Hesse' },
    });
  }
  return schemas.map((item) => '<script type="application/ld+json" data-seo-static-book-schema="true">' +
    JSON.stringify(item).replace(/</g, '\\u003c') + '</script>').join('\n');
}

function publishedClientWorkHtml(includeCaseLink = false) {
  const example = APPLIANCE_OUTLET_CASE;
  return '<section data-static-client-work="true">' +
    '<h2>' + escapeHtml(example.clientName) + ': published work</h2>' +
    '<p>Website update published ' + escapeHtml(example.workDateLabel) + '.</p>' +
    '<h3>The need</h3><p>' + escapeHtml(example.need) + '</p>' +
    '<h3>The work</h3><p>' + escapeHtml(example.work) + '</p>' +
    '<h3>What you can see</h3><p>' + escapeHtml(example.observed) + '</p>' +
    '<p>' + escapeHtml(example.resultLimit) + '</p>' +
    (includeCaseLink ? '<p><a href="' + escapeHtml(example.path) + '">See the client example</a></p>' : '') +
    '<p><a href="' + escapeHtml(example.videoUrl) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(example.videoLabel) + '</a> · ' +
    '<a href="' + escapeHtml(example.websiteUrl) + '" target="_blank" rel="noopener noreferrer">Visit the client’s public website</a></p>' +
    '<p>' + escapeHtml(example.videoContext) + '</p></section>';
}

function caseStudySchemaMarkup(pathname, metadata) {
  const cases = {
    '/case-studies/appliance-outlet': {
      headline: APPLIANCE_OUTLET_CASE.headline,
      description: APPLIANCE_OUTLET_CASE.description,
      datePublished: APPLIANCE_OUTLET_CASE.publishedDate,
      dateModified: APPLIANCE_OUTLET_CASE.modifiedDate,
      learning: false,
    },
    '/case-studies/how-nta-became-a-digital-growth-office': {
      headline: 'How NTA Became a Digital Growth Office',
      description: "How Rick Hesse organized more than 45 years of business, advertising, sales, and client-service experience into NTA's connected Digital Growth Office.",
      datePublished: '2026-10-20',
      dateModified: '2026-10-29',
      learning: true,
    },
  };
  const item = cases[pathname];
  if (!item || metadata.noIndex) return '';
  const canonical = metadata.canonical;
  const schemas = [{
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': canonical + '#article',
    headline: item.headline,
    description: item.description,
    url: canonical,
    mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
    author: { '@type': 'Person', '@id': SITE_ORIGIN + '/#rick-hesse', name: 'Rick Hesse' },
    publisher: { '@id': SITE_ORIGIN + '/#organization' },
    datePublished: item.datePublished,
    dateModified: item.dateModified,
  }];
  if (item.learning) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'LearningResource',
      '@id': canonical + '#learning-resource',
      name: item.headline,
      description: item.description,
      url: canonical,
      learningResourceType: 'Case study',
      educationalLevel: 'Beginner',
      isAccessibleForFree: true,
      inLanguage: 'en-US',
      provider: { '@id': SITE_ORIGIN + '/#organization' },
      author: { '@id': SITE_ORIGIN + '/#rick-hesse', name: 'Rick Hesse' },
    });
  }
  return schemas.map((schema) => '<script type="application/ld+json" data-seo-static-case-study="true">' + JSON.stringify(schema).replace(/</g, '\\u003c') + '</script>').join('\n');
}

const SERVICE_PAGE_CONTENT = {
  '/growth-system': {
    heading: 'What is a Digital Growth Office for a small business?',
    answer: 'A Digital Growth Office is a connected way to capture what the business knows, understand what customers and employees are experiencing, decide what deserves attention, use AI where it genuinely helps, and keep the work moving without losing human judgment.',
    serviceName: 'Digital Growth Office',
    serviceType: 'Connected business growth and practical AI system for small business',
    audience: 'Small-business owners and owner-led teams',
  },
  '/operating-system': {
    heading: 'What is an NTA Digital Growth Office?',
    answer: 'The NTA Digital Growth Office connects business knowledge, customer relationships, visibility, content, projects, approvals, reporting, and practical AI so the owner can see what matters and keep human judgment in control.',
    serviceName: 'NTA Digital Growth Office',
    serviceType: 'Practical AI and connected digital growth system for small business',
    audience: 'Small-business owners and owner-led teams',
  },
  '/ai-marketing-platform': {
    heading: 'How can AI actually help my business?',
    answer: 'AI can help a small business capture knowledge, organize information, prepare follow-up, draft approved content, find patterns, and reduce repeated work. It is most useful when it supports a clear business need and people remain responsible for judgment and decisions.',
    serviceName: 'Practical AI Guidance for Small Business',
    serviceType: 'Practical AI education and implementation guidance for small business',
    audience: 'Small-business owners and owner-led teams',
  },
  '/ai-seo': {
    heading: 'Can people find your business when they ask AI?',
    answer: 'AI Search Visibility, sometimes called GEO or Generative Engine Optimization, helps search engines and AI answer systems understand what a business does, what it knows, and when its information may be useful. NTA strengthens clear business facts, direct answers, trustworthy evidence, crawler-ready pages, structured data, and repeatable measurement without promising a particular ranking or AI citation.',
    serviceName: 'AI Search Visibility and GEO Guidance',
    serviceType: 'AI search visibility, GEO, SEO, and digital authority guidance for small business',
    areaServed: () => serviceAreaSchema(),
    audience: 'Small-business owners and local service businesses',
  },
  '/ai-websites': {
    heading: 'What should a useful business website actually do?',
    answer: 'A useful website helps people understand the business, answers real questions, builds confidence, and gives someone a sensible next step. It should also help the business learn instead of sitting online unchanged.',
    serviceName: 'Business Website Improvement and Rebuild Guidance',
    serviceType: 'Website improvement, rebuild, and connected customer-experience guidance for small business',
    audience: 'Small-business owners, retailers, restaurants, and service businesses',
  },
  '/ai-social-media': {
    heading: 'What should a small business post on social media?',
    answer: 'Start with what the business already knows. Customer questions, employee knowledge, approved offers, useful explanations, and the work already happening are stronger source material than inventing posts just to fill a calendar.',
    serviceName: 'Social Media Content and Communication Guidance',
    serviceType: 'Social media content planning and connected business communication for small business',
    audience: 'Small-business owners and local businesses',
  },
  '/ai-advertising': {
    heading: 'What should happen before you spend more on digital advertising?',
    answer: 'Clarify the audience, the message, the destination, the budget, and what result would make the campaign useful. AI and platform automation can assist with bidding, targeting, reporting, and creative preparation, but they do not replace the business decisions behind the campaign.',
    serviceName: 'Digital Advertising Planning and Management',
    serviceType: 'Digital advertising strategy, campaign planning, and management for small business',
    audience: 'Small-business owners and local or regional businesses',
  },
  '/ai-video-marketing': {
    heading: 'What should a business video do?',
    answer: 'Help someone understand one useful thing about the business. A video can explain a service, introduce the people behind it, answer a customer question, or show how the work happens. Start with the message, then choose the format.',
    serviceName: 'Business Video Production and Storytelling',
    serviceType: 'Business video production, educational video, and brand storytelling for small business',
    audience: 'Small-business owners and local businesses',
  },
  '/back-office-solutions': {
    heading: 'What is making the work harder than it needs to be?',
    answer: 'The useful clues are usually in the everyday work: what gets written down, retyped, forgotten, searched for, handed off, or explained again. Follow those handoffs before deciding that new software is the answer.',
    serviceName: 'Back-Office Workflow and Operations Guidance',
    serviceType: 'Back-office workflow, process, and business-operations improvement for small business',
    audience: 'Small-business owners and owner-led teams',
  },
  '/streaming-tv-advertising': {
    heading: 'Should a small business use streaming TV advertising?',
    answer: 'Maybe. Streaming TV can create reach, but it belongs in the plan only when the audience, message, destination, budget, and follow-up make sense together. The Digital Growth Roadmap determines whether it belongs now, later, or not at all.',
    serviceName: 'Streaming TV and Connected TV Advertising Guidance',
    serviceType: 'Streaming TV and connected TV advertising planning for small business',
    audience: 'Small-business owners and local or regional businesses',
  },
};

const AUTHORITY_PAGE_CONTENT = {
  '/about': {
    kicker: 'About New Tech Advertising',
    heading: 'More than 45 years of business experience. Practical AI that keeps the owner in authority.',
    answer: 'Rick Hesse built New Tech Advertising from decades of hands-on business, advertising, sales, technology, and client-service experience. AI did not replace that experience; it gave NTA another way to capture, organize, and use it while keeping human judgment in charge.',
  },
  '/services': {
    kicker: 'Solutions built around your business',
    heading: 'Solve the right problem before adding another tool.',
    answer: 'NTA starts with what is happening in the business: customers cannot find you, buying feels harder than it should, information gets lost, customer relationships fade, or too much work depends on the owner. We listen before recommending a tool, campaign, or package.',
  },
  '/growth-system': {
    kicker: 'Digital Growth Office',
    heading: 'What is a Digital Growth Office for a small business?',
    answer: 'A Digital Growth Office is a connected way to capture what the business knows, understand what customers and employees are experiencing, decide what deserves attention, use AI where it genuinely helps, and keep the work moving without losing human judgment.',
  },
  '/industries': {
    kicker: 'Industry doorways',
    heading: 'Every industry is different. The starting point is the business.',
    answer: 'NTA does not begin with a preset industry package. We begin with the people, customers, knowledge, systems, and goals already inside the business, then build a practical Digital Growth Roadmap.',
  },
  '/learning-center': {
    kicker: 'NTA Learning Center',
    heading: 'Learn practical AI and business growth from connected lessons.',
    answer: 'The NTA Learning Center connects business foundations, practical AI, visibility, trust, relationships, and growth systems so small-business owners can understand the ideas before deciding what to change.',
  },
  '/operating-system': {
    kicker: 'NTA Digital Growth Office · Authority System',
    heading: 'Where useful knowledge becomes connected business action.',
    answer: 'The Digital Growth Office is the operational center of the NTA Authority System. It connects business knowledge, customer relationships, visibility, content, projects, approvals, tracking, reporting, and practical AI so the owner can see what matters, act on approved priorities, retain what was learned, and keep human judgment in control.',
  },
  '/work-with-nta': {
    kicker: 'Work with New Tech Advertising',
    heading: 'What happens when you work with NTA?',
    answer: 'Start with a free, 30-minute conversation with Rick about one business problem. Identify a useful next step, then agree on scope, responsibilities and price before paid work begins. NTA learns how the business works and builds useful improvements with the owner and team.',
  },
  '/growth-show': {
    kicker: 'The NTA Growth Show',
    heading: 'Watch the show. Listen to the podcast. Continue the idea.',
    answer: 'The NTA Growth Show turns practical business conversations into connected learning. Each episode can lead into related Knowledge Library lessons, Journal material, books, and useful next steps instead of ending as a stand-alone video.',
  },
  '/growth-guide': {
    kicker: 'Your Digital Growth Guide',
    heading: 'Start with the question, frustration, or opportunity on your mind.',
    answer: 'Begin with your business question. Open it as an editable draft in Your Digital Growth Guide, then choose Send when you are ready. You can also read an existing answer or contact Rick directly.',
  },
  '/growth-conversation': {
    kicker: 'NTA Growth Conversation',
    heading: 'A free guided starting point for understanding what your business needs next.',
    answer: 'The Growth Conversation asks about the business’s current focus, online presence, and 12-month goal, then organizes that starting information so NTA can confirm what it heard and discuss a practical next step.',
  },
  '/free-audit': {
    kicker: 'Free Business Gap Audit',
    heading: 'See what’s holding your business back, in a free written audit.',
    answer: 'Share your website and email address. NTA reviews what customers can see publicly (your website, how easy you are to reach, and your public social pages) and emails a short written Business Gap Audit: what is working, three practical opportunities, and quick wins you can act on yourself. Email is required for a reply; phone is optional. It is free, with no call required and no obligation. It is based only on public information and prepared with help from AI, so it is a first look, not a full investigation. A deeper paid diagnostic is separate, with scope and price agreed before paid work begins.',
  },
  '/why-nta': {
    kicker: 'Why NTA',
    heading: 'Why does NTA start with the business before the technology?',
    answer: 'Because a tool is only useful when it serves a real purpose. NTA begins with the people, the work, the customer, the knowledge already inside the business, and the result the owner is trying to achieve before recommending AI, automation, websites, advertising, or software.',
  },
  '/our-story': {
    kicker: 'The NTA story',
    heading: 'From marketing agency to practical AI education and a Digital Growth Office.',
    answer: 'New Tech Advertising shifted from leading with disconnected marketing services to teaching first, understanding the business before prescribing solutions, and connecting discovery, learning, planning, client work, and practical AI into one system.',
  },
  '/case-studies': {
    kicker: 'Real work. Honest lessons.',
    heading: 'NTA case studies explain the work without hiding what is unfinished.',
    answer: 'NTA case studies describe the business situation, what was done, what changed, what remains unfinished, and what another owner can learn. They are evidence pages, not promises that every client will receive the same result.',
  },
  '/case-studies/appliance-outlet': {
    kicker: 'Active client · Case study in progress',
    heading: APPLIANCE_OUTLET_CASE.headline,
    answer: APPLIANCE_OUTLET_CASE.description,
  },
  '/case-studies/how-nta-became-a-digital-growth-office': {
    kicker: 'NTA’s own case study',
    heading: 'How NTA Became a Digital Growth Office',
    answer: 'Rick Hesse organized decades of business, advertising, sales, client-service, success, failure, and hands-on learning into a public Knowledge Library, guided discovery, a Growth Roadmap, educational media, and a private Digital Growth Office.',
  },
  '/business-planning-guide': {
    kicker: 'Free AI Business Planning Guide',
    heading: 'Use AI to help think through a business idea without giving up your judgment.',
    answer: 'The NTA Business Planning Guide helps people explore a business idea through guided questions grounded in Rick Hesse’s business experience. AI supports the conversation and organization; the person remains responsible for the decisions.',
  },
  '/ai-visibility-basics': {
    kicker: 'AI Visibility Basics',
    heading: 'What helps search engines and AI answer systems understand a small business?',
    answer: 'Clear business facts, useful source content, machine-readable structure, consistent public information, and trustworthy outside evidence can make a business easier to understand and cite. No single schema block, page, review, or directory guarantees an AI mention or recommendation.',
  },
  '/point-of-view': {
    kicker: 'The NTA Point of View',
    heading: 'Practical principles from business experience, not technology hype.',
    answer: 'The NTA Point of View connects Rick Hesse’s lived business experience with practical AI, trust, customer relationships, business knowledge, and connected growth. The purpose is to explain how NTA thinks before asking an owner to buy anything.',
  },
  '/canon': {
    kicker: 'The Rick Hesse Canon',
    heading: 'Decades of business knowledge, organized and connected.',
    answer: 'The NTA canon brings together published articles, lessons, case studies, and curated reading journeys so the ideas behind New Tech Advertising have a public source of truth instead of living only in conversations or sales material.',
  },
  '/canon/collection/nta-principles': {
    kicker: 'NTA Principles',
    heading: 'A connected collection of the principles behind NTA.',
    answer: 'The NTA Principles collection organizes Rick Hesse’s recurring ideas about understanding before spending, trust before pressure, business knowledge, human judgment, practical AI, and connected growth.',
  },
  '/canon/the-work-you-dont-see-why-setup-matters': {
    kicker: 'NTA Point of View',
    heading: 'The work you do not see is often what makes a useful system possible.',
    answer: 'Discovery, setup, permissions, source information, testing, connections, and review are part of the work behind a system that eventually feels simple to the business owner. Good setup reduces avoidable confusion later.',
  },
  '/journal': {
    kicker: 'The NTA Journal',
    heading: 'Complete editions of NTA’s weekly practical business publication.',
    answer: 'The NTA Journal preserves Rick Hesse’s current lessons, observations, and work in a readable archive connected to the Knowledge Library, Growth Show, books, and other NTA teaching.',
  },
};

function authorityPageStaticBody(pathname) {
  const item = AUTHORITY_PAGE_CONTENT[pathname];
  if (!item) return '';
  return '<main data-prerendered="true" class="seo-shell"><article>' +
    '<p class="seo-kicker">' + escapeHtml(item.kicker) + '</p>' +
    '<h1>' + escapeHtml(item.heading) + '</h1>' +
    '<p class="speakable">' + escapeHtml(item.answer) + '</p>' +
    (pathname === APPLIANCE_OUTLET_CASE.path ? publishedClientWorkHtml() : '') +
    '<h2>Continue with NTA</h2><nav aria-label="Related NTA resources"><a href="/knowledge">Knowledge Library</a><a href="/growth-system">Digital Growth Office</a><a href="/start">Start a Growth Conversation</a></nav>' +
    '</article></main>';
}

function aiContentStaticBody(pathname, metadata) {
  if (pathname.startsWith('/knowledge/questions/')) return '';
  const content = contentByCanonical.get(metadata.canonical);
  if (!content || !['LearningResource', 'LearningCollection'].includes(content.contentType)) return '';

  if (content.contentType === 'LearningCollection') {
    const lessons = Array.isArray(content.lessons) ? content.lessons : [];
    return '<main data-prerendered="true" class="seo-shell"><article>' +
      '<p class="seo-kicker">NTA Knowledge Library</p><h1>' + escapeHtml(content.title || metadata.title) + '</h1>' +
      '<p>' + escapeHtml(content.description || metadata.description) + '</p>' +
      (content.author ? '<p>By ' + escapeHtml(content.author) + '</p>' : '') +
      (content.lastModified ? '<p>Updated ' + escapeHtml(content.lastModified) + '</p>' : '') +
      (lessons.length ? '<h2>Lessons in this collection</h2><ul>' + lessons.map(lesson => '<li><a href="' + escapeHtml(cleanPath(lesson.canonicalUrl)) + '">' + escapeHtml(lesson.title) + '</a></li>').join('') + '</ul>' : '') +
      '<nav aria-label="Knowledge Library links"><a href="/knowledge">Knowledge Library</a><a href="/growth-system">Digital Growth Office</a></nav></article></main>';
  }

  return '<main data-prerendered="true" class="seo-shell"><article>' +
    '<p class="seo-kicker">NTA Knowledge Library</p><h1>' + escapeHtml(content.title || metadata.title) + '</h1>' +
    '<p class="speakable">' + escapeHtml(content.description || metadata.description) + '</p>' +
    (content.author ? '<p>By ' + escapeHtml(content.author) + '</p>' : '') +
    (content.lastModified ? '<p>Updated ' + escapeHtml(content.lastModified) + '</p>' : '') +
    '<h2>Why this matters</h2><p>This lesson is part of NTA’s practical business and AI education. The full page keeps the deeper teaching, examples, and related learning connected to the same source idea.</p>' +
    '<nav aria-label="Knowledge Library links"><a href="/knowledge">Knowledge Library</a><a href="/growth-system">Digital Growth Office</a></nav></article></main>';
}

function getFoundOfferStaticMarkup() {
  const offer = GET_FOUND_OFFER;
  return '<section id="' + escapeHtml(offer.id) + '" data-static-offer="true"><h2>' + escapeHtml(offer.name) + '</h2><p>' + escapeHtml(offer.summary) + '</p>' +
    '<h3>' + escapeHtml(offer.scopeHeading) + '</h3><ul>' + offer.scope.map(item => '<li>' + escapeHtml(item) + '</li>').join('') + '</ul>' +
    '<p><strong>Price: ' + escapeHtml(offer.price) + '.</strong> ' + escapeHtml(offer.priceNote) + '</p>' +
    '<p><strong>' + escapeHtml(FOUNDING_CLIENT_RATE.label) + ':</strong> ' + escapeHtml(FOUNDING_CLIENT_RATE.text) + '</p>' +
    '<h3>' + escapeHtml(offer.afterHeading) + '</h3><p>' + escapeHtml(offer.after) + '</p>' +
    '<h3>' + escapeHtml(offer.proofHeading) + '</h3>' + offer.proof.map(item => '<p>' + escapeHtml(item) + '</p>').join('') +
    '<nav aria-label="Get Found setup"><a href="' + escapeHtml(offer.cta.href) + '">' + escapeHtml(offer.cta.label) + '</a><a href="' + escapeHtml(offer.phone.href) + '">' + escapeHtml(offer.phone.label) + '</a><a href="' + escapeHtml(offer.proofLink.href) + '">' + escapeHtml(offer.proofLink.label) + '</a></nav></section>';
}

function servicePageStaticBody(pathname) {
  const item = SERVICE_PAGE_CONTENT[pathname];
  if (!item) return '';
  return '<main data-prerendered="true" class="seo-shell"><article><p class="seo-kicker">New Tech Advertising · Digital Growth Office</p>' +
    '<h1>' + escapeHtml(item.heading) + '</h1><p class="speakable">' + escapeHtml(item.answer) + '</p>' +
    (pathname === '/ai-seo' ? getFoundOfferStaticMarkup() : '') +
    '<h2>Start with the business need</h2><p>NTA begins by understanding the people, customers, knowledge, systems, goals, and work already inside the business. Technology and advertising are chosen only when they serve that larger need.</p>' +
    '<nav aria-label="Related NTA resources"><a href="/start">Start a Growth Conversation</a><a href="/growth-system">Digital Growth Office</a><a href="/knowledge">Knowledge Library</a></nav></article></main>';
}

function servicePageSchemaMarkup(pathname, metadata) {
  const item = SERVICE_PAGE_CONTENT[pathname];
  if (!item || metadata.noIndex) return '';
  const canonical = metadata.canonical;
  const schemas = [{
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': canonical + '#service',
    name: item.serviceName,
    serviceType: item.serviceType,
    description: metadata.description,
    url: canonical,
    provider: { '@id': SITE_ORIGIN + '/#organization' },
    areaServed: item.areaServed ? item.areaServed() : 'United States',
    audience: { '@type': 'Audience', audienceType: item.audience },
  }, {
    '@context': 'https://schema.org',
    '@type': 'LearningResource',
    '@id': canonical + '#learning-resource',
    name: item.heading,
    description: item.answer,
    url: canonical,
    learningResourceType: 'Practical guide',
    educationalLevel: 'Beginner',
    isAccessibleForFree: true,
    inLanguage: 'en-US',
    provider: { '@id': SITE_ORIGIN + '/#organization' },
    author: { '@id': SITE_ORIGIN + '/#rick-hesse', name: 'Rick Hesse' },
  }];
  return schemas.map((schema) => '<script type="application/ld+json" data-seo-static-service="true">' + JSON.stringify(schema).replace(/</g, '\\u003c') + '</script>').join('\n');
}

// Service pages whose visible wording lives in a src/data file (Dec 14, 2026).
// Service + FAQPage schema use the same FAQ text the page shows.
const DATA_SERVICE_PAGES = {
  "/ada-website-compliance": {
    page: ADA_PAGE,
    serviceName: "Website Accessibility Review and Improvements",
    serviceType: "Website accessibility (ADA / WCAG) review, repair, and retesting for small business",
    areaServed: () => "United States",
    audience: "Small-business owners and organizations with public websites",
  },
  "/google-business-profile": {
    page: GBP_PAGE,
    serviceName: "Google Business Profile Setup and Cleanup",
    serviceType: "Google Business Profile setup, verification help, cleanup, and local listing consistency for small business",
    areaServed: () => serviceAreaSchema(),
    audience: "Small-business owners and local service businesses",
  },
};

function dataServicePageSchemaMarkup(pathname, metadata) {
  const item = DATA_SERVICE_PAGES[pathname];
  if (!item || metadata.noIndex) return '';
  const canonical = metadata.canonical;
  const schemas = [{
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': canonical + '#service',
    name: item.serviceName,
    serviceType: item.serviceType,
    description: metadata.description,
    url: canonical,
    provider: { '@id': SITE_ORIGIN + '/#organization' },
    areaServed: item.areaServed(),
    audience: { '@type': 'Audience', audienceType: item.audience },
  }, {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': canonical + '#faq',
    mainEntity: item.page.faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  }];
  return schemas.map((schema) => '<script type="application/ld+json" data-seo-static-service="true">' + JSON.stringify(schema).replace(/</g, '\\u003c') + '</script>').join('\n');
}

// Free January 2027 workshop: Event + FAQPage schema from the page's own data.
// The Meet link is deliberately left out of public HTML.
function workshopSchemaMarkup(pathname, metadata) {
  if (pathname !== '/get-found-workshop' || metadata.noIndex) return '';
  const canonical = metadata.canonical;
  const schemas = [{
    '@context': 'https://schema.org',
    '@type': 'Event',
    '@id': canonical + '#event',
    name: WORKSHOP.title + ': ' + WORKSHOP.subtitle,
    description: WORKSHOP.answer,
    startDate: WORKSHOP.startIso,
    endDate: WORKSHOP.endIso,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OnlineEventAttendanceMode',
    location: { '@type': 'VirtualLocation', url: canonical },
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', availability: 'https://schema.org/InStock', url: canonical },
    organizer: { '@id': SITE_ORIGIN + '/#organization' },
    performer: { '@type': 'Person', '@id': SITE_ORIGIN + '/#rick-hesse', name: 'Rick Hesse' },
    url: canonical,
  }, {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': canonical + '#faq',
    mainEntity: WORKSHOP.faqs.map(faq => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })),
  }];
  return schemas.map((schema) => '<script type="application/ld+json" data-seo-static-event="true">' + JSON.stringify(schema).replace(/</g, '\\u003c') + '</script>').join('\n');
}

function localServiceStaticBody(pathname) {
  const page = getLocalServicePage(pathname);
  if (!page) return '';
  const links = items => '<ul>' + items.map(item => '<li>' + (item.href ? '<a href="' + escapeHtml(item.href) + '"><strong>' + escapeHtml(item.name) + '</strong></a>' : '<strong>' + escapeHtml(item.name) + '</strong>') + ': ' + escapeHtml(item.text) + '</li>').join('') + '</ul>';
  const townLinks = page.townLinks?.length ? '<ul>' + page.townLinks.map(town => '<li><a href="' + escapeHtml(town.href) + '">' + escapeHtml(town.label) + '</a></li>').join('') + '</ul>' : '';
  return '<main data-prerendered="true" class="seo-shell"><article data-static-local-service="true">' +
    '<p class="seo-kicker">' + escapeHtml(page.kicker) + '</p>' +
    '<h1>' + escapeHtml(page.heading) + '</h1>' +
    page.intro.map((paragraph, index) => '<p' + (index === 0 ? ' class="speakable"' : '') + '>' + escapeHtml(paragraph) + '</p>').join('') +
    '<nav aria-label="Contact NTA"><a href="/free-audit">Get my free Business Gap Audit</a><a href="tel:6414208816">Call or text 641-420-8816</a></nav>' +
    '<h2>' + escapeHtml(page.servicesHeading) + '</h2>' + links(page.services) +
    '<h2>' + escapeHtml(page.workHeading) + '</h2>' + links(page.work) +
    '<h2>' + escapeHtml(page.areaHeading) + '</h2><p>' + escapeHtml(page.areaText) + '</p>' +
    '<p><a href="' + escapeHtml(page.areaLink.href) + '">' + escapeHtml(page.areaLink.label) + '</a></p>' + townLinks +
    '<h2>Common questions</h2>' + page.faqs.map(faq => '<h3>' + escapeHtml(faq.question) + '</h3><p>' + escapeHtml(faq.answer) + '</p>').join('') +
    '<h2>Start with a free written audit.</h2><p>Share your website and email. You’ll get a short written Business Gap Audit: what’s working, three practical opportunities, and quick wins you can act on yourself. No call required. If paid work would help later, the scope and price are agreed before it begins.</p>' +
    '<nav aria-label="Next steps"><a href="/free-audit">Get my free Business Gap Audit</a><a href="/contact">Talk with Rick</a></nav>' +
    '</article></main>';
}

function contractorPageStaticBody(pathname) {
  const page = CONTRACTOR_MARKETING_PAGE;
  if (pathname !== page.path) return '';
  const links = items => '<ul>' + items.map(item => '<li><a href="' + escapeHtml(item.href) + '"><strong>' + escapeHtml(item.name) + '</strong></a>: ' + escapeHtml(item.text) + '</li>').join('') + '</ul>';
  return '<main data-prerendered="true" class="seo-shell"><article data-static-contractor-page="true">' +
    '<p class="seo-kicker">' + escapeHtml(page.kicker) + '</p>' +
    '<h1>' + escapeHtml(page.heading) + '</h1>' +
    '<p>' + escapeHtml(page.question) + '</p>' +
    page.intro.map((paragraph, index) => '<p' + (index === 0 ? ' class="speakable"' : '') + '>' + escapeHtml(paragraph) + '</p>').join('') +
    '<nav aria-label="Contact NTA"><a href="/free-audit">Get my free Business Gap Audit</a><a href="tel:6414208816">Call or text 641-420-8816</a></nav>' +
    '<h2>' + escapeHtml(page.proofHeading) + '</h2>' + links(page.proof) +
    '<h2>' + escapeHtml(page.checksHeading) + '</h2><ul>' + page.checks.map(check => '<li>' + escapeHtml(check) + '</li>').join('') + '</ul>' +
    '<h2>' + escapeHtml(page.servicesHeading) + '</h2>' + links(page.services) +
    '<h2>' + escapeHtml(page.teachHeading) + '</h2>' + page.teach.map(item => '<h3>' + escapeHtml(item.title) + '</h3><p>' + escapeHtml(item.text) + '</p>').join('') +
    '<h2>Common questions</h2>' + page.faqs.map(faq => '<h3>' + escapeHtml(faq.question) + '</h3><p>' + escapeHtml(faq.answer) + '</p>').join('') +
    '<nav aria-label="Next steps"><a href="/free-audit">Get my free Business Gap Audit</a><a href="/contact">Talk with Rick</a></nav>' +
    '</article></main>';
}

function contractorPageSchemaMarkup(pathname, metadata) {
  const page = CONTRACTOR_MARKETING_PAGE;
  if (pathname !== page.path || metadata.noIndex) return '';
  const canonical = metadata.canonical;
  const schemas = [{
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': canonical + '#service',
    name: page.heading,
    serviceType: 'Marketing, websites and Google visibility for HVAC, plumbing and trades contractors',
    description: metadata.description,
    url: canonical,
    provider: { '@id': SITE_ORIGIN + '/#organization' },
    areaServed: serviceAreaSchema(),
    audience: { '@type': 'Audience', audienceType: 'HVAC, plumbing and trades contractors' },
  }, {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': canonical + '#faq',
    mainEntity: page.faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  }];
  return schemas.map((schema) => '<script type="application/ld+json" data-seo-static-contractor-page="true">' + JSON.stringify(schema).replace(/</g, '\\u003c') + '</script>').join('\n');
}

function localServiceSchemaMarkup(pathname, metadata) {
  const page = getLocalServicePage(pathname);
  if (!page || metadata.noIndex) return '';
  const canonical = metadata.canonical;
  const schemas = [{
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': canonical + '#service',
    name: page.heading,
    serviceType: 'Small-business websites, local marketing and practical AI',
    description: metadata.description,
    url: canonical,
    provider: { '@id': SITE_ORIGIN + '/#organization' },
    areaServed: serviceAreaSchema(),
    audience: { '@type': 'Audience', audienceType: 'Small-business owners' },
  }, {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': canonical + '#faq',
    mainEntity: page.faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  }];
  return schemas.map((schema) => '<script type="application/ld+json" data-seo-static-local-service="true">' + JSON.stringify(schema).replace(/</g, '\\u003c') + '</script>').join('\n');
}

function accessibilityStaticBody(pathname) {
  const content = {
    '/accessible-websites': {
      heading: 'Websites More People Can Use',
      intro: 'We help identify and fix barriers that make a website difficult to use. Accessibility takes testing, content work, and continued attention as the site changes.',
      details: 'A useful review checks keyboard navigation, visible focus, zoom, headings, images, forms, videos, and documents. WCAG 2.2 AA is a practical benchmark; automated scans cannot verify every task.',
    },
    '/ada-website-compliance': {
      heading: 'Make Your Website Easier for People to Use',
      intro: 'People should be able to learn about your business and contact you with a keyboard, screen reader, zoom, or other assistive technology.',
      details: 'Combine automated checks with hands-on testing, fix barriers on important pages and tasks, and retest. A badge, overlay, or quick score cannot establish legal compliance.',
    },
    '/web-accessibility-trust': {
      heading: 'Web Accessibility: The Foundation of Digital Trust',
      intro: 'Web accessibility means making information and tasks usable by people with different abilities and devices.',
      details: 'Clear headings and links, text alternatives, accessible forms, and keyboard support help visitors. They can also help search systems interpret content, without guaranteeing rankings or AI recommendations.',
    },
    '/accessibility': {
      heading: 'Accessibility at New Tech Advertising',
      intro: 'We want people to be able to use this public website, learn from its resources, and contact us in a way that works for them. We use WCAG 2.2 AA as a practical benchmark while we improve the site.',
      details: 'We are reviewing navigation, forms, zoom, contrast, images, video captions, and downloadable documents. The two free book PDFs need further document accessibility review; caption accuracy has not been verified across the video catalog. Please ask for help or an alternative format.',
    },
  }[pathname];
  if (!content) return '';
  return '<main id="main-content" data-prerendered="true" class="seo-shell"><article>' +
    '<p class="seo-kicker">New Tech Advertising</p><h1>' + escapeHtml(content.heading) + '</h1>' +
    '<p>' + escapeHtml(content.intro) + '</p><h2>How we approach accessibility</h2><p>' + escapeHtml(content.details) + '</p>' +
    '<p><a href="/contact">Contact NTA about an accessibility barrier or review</a></p>' +
    '<nav aria-label="Accessibility links"><a href="/accessibility">Accessibility &amp; Help</a><a href="/ada-website-compliance">Website accessibility reviews</a><a href="/">Home</a></nav>' +
    '</article></main>';
}

function approvedLessonInline(text) {
  return escapeHtml(text)
    .replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+|\/[^)\s]+)\)/g, (_match, label, href) => '<a href="' + href + '">' + label + '</a>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
}

function approvedLessonMarkup(markdown) {
  return String(markdown || "").trim().split(/\n\s*\n/).map(block => {
    const lines = block.trim().split("\n");
    if (lines.length === 1 && /^###? /.test(lines[0])) {
      const sourceAnchor = ['## Sources and further reading', '## Source note'].includes(lines[0]) ? ' id="lesson-sources"' : '';
      return "<h2" + sourceAnchor + ">" + approvedLessonInline(lines[0].replace(/^###? /, "")) + "</h2>";
    }
    if (lines.every(line => /^- /.test(line))) {
      return "<ul>" + lines.map(line => "<li>" + approvedLessonInline(line.slice(2)) + "</li>").join("") + "</ul>";
    }
    return "<p>" + approvedLessonInline(lines.join(" ")) + "</p>";
  }).join("\n");
}

function approvedLessonStaticBody(pathname) {
  const approvedPaths = {
    "/knowledge/ai-foundations/i-did-the-work-why-wasnt-anyone-finding-me": ["ai-foundations", "i-did-the-work-why-wasnt-anyone-finding-me"],
    "/knowledge/ai-foundations/google-was-looking-at-the-wrong-page": ["ai-foundations", "google-was-looking-at-the-wrong-page"],
    "/knowledge/ai-foundations/google-had-my-business-in-the-wrong-city": ["ai-foundations", "google-had-my-business-in-the-wrong-city"],
    "/knowledge/ai-foundations/the-person-behind-the-ai-matters": ["ai-foundations", "the-person-behind-the-ai-matters"],
    "/knowledge/ai-foundations/from-ideas-to-finished-work": ["ai-foundations", "from-ideas-to-finished-work"],
    "/knowledge/ai-foundations/is-using-ai-cheating": ["ai-foundations", "is-using-ai-cheating"],
    "/knowledge/truth-about-business-growth/show-me-before-you-sell-me": ["truth-about-business-growth", "show-me-before-you-sell-me"],
    "/knowledge/ai-foundations/how-do-you-put-ai-to-work-in-a-real-business": ["ai-foundations", "how-do-you-put-ai-to-work-in-a-real-business"],
    "/knowledge/truth-about-business-growth/business-owners-are-tired-of-being-sold": ["truth-about-business-growth", "business-owners-are-tired-of-being-sold"]
  };
  const identity = approvedPaths[pathname];
  if (!identity) return "";
  const [collectionSlug, lessonSlug] = identity;
  const collection = collectionsOrder.find(item => item.slug === collectionSlug);
  const lesson = collection?.lessons.find(item => item.slug === lessonSlug);
  if (!lesson) throw new Error("Approved lesson is missing from the curriculum");
  return '<main data-prerendered="true" class="seo-shell"><article>' +
    '<p class="seo-kicker">NTA Knowledge Library · ' + escapeHtml(collection.title) + '</p>' +
    '<h1>' + escapeHtml(lesson.title) + '</h1>' +
    '<p>' + escapeHtml(lesson.description) + '</p>' +
    approvedLessonMarkup(lesson.content) +
    (collection.lessons.length > 1 ? '<h2>More in ' + escapeHtml(collection.title) + '</h2><ul>' + collection.lessons.filter(item => item.slug !== lesson.slug).slice(0, 6).map(item => '<li><a href="/knowledge/' + escapeHtml(collectionSlug) + '/' + escapeHtml(item.slug) + '">' + escapeHtml(item.title) + '</a></li>').join('') + '</ul>' : '') +
    '<nav aria-label="Related NTA resources"><a href="/knowledge/' + escapeHtml(collectionSlug) + '">' + escapeHtml(collection.title) + '</a><a href="/knowledge">Knowledge Library</a></nav>' +
    '</article></main>';
}

function snapshotInline(text, links) {
  let html = escapeHtml(text);
  for (const [href, label] of links || []) {
    const safeLabel = escapeHtml(label);
    const at = html.indexOf(safeLabel);
    if (at < 0 || !/^(\/|https:\/\/)/.test(href)) continue;
    html = html.slice(0, at) + '<a href="' + escapeHtml(href) + '">' + safeLabel + '</a>' + html.slice(at + safeLabel.length);
  }
  return html;
}

// Pages with a reviewed, hand-built crawler version keep it; the captured content is
// added beneath it (see withSnapshotDetail) instead of replacing it.
const CURATED_STATIC_ROUTES = new Set(["/contact", "/free-audit", "/case-studies/appliance-outlet"]);

function snapshotBlocksHtml(blocks, demoteH1) {
  const parts = [];
  let list = [];
  const flush = () => { if (list.length) { parts.push("<ul>" + list.join("") + "</ul>"); list = []; } };
  let hasH1 = false;
  for (const [tag, text, links] of blocks) {
    if (tag === "li") { list.push("<li>" + snapshotInline(text, links) + "</li>"); continue; }
    flush();
    let level = tag;
    if (tag === "h1") { if (hasH1 || demoteH1) level = "h2"; hasH1 = true; }
    if (tag === "dt" || tag === "dd" || tag === "figcaption") level = "p";
    parts.push("<" + level + ">" + snapshotInline(text, links) + "</" + level + ">");
  }
  flush();
  return { html: parts.join("\n"), hasH1: hasH1 && !demoteH1 };
}

function withSnapshotDetail(pathname, body) {
  const blocks = PAGE_SNAPSHOTS[pathname];
  if (!CURATED_STATIC_ROUTES.has(pathname) || !Array.isArray(blocks) || !blocks.length || !body) return body;
  const at = body.lastIndexOf("</article>");
  if (at < 0) return body;
  return body.slice(0, at) + '<section aria-label="More on this page">' + snapshotBlocksHtml(blocks, true).html + "</section>" + body.slice(at);
}

function snapshotStaticBody(pathname, metadata) {
  const blocks = PAGE_SNAPSHOTS[pathname];
  if (CURATED_STATIC_ROUTES.has(pathname) || !Array.isArray(blocks) || !blocks.length) return "";
  const { html, hasH1 } = snapshotBlocksHtml(blocks, false);
  const parts = [html];
  const heading = hasH1 ? "" : "<h1>" + escapeHtml(String(metadata.title || "").replace(/\s+\|\s+.*$/, "")) + "</h1>";
  return '<main data-prerendered="true" class="seo-shell"><article>' + heading + parts.join("\n") +
    '<nav aria-label="Related NTA resources"><a href="/">Home</a><a href="/knowledge">Knowledge Library</a><a href="/free-audit">Free Business Gap Audit</a><a href="/contact">Contact NTA</a></nav>' +
    '</article></main>';
}

// Every curriculum lesson: crawlers, AI answer systems and no-JavaScript readers get
// the complete lesson Rick wrote (from src/data), not a one-line summary. The six
// lessons above keep their reviewed markup; this covers all the others.
function curriculumLessonMarkup(markdown) {
  return String(markdown || "").trim().split(/\n\s*\n/).map(block => {
    const lines = block.trim().split("\n").map(line => line.trim()).filter(Boolean);
    if (!lines.length) return "";
    if (lines.length === 1 && /^#{1,6} /.test(lines[0])) return "<h2>" + approvedLessonInline(lines[0].replace(/^#{1,6} /, "")) + "</h2>";
    if (lines.every(line => /^> ?/.test(line))) return "<blockquote><p>" + approvedLessonInline(lines.map(line => line.replace(/^> ?/, "")).join(" ")) + "</p></blockquote>";
    if (lines.every(line => /^[-*•] /.test(line))) return "<ul>" + lines.map(line => "<li>" + approvedLessonInline(line.replace(/^[-*•] /, "")) + "</li>").join("") + "</ul>";
    if (lines.every(line => /^\d+[.)] /.test(line))) return "<ol>" + lines.map(line => "<li>" + approvedLessonInline(line.replace(/^\d+[.)] /, "")) + "</li>").join("") + "</ol>";
    if (/^#{1,6} /.test(lines[0])) return "<h2>" + approvedLessonInline(lines[0].replace(/^#{1,6} /, "")) + "</h2>" + curriculumLessonMarkup(lines.slice(1).join("\n"));
    if (/^---+$/.test(lines.join(""))) return "";
    return "<p>" + approvedLessonInline(lines.join(" ")) + "</p>";
  }).join("\n");
}

// Lessons that live outside the main curriculum but are public Knowledge Library pages.
const STANDALONE_LESSONS = {
  "/knowledge/ai-humanity/ai-is-a-mirror-not-a-god": () => ({
    collection: { slug: "ai-humanity", title: "AI and Humanity", lessons: [] },
    lesson: {
      slug: "ai-is-a-mirror-not-a-god", title: "AI Is a Mirror, Not a God", content: AI_MIRROR_ARTICLE_CONTENT,
      description: "AI did not appear from somewhere outside humanity. We created it from our accumulated knowledge, which means it reflects both our wisdom and our brokenness.",
    },
  }),
};

function curriculumLessonIdentity(pathname) {
  if (STANDALONE_LESSONS[pathname]) return STANDALONE_LESSONS[pathname]();
  const match = String(pathname).match(/^\/knowledge\/([^/]+)\/([^/]+)$/);
  if (!match || match[1] === "questions") return null;
  const collection = collectionsOrder.find(item => item.slug === match[1]);
  const lesson = collection?.lessons.find(item => item.slug === match[2]);
  return lesson && typeof lesson.content === "string" && lesson.content.trim() ? { collection, lesson } : null;
}

function curriculumLessonStaticBody(pathname, metadata) {
  const identity = curriculumLessonIdentity(pathname);
  if (!identity) return "";
  const { collection, lesson } = identity;
  const entry = contentByCanonical.get(metadata.canonical) || {};
  const lessonPath = slug => "/knowledge/" + collection.slug + "/" + slug;
  const neighbor = slug => collection.lessons.find(item => item.slug === slug);
  const previous = neighbor(lesson.previousLessonSlug), next = neighbor(lesson.nextLessonSlug);
  const related = collection.lessons.filter(item => item.slug !== lesson.slug).slice(0, 6);
  return '<main data-prerendered="true" class="seo-shell"><article>' +
    '<nav aria-label="Breadcrumb"><a href="/">Home</a> › <a href="/knowledge">Knowledge Library</a> › <a href="/knowledge/' + escapeHtml(collection.slug) + '">' + escapeHtml(collection.title) + '</a></nav>' +
    '<p class="seo-kicker">NTA Knowledge Library · ' + escapeHtml(collection.title) + '</p>' +
    '<h1>' + escapeHtml(lesson.title) + '</h1>' +
    '<p class="speakable">' + escapeHtml(lesson.description || entry.description || metadata.description) + '</p>' +
    '<p>By ' + escapeHtml(entry.author || "Rick Hesse") + (entry.lastModified ? ' · Updated <time datetime="' + escapeHtml(entry.lastModified) + '">' + escapeHtml(entry.lastModified) + '</time>' : '') + (lesson.readingTime ? ' · ' + escapeHtml(lesson.readingTime) : '') + '</p>' +
    curriculumLessonMarkup(lesson.content) +
    (lesson.takeaway ? '<h2>Key takeaway</h2><p>' + approvedLessonInline(lesson.takeaway) + '</p>' : '') +
    '<nav aria-label="Lesson navigation">' +
    (previous ? '<a href="' + escapeHtml(lessonPath(previous.slug)) + '">Previous lesson: ' + escapeHtml(previous.title) + '</a>' : '') +
    (next ? '<a href="' + escapeHtml(lessonPath(next.slug)) + '">Next lesson: ' + escapeHtml(next.title) + '</a>' : '') + '</nav>' +
    (related.length ? '<h2>More in ' + escapeHtml(collection.title) + '</h2><ul>' + related.map(item => '<li><a href="' + escapeHtml(lessonPath(item.slug)) + '">' + escapeHtml(item.title) + '</a></li>').join('') + '</ul>' : '') +
    '<nav aria-label="Related NTA resources"><a href="/knowledge/' + escapeHtml(collection.slug) + '">' + escapeHtml(collection.title) + '</a><a href="/knowledge">Knowledge Library</a><a href="/knowledge/questions">Small-business questions</a></nav>' +
    '</article></main>';
}

// The Point of View reading journey: crawlers and no-JavaScript readers get the
// whole article and the path to the next one, not a generic placeholder.
function povMarkup(markdown) {
  return String(markdown || "").trim().split(/\n\s*\n/).map(block => {
    const lines = block.trim().split("\n");
    if (lines.length === 1 && /^#{1,4} /.test(lines[0])) {
      return "<h2>" + approvedLessonInline(lines[0].replace(/^#{1,4} /, "")) + "</h2>";
    }
    if (lines.every(line => /^> ?/.test(line))) {
      return "<blockquote><p>" + approvedLessonInline(lines.map(line => line.replace(/^> ?/, "")).join(" ")) + "</p></blockquote>";
    }
    if (lines.every(line => /^[-*] /.test(line))) {
      return "<ul>" + lines.map(line => "<li>" + approvedLessonInline(line.slice(2)) + "</li>").join("") + "</ul>";
    }
    return "<p>" + approvedLessonInline(lines.join(" ")) + "</p>";
  }).join("\n");
}

function povStaticBody(pathname) {
  const list = '<ol>' + pointOfViewArticles.map(a => '<li><a href="/point-of-view/' + escapeHtml(a.slug) + '">' + escapeHtml(a.title) + '</a> — ' + escapeHtml(a.questionAnswered) + '</li>').join('') + '</ol>';
  if (pathname === '/point-of-view') {
    const item = AUTHORITY_PAGE_CONTENT['/point-of-view'];
    return '<main data-prerendered="true" class="seo-shell"><article>' +
      '<p class="seo-kicker">' + escapeHtml(item.kicker) + '</p>' +
      '<h1>The NTA Point of View</h1>' +
      '<p class="speakable">' + escapeHtml(item.answer) + '</p>' +
      '<h2>Six Articles, Best Read in Order</h2>' + list +
      '<h2>Continue with NTA</h2><nav aria-label="Related NTA resources"><a href="/knowledge">Knowledge Library</a><a href="/business-score">Take the Business Score</a><a href="/growth-conversation">Start a Growth Conversation</a></nav>' +
      '</article></main>';
  }
  const index = pointOfViewArticles.findIndex(a => pathname === '/point-of-view/' + a.slug);
  if (index < 0) return '';
  const article = pointOfViewArticles[index];
  const next = pointOfViewArticles[index + 1];
  return '<main data-prerendered="true" class="seo-shell"><article>' +
    '<p class="seo-kicker">The NTA Point of View · Article ' + article.order + ' of ' + pointOfViewArticles.length + '</p>' +
    '<h1>' + escapeHtml(article.title) + '</h1>' +
    '<p class="speakable">' + escapeHtml(article.subtitle) + ' ' + escapeHtml(article.questionAnswered) + '</p>' +
    povMarkup(article.content) +
    (article.fullVersionPath ? '<p><a href="' + escapeHtml(article.fullVersionPath) + '">Read the full-length version</a></p>' : '') +
    '<nav aria-label="Point of View articles">' +
    (next ? '<a href="/point-of-view/' + escapeHtml(next.slug) + '">Up next: ' + escapeHtml(next.title) + '</a>' : '<a href="/knowledge">Keep learning in the Knowledge Library</a>') +
    '<a href="/point-of-view">All six Point of View articles</a></nav>' +
    '</article></main>';
}

function growthShowStaticBody(pathname) {
  const episode = SEED_GROWTH_SHOW_EPISODES.find(e => e.status === 'Published' && pathname === '/growth-show/' + e.slug);
  if (!episode) return '';
  const audio = GROWTH_SHOW_AUDIO[episode.youtube_video_id];
  return '<main data-prerendered="true" class="seo-shell"><article><p class="seo-kicker">The NTA Growth Show</p>' +
    '<h1>' + escapeHtml(episode.title) + '</h1><p>' + escapeHtml(episode.summary) + '</p>' +
    '<iframe title="' + escapeHtml(episode.title) + '" src="https://www.youtube-nocookie.com/embed/' + escapeHtml(episode.youtube_video_id) + '?rel=0" width="640" height="360" allowfullscreen></iframe>' +
    (audio?.audio_status === 'Ready' ? '<audio controls preload="none" src="' + escapeHtml(audio.audio_url) + '"></audio>' : '') +
    (episode.cta_url ? '<p><a href="' + escapeHtml(episode.cta_url) + '">Read the related lesson</a></p>' : '') +
    '<nav aria-label="Learning formats"><a href="/growth-show">Growth Show</a><a href="/podcasts">Podcast Library</a><a href="/knowledge">Knowledge Library</a></nav></article></main>';
}

function podcastStaticBody(pathname) {
  if (pathname !== '/podcasts') return '';
  const episodes = SEED_GROWTH_SHOW_EPISODES.filter(e => GROWTH_SHOW_AUDIO[e.youtube_video_id]?.audio_status === 'Ready');
  return '<main data-prerendered="true" class="seo-shell"><h1>Prefer to listen? Start here.</h1><p>Full audio episodes of the NTA Growth Show with Rick Hesse. Choose an episode, listen here, or explore its related video and reading.</p>' + episodes.map(e => '<article id="' + escapeHtml(e.slug) + '"><h2>' + escapeHtml(e.title) + '</h2><p>' + escapeHtml(e.summary) + '</p><audio controls preload="none" src="' + escapeHtml(GROWTH_SHOW_AUDIO[e.youtube_video_id].audio_url) + '"></audio><p><a href="/growth-show/' + escapeHtml(e.slug) + '#watch">Watch video and explore episode resources</a></p></article>').join('') + '<nav aria-label="Learning formats"><a href="/knowledge">Read lessons</a><a href="/learning-center/videos">Watch videos</a><a href="/books">Explore books</a><a href="/growth-show.xml">Podcast RSS feed</a></nav></main>';
}

// Contact's initial HTML should describe the actual inquiry journey, even
// when a reader cannot run the interactive form. No nonfunctional fake form.
function contactStaticBody(pathname) {
  if (pathname !== '/contact') return '';
  return `<main id="main-content" data-prerendered="true" class="seo-shell">
    <article>
      <p class="seo-kicker">Contact NTA</p>
      <h1>Talk with Rick: call, text, email, or book 30 minutes.</h1>
      <p class="speakable">Tell Rick what you are trying to improve. Choose the easiest way to continue the conversation.</p>
      <h2>Call or text Rick</h2>
      <p><a href="tel:6414208816">641-420-8816</a> · <a href="sms:16414208816">Open a text to this number</a></p>
      <h2>A free, 30-minute conversation with Rick.</h2>
      <p>Start with one business problem and identify a useful next step. We agree on scope, responsibilities and price before paid work begins.</p>
      <h2>Location &amp; Service Areas</h2>
      <p>Based in Mason City, Iowa. Working with businesses across the country, with roots in North Iowa and Southern Minnesota.</p>
      <h2>Ask Rick to follow up</h2>
      <p>Share the question you want help with. Rick will use the information you provide to reply to this request.</p>
      <p>The interactive follow-up form and Your Digital Growth Guide™ require JavaScript. You can also use the call or text links above.</p>
      <nav aria-label="Public site links"><a href="/">Home</a><a href="/knowledge">Knowledge Library</a></nav>
    </article>
  </main>`;
}

function questionDiscoveryStaticMarkup(pathname) {
  const group = QUESTION_DISCOVERY_PAGES.find(item => item.page === pathname);
  if (!group) return '';
  const questions = group.slugs.map(slug => {
    const question = getKnowledgeQuestionBySlug(slug);
    if (!question) throw new Error('Unknown discovery question: ' + slug);
    return question;
  });
  return '<section aria-labelledby="discovery-questions-heading"><h2 id="discovery-questions-heading">'
    + escapeHtml(group.heading) + '</h2><p>' + escapeHtml(group.introduction) + '</p><ul>'
    + questions.map(question => '<li><a href="' + escapeHtml(getKnowledgeQuestionPath(question)) + '">'
      + escapeHtml(question.question) + '</a><p>' + escapeHtml(question.description) + '</p></li>').join('')
    + '</ul></section>';
}

function streamingCampaignStaticMarkup(pathname) {
  if (pathname !== '/streaming-tv-advertising') return '';
  const guide = STREAMING_CAMPAIGN_GUIDE;
  return '<section aria-labelledby="streaming-campaign-guide"><h2 id="streaming-campaign-guide">'
    + escapeHtml(guide.heading) + '</h2><p>' + escapeHtml(guide.introduction) + '</p><ol>'
    + guide.steps.map(step => '<li><h3>' + escapeHtml(step.title) + '</h3><p>' + escapeHtml(step.text) + '</p></li>').join('')
    + '</ol><p>' + escapeHtml(guide.note) + '</p></section>';
}

function serviceQuestionStaticMarkup(pathname) {
  const service = SERVICE_QUESTION_LINKS[pathname];
  if (!service) return '';
  const links = service.questionSlugs
    .map(slug => getKnowledgeQuestionBySlug(slug))
    .filter(Boolean)
    .map(question => '<li><a href="' + escapeHtml(getKnowledgeQuestionPath(question)) + '">' + escapeHtml(question.question) + '</a></li>')
    .join('');
  return links ? '<section data-static-service-questions="true"><h2>Questions owners ask about this</h2><ul>' + links + '</ul></section>' : '';
}

function appendDiscoveryContent(body, pathname) {
  if (ANSWER_FINDER_ENTRY_PAGES.includes(pathname)) {
    const entry = '<p><a href="/knowledge/questions">Find an answer to your business question</a> — search practical answers and lessons in your own words.</p>';
    body = body.replace(/(<h1\b[^>]*>[\s\S]*?<\/h1>)/, '$1' + entry);
  }
  const addition = streamingCampaignStaticMarkup(pathname) + questionDiscoveryStaticMarkup(pathname) + serviceQuestionStaticMarkup(pathname);
  if (!addition) return body;
  const closingTag = body.includes('</article>') ? '</article>' : '</main>';
  const at = body.lastIndexOf(closingTag);
  if (at < 0) throw new Error('No content container for discovery content: ' + pathname);
  return body.slice(0, at) + addition + body.slice(at);
}

function shellMarkup(metadata, pathname) {
  const title = escapeHtml(metadata.title);
  const description = escapeHtml(metadata.description);
  const canonical = escapeHtml(metadata.canonical);
  const heading = escapeHtml(metadata.title.replace(/\s+\|\s+.*$/, ""));
  const body = pathname === '/404'
    ? '<main data-prerendered="true" class="seo-shell"><article><h1>Page not found</h1><p>This address is not part of the public NTA website.</p><nav aria-label="Find an NTA page"><a href="/">Return home</a><a href="/knowledge">Browse the Knowledge Library</a><a href="/contact">Contact NTA</a></nav></article></main>'
    : snapshotStaticBody(pathname, metadata)
    || journalArchiveStaticBody(pathname)
    || povStaticBody(pathname)
    || growthShowStaticBody(pathname)
    || podcastStaticBody(pathname)
    || authorityPageStaticBody(pathname)
    || approvedLessonStaticBody(pathname)
    || curriculumLessonStaticBody(pathname, metadata)
    || aiContentStaticBody(pathname, metadata)
    || localServiceStaticBody(pathname)
    || contractorPageStaticBody(pathname)
    || servicePageStaticBody(pathname)
    || accessibilityStaticBody(pathname)
    || videoWatchStaticBody(pathname)
    || bookStaticBody(pathname)
    || connectedLearningStaticBody(pathname)
    || videoGalleryStaticBody(pathname)
    || homeStaticBody(pathname)
    || contactStaticBody(pathname)
    || lessonCatalogStaticBody(pathname)
    || knowledgeQuestionHubStaticBody(pathname)
    || knowledgeQuestionStaticBody(pathname)
    || journalStaticBody(pathname)
    || opportunityStaticBody(pathname)
    || `<main data-prerendered="true" class="seo-shell">
    <article>
      <p class="seo-kicker">New Tech Advertising</p>
      <h1>${heading}</h1>
      <p class="speakable">${description}</p>
      <h2>Explore this NTA resource</h2>
      <p>This page is part of New Tech Advertising’s public site. Use the page itself for the complete information, examples, forms, or next steps connected to this topic.</p>
      <nav aria-label="Public site links">
        <a href="/">Home</a>
        <a href="/knowledge">Knowledge Library</a>
        <a href="/growth-system">Digital Growth Office</a>
        <a href="/contact">Contact NTA</a>
      </nav>
    </article>
  </main>`;
  return {
    title,
    description,
    canonical,
    robots: metadata.noIndex ? "noindex, nofollow" : "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
    body: appendDiscoveryContent(withSnapshotDetail(pathname, body), pathname),
    pathname,
  };
}

function renderHtml(template, metadata, pathname) {
  const shell = shellMarkup(metadata, pathname);
  let html = template;
  // Preserve one verified image through both static output and client routing.
  html = html.replace(/<meta\b[^>]*(?:property|name)=["'](?:og:image|twitter:image|twitter:card)["'][^>]*>/gi, '');
  html = html.replace(/<title>[\s\S]*?<\/title>/i, "<title>" + shell.title + "</title>");
  html = html.replace(/<meta name="description"[^>]*>/i, '<meta name="description" content="' + shell.description + '" />');
  html = html.replace(/<meta name="robots"[^>]*>/i, "");
  html = html.replace(/<link rel="canonical"[^>]*>/i, '<link rel="canonical" href="' + shell.canonical + '" />');
  const criticalStyles = `<style id="seo-shell-critical">
    body:has(#root > .seo-shell) { margin: 0; min-width: 0; max-width: 100%; background: #020617; overflow-x: hidden; }
    #root:has(> .seo-shell) { min-height: 100vh; max-width: 100%; overflow-x: hidden; }
    .seo-shell { box-sizing: border-box; min-height: 100vh; padding: clamp(1rem, 6vw, 4rem) 1.25rem; display: flex; justify-content: center; background: radial-gradient(ellipse at top right, rgb(37 99 235 / 0.25), transparent 52%), linear-gradient(135deg, #0f172a, #020617); color: #e2e8f0; font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; }
    .seo-shell article { box-sizing: border-box; width: min(100%, 760px); padding: clamp(1.25rem, 4vw, 3rem); border: 1px solid rgb(103 232 249 / 0.2); border-top: 4px solid #22d3ee; border-radius: 1.5rem; background: rgb(15 23 42 / 0.94); box-shadow: 0 20px 50px rgb(2 6 23 / 0.45); }
    .seo-kicker { margin: 0 0 0.75rem; color: #67e8f9; font-size: 0.75rem; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; }
    .seo-shell .seo-lead { margin: 0; color: #f8fafc; font-size: clamp(2rem, 5vw, 3.5rem); font-weight: 700; line-height: 1.08; letter-spacing: -0.03em; }
    .seo-shell h1 { margin: 0; color: #f8fafc; font-size: clamp(2rem, 5vw, 3.5rem); line-height: 1.08; letter-spacing: -0.03em; }
    .seo-shell h1.seo-kicker { margin: 0 0 0.75rem; color: #67e8f9; font-size: 0.75rem; line-height: 1.5; letter-spacing: 0.14em; }
    .seo-shell h2 { margin: 2rem 0 0.5rem; color: #f1f5f9; font-size: 1.25rem; line-height: 1.2; }
    .seo-shell h3 { margin: 1.25rem 0 0.25rem; color: #e2e8f0; font-size: 1.05rem; line-height: 1.3; }
    .seo-shell p { margin: 0.85rem 0; color: #cbd5e1; font-size: 1rem; line-height: 1.7; }
    .seo-shell a { color: #67e8f9; font-weight: 600; text-decoration: underline; text-underline-offset: 3px; }
    .seo-shell nav { display: flex; flex-wrap: wrap; gap: 0.6rem 1rem; margin-top: 0.75rem; }
    .seo-shell nav a { font-size: 0.95rem; }
    .journal-static article { max-width: 760px; }
    .journal-static nav:first-child { margin: 0 0 2rem; }
    .journal-static-subtitle { color: #cbd5e1; font-size: 1.15rem; }
    .journal-static-byline { color: #94a3b8; font-size: 0.9rem; }
    .journal-static-intro { margin: 2rem 0; padding: 1.25rem; border-left: 3px solid #22d3ee; background: rgb(8 47 73 / 0.35); }
    .journal-static-section, .journal-static-card, .journal-static-closing { margin: 1.5rem 0; padding: 1.25rem; border: 1px solid rgb(148 163 184 / 0.18); border-radius: 1rem; background: rgb(15 23 42 / 0.65); }
    .journal-static-section h2, .journal-static-card h2 { margin-top: 0; }
    .journal-static ul { margin: 0.85rem 0; padding-left: 1.35rem; color: #cbd5e1; line-height: 1.7; }
    .journal-static li { margin: 0.45rem 0; }
    @media (max-width: 640px) {
      .seo-shell { padding: 1rem; }
      .seo-shell article { border-radius: 1rem; }
    }
  </style>`;
  const pageSchemas = pageSchemaMarkup(
    opportunitySchemaMarkup(pathname, metadata) + knowledgeQuestionSchemaMarkup(pathname, metadata) +
    aiContentSchemaMarkup(pathname, metadata) + videoSchemaMarkup(pathname) + bookSchemaMarkup(pathname) +
    caseStudySchemaMarkup(pathname, metadata) + servicePageSchemaMarkup(pathname, metadata) +
    localServiceSchemaMarkup(pathname, metadata) + contractorPageSchemaMarkup(pathname, metadata) +
    dataServicePageSchemaMarkup(pathname, metadata) + workshopSchemaMarkup(pathname, metadata),
    metadata.canonical
  );
  html = html.replace("</head>", criticalStyles + pageSchemas + '<meta property="og:image" content="' + NTA_SOCIAL_IMAGE_URL + '" />\n    <meta name="twitter:image" content="' + NTA_SOCIAL_IMAGE_URL + '" />\n    <meta name="twitter:card" content="summary_large_image" />\n    <meta name="robots" content="' + shell.robots + '" />\n    <meta property="og:title" content="' + shell.title + '" />\n    <meta property="og:description" content="' + shell.description + '" />\n    <meta property="og:url" content="' + shell.canonical + '" />\n  </head>');
  if (pathname === '/404') {
    html = html.replace('</head>', '<meta name="prerender-status-code" content="404" />\n</head>');
  }
  html = html.replace('<div id="root"></div>', '<div id="root">' + shell.body + '</div>');
  return html;
}

function getSitemapPaths() {
  const xml = fs.readFileSync(sourceSitemap, "utf8");
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map(match => cleanPath(match[1]))
    .filter((value, index, values) => values.indexOf(value) === index);
}

// These URLs must never be added to the public sitemap, but they still need
// deterministic server-rendered SEO directives. Base44 serves the root SPA
// shell for unknown paths, which can otherwise expose the homepage's indexable
// metadata until JavaScript runs. Pre-rendering these cleanup URLs gives
// crawlers the correct canonical/noindex instruction in the first HTML response.
const LEGACY_SEARCH_CLEANUP_PATHS = [
  "/services/ai-managed-marketing",
  "/services/ai-marketing-systems",
  "/SocialMediaContentSystem",
  "/social-media",
  "/CommunityPartnerProgram",
  "/getStarted",
  "/TheHiddenCostOfOutdatedMarketing",
  "/SocialMediaRochesterMN",
  "/book-a-call",
  "/home",
  "/Home",
  "/HomePage",
  "/index.html",
  "/insights",
  "/Insights",
  "/business-journey",
  "/restaurant-social-media",
  "/ContractorMarketingNorthIowa",
  "/SmallBusinessMarketingNorthIowa",
  "/ContentQueue",
  "/contentqueue",
  "/SiteMap",
  "/site-map",
  "/AdminAILab",
  // Top-level private route families also need a clean-URL fallback shell
  // with noindex metadata before the client-side redirect runs.
  "/portal",
  "/workspace",
  "/agency",
  "/admin",
  "/admin/meshy",
  "/client",
  "/ops",
  "/sales",
  "/reseller",
  "/dashboard",
  "/crm",
  "/leads",
  "/content-command",
  "/content-center",
  "/billing",
  "/settings",
  "/executive-dashboard",
  "/nta",
  "/Login",
  "/login",
];

const LEGACY_COMPONENT_DIRECTORIES = [
  path.join(root, "src", "pages"),
  path.join(root, "src", "legacy-page-components"),
];

function collectLegacyComponentPaths(directory) {
  if (!fs.existsSync(directory)) return [];

  const paths = [];
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const entryPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      paths.push(...collectLegacyComponentPaths(entryPath));
      continue;
    }

    if (!entry.isFile() || /\.(?:jsx?|tsx?)$/.test(entry.name) === false) continue;

    const pageKey = entry.name.replace(/\.(?:jsx?|tsx?)$/, "");
    if (pageKey && pageKey.toLowerCase() !== "index") {
      paths.push("/" + pageKey);
    }
  }

  return paths;
}

function getLegacyComponentPaths() {
  // Search engines historically discovered both PascalCase component keys and
  // lower-case versions of them. Render a deterministic cleanup file for both
  // spellings so either form receives noindex metadata before JavaScript runs.
  return [...new Set(
    LEGACY_COMPONENT_DIRECTORIES
      .flatMap(collectLegacyComponentPaths)
      .flatMap(pathname => [pathname, pathname.toLowerCase()])
  )];
}

// Static aliases are real URLs in the public router, but they are not all
// intentional search destinations. Include them in the generated cleanup set
// so an alias outside the curated sitemap cannot fall back to generic,
// indexable SPA metadata before the client router runs. Dynamic aliases with
// parameters are handled by their concrete sitemap or cleanup paths.
function getStaticPublicAliasPaths() {
  const routesFile = path.join(root, "src", "config", "publicRoutes.js");
  if (!fs.existsSync(routesFile)) return [];

  const source = fs.readFileSync(routesFile, "utf8");
  return [...source.matchAll(/alias[(]['"]([^'"]+)['"]/g)]
    .map(match => match[1])
    .filter(pathname => pathname && !pathname.includes(":"));
}

function getContentByCanonical() {
  if (!fs.existsSync(sourceAiSitemap)) return new Map();
  const data = JSON.parse(fs.readFileSync(sourceAiSitemap, "utf8"));
  const entries = [
    ...(data.publicPages || []),
    ...(data.knowledgeCollections || []),
    ...(data.knowledgeCollections || []).flatMap(collection => collection.lessons || [])
  ];
  return new Map(entries.filter(entry => entry.canonicalUrl).map(entry => [entry.canonicalUrl, entry]));
}

let contentByCanonical = new Map();
function routeMetadata(pathname) {
  const journalMetadata = JOURNAL_METADATA_BY_PATH.get(pathname);
  if (journalMetadata) return journalMetadata;

  const metadata = getSeoMetadata(pathname);
  const content = contentByCanonical.get(metadata.canonical);
  return content && content.description
    ? { ...metadata, description: content.description }
    : metadata;
}

function aiContentSchemaMarkup(pathname, metadata) {
  if (metadata.noIndex || pathname.startsWith('/knowledge/questions/')) return '';
  const content = contentByCanonical.get(metadata.canonical);
  if (!content) return '';

  const canonical = metadata.canonical;
  const schemas = [];

  if (content.contentType === 'LearningResource') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'LearningResource',
      '@id': canonical + '#learning-resource',
      name: content.title || metadata.title,
      description: content.description || metadata.description,
      url: canonical,
      learningResourceType: 'Lesson',
      educationalLevel: 'Beginner',
      isAccessibleForFree: true,
      inLanguage: 'en-US',
      provider: { '@id': SITE_ORIGIN + '/#organization' },
      ...(content.author ? { author: { '@type': 'Person', '@id': SITE_ORIGIN + '/#rick-hesse', name: content.author } } : {}),
      ...(content.lastModified ? { dateModified: content.lastModified } : {}),
    });

    if (pathname.startsWith('/knowledge/')) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'Article',
        '@id': canonical + '#article',
        headline: content.title || metadata.title,
        description: content.description || metadata.description,
        url: canonical,
        mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
        publisher: { '@id': SITE_ORIGIN + '/#organization' },
        ...(content.author ? { author: { '@type': 'Person', '@id': SITE_ORIGIN + '/#rick-hesse', name: content.author } } : {}),
        ...(content.lastModified ? { dateModified: content.lastModified } : {}),
      });
    }
  }

  if (content.contentType === 'LearningCollection') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      '@id': canonical + '#collection',
      name: content.title || metadata.title,
      description: content.description || metadata.description,
      url: canonical,
      publisher: { '@id': SITE_ORIGIN + '/#organization' },
      ...(content.author ? { author: { '@type': 'Person', '@id': SITE_ORIGIN + '/#rick-hesse', name: content.author } } : {}),
      ...(content.lastModified ? { dateModified: content.lastModified } : {}),
      ...(Array.isArray(content.lessons) && content.lessons.length ? {
        hasPart: content.lessons.map((lesson) => ({
          '@type': 'LearningResource',
          name: lesson.title,
          url: lesson.canonicalUrl,
        }))
      } : {}),
    });
  }

  if (pathname.startsWith('/knowledge/') && ['LearningResource', 'LearningCollection'].includes(content.contentType)) {
    const [, collectionSlug, lessonSlug] = pathname.split('/').slice(1);
    const collection = collectionsOrder.find(item => item.slug === collectionSlug);
    const items = [
      { name: 'Home', item: SITE_ORIGIN + '/' },
      { name: 'Knowledge Library', item: SITE_ORIGIN + '/knowledge' },
      ...(collection ? [{ name: collection.title, item: SITE_ORIGIN + '/knowledge/' + collection.slug }]
        : collectionSlug ? [{ name: (lessonSlug ? contentByCanonical.get(SITE_ORIGIN + '/knowledge/' + collectionSlug)?.title : content.title) || collectionSlug.replace(/-/g, ' '), item: SITE_ORIGIN + '/knowledge/' + collectionSlug }] : []),
      ...(lessonSlug ? [{ name: content.title || metadata.title, item: canonical }] : []),
    ];
    if (items.length > 2) schemas.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: items.map((entry, index) => ({ '@type': 'ListItem', position: index + 1, name: entry.name, item: entry.item })),
    });
  }

  return schemas
    .map((schema) => '<script type="application/ld+json" data-seo-static-ai-content="true">' + JSON.stringify(schema).replace(/</g, '\\u003c') + '</script>')
    .join('\n');
}

function getPrerenderMetadata(pathname, publicPathSet) {
  const metadata = routeMetadata(pathname);
  const canonicalPath = cleanPath(metadata.canonical);

  // Only URLs explicitly listed in the public sitemap stay indexable. An
  // alias can point at an indexable canonical, but its own cleanup response
  // must still carry noindex before the client-side redirect runs.
  if (metadata.noIndex || !publicPathSet.has(pathname) || !publicPathSet.has(canonicalPath)) {
    return { ...metadata, noIndex: true };
  }

  return metadata;
}

// Keep existing video sitemap entries tied to the same verified source as JSON-LD.
function syncVideoPublicationDates() {
  const xml = fs.readFileSync(sourceSitemap, 'utf8').replace(/<video:video>[\s\S]*?<\/video:video>/g, block => {
    const id = block.match(/<video:player_loc>[^<]*\/embed\/([A-Za-z0-9_-]+)/)?.[1];
    if (!id) throw new Error('Video sitemap entry has no YouTube ID');
    const tag = '<video:publication_date>' + getVideoPublicationTimestamp(id) + '</video:publication_date>';
    let updated = /<video:publication_date>/.test(block)
      ? block.replace(/<video:publication_date>[^<]*<\/video:publication_date>/, tag)
      : block.replace('</video:video>', '  ' + tag + '\n    </video:video>');
    const thumbnailTag = updated.match(/<video:thumbnail_loc>([^<]*)<\/video:thumbnail_loc>/);
    const previousThumbnail = thumbnailTag?.[1]?.trim() || '';
    const thumbnail = resolveYouTubeThumbnail(id, previousThumbnail);
    // Preserve already escaped valid XML. Repair absent/invalid thumbnails.
    if (!thumbnailTag || thumbnail !== previousThumbnail) {
      const replacement = '<video:thumbnail_loc>' + escapeHtml(thumbnail) + '</video:thumbnail_loc>';
      updated = thumbnailTag
        ? updated.replace(thumbnailTag[0], replacement)
        : updated.replace('</video:video>', '  ' + replacement + '\n    </video:video>');
    }
    return updated;
  });
  fs.writeFileSync(sourceSitemap, xml);
}

// These entries changed in this release. Keep other editorial dates and the
// original video publication timestamps intact.
function syncSearchRecoveryDates() {
  const changed = new Map([
    ...SEARCH_RECOVERY_CHANGED_PAGES.map(pathname => [pathname, SEARCH_RECOVERY_CONTENT_DATE]),
    ...ANSWER_FINDER_CHANGED_PAGES.map(pathname => [pathname, ANSWER_FINDER_CONTENT_DATE]),
    ...['/about', '/contact', '/growth-guide', '/work-with-nta'].map(pathname => [pathname, '2026-12-06']),
    // Homepage heading, FAQ and service-area update.
    ['/', '2026-12-07'],
    // Get Found setup offer added to the AI Search Visibility page.
    ['/ai-seo', '2026-12-07'],
    // HVAC page rebuilt as HVAC and contractor marketing with client proof.
    ['/hvac-marketing-north-iowa', '2026-12-07'],
  ]);
  const seen = new Set();
  const xml = fs.readFileSync(sourceSitemap, 'utf8').replace(/<url>[\s\S]*?<\/url>/g, block => {
    const loc = block.match(/<loc>([^<]+)<\/loc>/)?.[1];
    if (!loc) return block;
    const pathname = cleanPath(loc);
    if (!changed.has(pathname)) return block;
    seen.add(pathname);
    const tag = '<lastmod>' + changed.get(pathname) + '</lastmod>';
    return /<lastmod>/.test(block)
      ? block.replace(/<lastmod>[^<]*<\/lastmod>/, tag)
      : block.replace('</loc>', '</loc>\n    ' + tag);
  });
  for (const pathname of changed.keys()) {
    if (!seen.has(pathname)) throw new Error('Changed page missing from public sitemap: ' + pathname);
  }
  fs.writeFileSync(sourceSitemap, xml);
  const manifest = JSON.parse(fs.readFileSync(sourceAiSitemap, 'utf8'));
  for (const page of manifest.publicPages || []) {
    if (page.canonicalUrl && changed.has(cleanPath(page.canonicalUrl))) page.lastModified = changed.get(cleanPath(page.canonicalUrl));
  }
  fs.writeFileSync(sourceAiSitemap, JSON.stringify(manifest, null, 2) + '\n');
}

syncKnowledgeIndexes();
syncJournalIssueRoutes();
syncVideoPublicationDates();
// A published native episode must not depend on hand-editing the sitemap to
// receive initial HTML. Preserve existing entries and add only public records.
{
  let xml = fs.readFileSync(sourceSitemap, 'utf8');
  for (const episode of SEED_GROWTH_SHOW_EPISODES.filter(item => item.status === 'Published')) {
    const route = '/growth-show/' + episode.slug;
    if (getSeoMetadata(route).noIndex) throw new Error('Published episode is not public: ' + route);
    if (!xml.includes('<loc>' + SITE_ORIGIN + route + '</loc>')) {
      const entry = renderSitemapUrl(route, getVideoPublicationTimestamp(episode.youtube_video_id), 'monthly', '0.7');
      xml = xml.replace('</urlset>', entry + '\n</urlset>');
    }
  }
  xml = xml.replace(/<url>[\s\S]*?<\/url>/g, block => {
    if (block.includes('<video:video>')) return block;
    const episode = SEED_GROWTH_SHOW_EPISODES.find(item => item.status === 'Published'
      && block.includes('<loc>' + SITE_ORIGIN + '/growth-show/' + item.slug + '</loc>'));
    if (!episode) return block;
    const video = '<video:video>\n'
      + '      <video:thumbnail_loc>' + escapeHtml(resolveYouTubeThumbnail(episode.youtube_video_id, episode.thumbnail_url)) + '</video:thumbnail_loc>\n'
      + '      <video:title>' + escapeHtml(episode.title) + '</video:title>\n'
      + '      <video:description>' + escapeHtml(episode.summary) + '</video:description>\n'
      + '      <video:player_loc>https://www.youtube-nocookie.com/embed/' + episode.youtube_video_id + '</video:player_loc>\n'
      + '      <video:publication_date>' + getVideoPublicationTimestamp(episode.youtube_video_id) + '</video:publication_date>\n'
      + '    </video:video>\n  </url>';
    return block.replace('</url>', video);
  });
  fs.writeFileSync(sourceSitemap, xml);
}
syncSearchRecoveryDates();
contentByCanonical = getContentByCanonical();

fs.copyFileSync(sourceSitemap, path.join(distDir, "sitemap.xml"));
fs.copyFileSync(sourceAiSitemap, path.join(distDir, "ai-sitemap.json"));
fs.copyFileSync(sourceLlms, path.join(distDir, "llms.txt"));

const template = fs.readFileSync(path.join(distDir, "index.html"), "utf8");
const publicPaths = getSitemapPaths();
const publicPathSet = new Set(publicPaths);
const legacyPaths = [...new Set([
  ...LEGACY_SEARCH_CLEANUP_PATHS,
  ...getLegacyComponentPaths(),
  ...getStaticPublicAliasPaths(),
])].filter(pathname => !publicPathSet.has(pathname));
const paths = [...new Set([...publicPaths, ...legacyPaths])];
const rootIndexFile = path.join(distDir, "index.html");
const renderedCleanupPaths = [];

for (const pathname of paths) {
  // Serve every clean URL through an HTML file. Extensionless output loses
  // its HTML Content-Type in static serving. Sibling .html files also coexist
  // with directories containing nested routes.
  const outputFile = pathname === "/" || pathname === "/index.html"
    ? rootIndexFile
    : path.join(distDir, pathname.slice(1) + ".html");

  if (outputFile === rootIndexFile && pathname !== "/") continue;

  if (outputFile !== rootIndexFile && fs.existsSync(outputFile) && fs.statSync(outputFile).isDirectory()) {
    fs.rmSync(outputFile, { recursive: true, force: true });
  }

  const metadata = getPrerenderMetadata(pathname, publicPathSet);
  fs.mkdirSync(path.dirname(outputFile), { recursive: true });
  const html = renderHtml(template, metadata, pathname);
  fs.writeFileSync(outputFile, html);

  // Base44 serves explicit .html artifacts but does not resolve clean URLs
  // to sibling .html files. Also publish conventional directory indexes so
  // exact-path static hosts can serve both leaf routes and nested hubs.
  // Keep the sibling copy for hosts such as Vite that resolve .html suffixes.
  if (pathname !== "/" && pathname !== "/index.html") {
    const directoryIndex = path.join(distDir, pathname.slice(1), "index.html");
    fs.mkdirSync(path.dirname(directoryIndex), { recursive: true });
    fs.writeFileSync(directoryIndex, html);
  }

  if (!publicPathSet.has(pathname)) {
    renderedCleanupPaths.push(pathname);
  }
}

// Unknown URLs need a dedicated noindex response, rather than the homepage.
fs.writeFileSync(path.join(distDir, "404.html"), renderHtml(template, {
  title: "Page Not Found | New Tech Advertising",
  description: "This address is not part of the public NTA website. Browse the Knowledge Library or return home.",
  canonical: SITE_ORIGIN, noIndex: true,
}, "/404"));

console.log("Generated route-aware SEO HTML for " + publicPaths.length + " public URLs and " + renderedCleanupPaths.length + " legacy cleanup/alias URLs.");