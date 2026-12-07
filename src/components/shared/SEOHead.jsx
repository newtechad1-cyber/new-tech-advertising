import { isVideoPublicationTimestamp } from '@/lib/videoPublication';
import { canonicalPageUrl, updateSiteSchemas, addPageSchema } from '@/lib/seoSchema';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getSeoMetadata } from '@/config/seoMetadata';
import { NTA_SOCIAL_PROFILE_URLS, RICK_SOCIAL_PROFILE_URLS } from '@/config/socialLinks';
import { NTA_SOCIAL_IMAGE_URL, NTA_LOGO_URL, RICK_HEADSHOT_URL } from '@/config/brandAssets';
import {
  NTA_ALTERNATE_NAME,
  NTA_EMAIL,
  NTA_GOOGLE_BUSINESS_PROFILE_URL,
  NTA_PHONE,
  baseAddressSchema,
  serviceAreaSchema,
} from '@/config/serviceArea';

/**
 * SEOHead — Unified SEO & Structured Data management for every page.
 *
 * R0.7 Authority & Discoverability:
 *   - WebSite + SearchAction schema (sitewide)
 *   - Person schema (Rick Hesse — founder authority)
 *   - Article schema (for canon articles / blog posts)
 *   - LearningResource schema (for learning center content)
 *   - VideoObject schema (for pages with embedded videos)
 *   - CollectionPage schema (for canon collections)
 *   - HowTo schema (for discovery tools / processes)
 *   - BreadcrumbList (auto-generated from path)
 *   - FAQPage (page-level or default)
 *   - Organization + ProfessionalService (service-area business — sitewide)
 *
 * Canonical URL logic (G-002):
 *   1. If `canonical` prop is explicitly passed → use it.
 *   2. Otherwise → auto-generate from current route path.
 *   3. Always outputs full https://newtechadvertising.com/... URL.
 *   4. Strips trailing slashes (except root /).
 */
const SITE_ORIGIN = 'https://newtechadvertising.com';
const SITE_NAME = 'New Tech Advertising';

function buildCanonical(pathname) {
  const clean = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  return `${SITE_ORIGIN}${clean}`;
}

// ─── Rick Hesse Person Schema (founder authority) ─────────────────────────
const PERSON_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_ORIGIN}/#rick-hesse`,
  "name": "Rick Hesse",
  "givenName": "Rick",
  "familyName": "Hesse",
  "jobTitle": "Founder and Digital Growth Guide",
  "description": "Founder of New Tech Advertising with more than 45 years of experience in business ownership, advertising, sales, and technology. Teaches small-business owners to use AI collaboratively while keeping human judgment and authority.",
  "url": `${SITE_ORIGIN}/about`,
  "image": RICK_HEADSHOT_URL,
  "worksFor": {
    "@type": "Organization",
    "@id": `${SITE_ORIGIN}/#organization`
  },
  "knowsAbout": [
    "Practical Artificial Intelligence for Small Business",
    "Human-AI Collaboration",
    "Business Process Design",
    "Business Knowledge Systems",
    "Local Business Growth",
    "Digital Trust",
    "Content Strategy",
    "AI Search Optimization",
    "Small Business Marketing",
    "Video Marketing",
    "Social Media Automation"
  ],
  "sameAs": RICK_SOCIAL_PROFILE_URLS
};

// ─── WebSite + SearchAction Schema (sitewide) ─────────────────────────────
const WEBSITE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_ORIGIN}/#website`,
  "name": SITE_NAME,
  "url": SITE_ORIGIN,
  "description": "Practical AI education and connected growth systems that help small-business owners turn their knowledge, judgment, and everyday work into repeatable business assets.",
  "publisher": {
    "@type": "Organization",
    "@id": `${SITE_ORIGIN}/#organization`
  },
  "potentialAction": {
    "@type": "SearchAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": `${SITE_ORIGIN}/canon?q={search_term_string}`
    },
    "query-input": "required name=search_term_string"
  }
};

export default function SEOHead({
  title = "Practical AI Education for Small Business | NTA",
  description = "New Tech Advertising is a practical AI education and business growth platform helping owners use AI collaboratively and turn experience into useful systems.",
  canonical,
  faqs = [],
  noIndex = false,
  publishedJournal = false,
  // R0.7 — Article schema props
  articleData = null,     // { title, author, datePublished, dateModified, description, image, slug }
  // R0.7 — Video schema props
  videoData = null,       // { name, description, thumbnailUrl, uploadDate, contentUrl, embedUrl, duration }
  // R0.7 — LearningResource schema props
  learningData = null,    // { name, description, educationalLevel, learningResourceType }
  // R0.7 — CollectionPage schema props
  collectionData = null,  // { name, description, numberOfItems, hasPart: [{name, url}] }
  // R0.7 — HowTo schema props
  howToData = null,        // { name, description, steps: [{name, text}] }
  // GEO — page-level Service schema props
  serviceData = null,      // { name, description, serviceType, areaServed, audience }
}) {
  const location = useLocation();
  const routeMetadata = getSeoMetadata(location.pathname, { publishedJournal });
  const preferRouteMetadata = routeMetadata.routeSpecific === true;
  const resolvedTitle = preferRouteMetadata ? routeMetadata.title : (title || routeMetadata.title);
  const resolvedDescription = preferRouteMetadata ? routeMetadata.description : (description || routeMetadata.description);
  const resolvedCanonical = canonicalPageUrl(canonical || routeMetadata.canonical || buildCanonical(location.pathname));
  const resolvedNoIndex = noIndex || routeMetadata.noIndex;

  useEffect(() => {
    const setMeta = (nameOrProperty, content, isProperty = false) => {
      if (!content) return null;
      const attr = isProperty ? 'property' : 'name';
      let meta = document.head.querySelector(`meta[${attr}="${nameOrProperty}"]`);
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute(attr, nameOrProperty);
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', content);
      return meta;
    };

    const addSchema = schemaObj => addPageSchema(document, schemaObj, resolvedCanonical);

    const elements = [];

    // The generator tags its page schemas with their canonical owner. Adopt
    // those nodes (including data-seo-static-question-schema) rather than adding
    // duplicates or dropping crawler-only metadata such as verified dates.

    // ── 1. META TAGS ──────────────────────────────────────────────────────
    document.title = resolvedTitle;
    let titleTag = document.head.querySelector('title');
    if (!titleTag) {
      titleTag = document.createElement('title');
      document.head.appendChild(titleTag);
    }
    titleTag.textContent = resolvedTitle;

    elements.push(setMeta('title', resolvedTitle));
    elements.push(setMeta('description', resolvedDescription));
    elements.push(setMeta('keywords', "practical AI for small business, AI education for business owners, human AI collaboration, small business growth systems, owner knowledge systems, AI marketing Mason City Iowa"));
    elements.push(setMeta('robots', resolvedNoIndex
      ? "noindex, nofollow"
      : "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
    ));
    elements.push(setMeta('author', "Rick Hesse"));
    elements.push(setMeta('geo.region', "US-IA"));
    elements.push(setMeta('geo.placename', "Mason City, Iowa"));
    elements.push(setMeta('ICBM', "43.1537, -93.2010"));

    // Canonical link
    const oldCanonical = document.head.querySelector('link[rel="canonical"]');
    if (oldCanonical) oldCanonical.remove();
    const canonicalLink = document.createElement('link');
    canonicalLink.setAttribute('rel', 'canonical');
    canonicalLink.setAttribute('href', resolvedCanonical);
    document.head.appendChild(canonicalLink);
    // RouteMeta keeps this document-level link current during navigation;
    // an old page's passive cleanup must not remove its successor's canonical.

    // ── 2. OPEN GRAPH ─────────────────────────────────────────────────────
    elements.push(setMeta('og:type', articleData ? 'article' : 'website', true));
    elements.push(setMeta('og:url', resolvedCanonical, true));
    elements.push(setMeta('og:title', resolvedTitle, true));
    elements.push(setMeta('og:description', resolvedDescription, true));
    elements.push(setMeta('og:image', NTA_SOCIAL_IMAGE_URL, true));
    elements.push(setMeta('og:site_name', SITE_NAME, true));
    elements.push(setMeta('og:locale', "en_US", true));

    // Article-specific OG tags
    if (articleData) {
      elements.push(setMeta('article:author', articleData.author || 'Rick Hesse', true));
      if (articleData.datePublished) elements.push(setMeta('article:published_time', articleData.datePublished, true));
      if (articleData.dateModified) elements.push(setMeta('article:modified_time', articleData.dateModified, true));
    }

    // ── 3. TWITTER CARD ───────────────────────────────────────────────────
    elements.push(setMeta('twitter:card', 'summary_large_image'));
    elements.push(setMeta('twitter:title', resolvedTitle));
    elements.push(setMeta('twitter:description', resolvedDescription));
    elements.push(setMeta('twitter:image', NTA_SOCIAL_IMAGE_URL));

    // ── 4. WEBSITE + SEARCH ACTION SCHEMA (sitewide) ──────────────────────
    // Sitewide definitions share the marked graph from index.html.

    // ── 5. SERVICE-AREA BUSINESS SCHEMA ───────────────────────────────────
    // Home-based business: city and areas served only, never a street address.
    // Keep in step with the static graph in index.html (tests/service-area.test.mjs).
    const localBusinessSchema = {
      "@context": "https://schema.org",
      "@type": ["Organization", "ProfessionalService"],
      "@id": `${SITE_ORIGIN}/#organization`,
      "name": SITE_NAME,
      "alternateName": NTA_ALTERNATE_NAME,
      "founder": {
        "@type": "Person",
        "@id": `${SITE_ORIGIN}/#rick-hesse`
      },
      "telephone": NTA_PHONE,
      "email": NTA_EMAIL,
      "url": `${SITE_ORIGIN}/`,
      "logo": NTA_LOGO_URL,
      "image": NTA_SOCIAL_IMAGE_URL,
      "sameAs": NTA_SOCIAL_PROFILE_URLS,
      "hasMap": NTA_GOOGLE_BUSINESS_PROFILE_URL,
      "description": "New Tech Advertising helps small businesses in Mason City, North Iowa and Southern Minnesota with websites, local search and AI search visibility, social media, video, and practical AI education.",
      "address": baseAddressSchema(),
      "priceRange": "$$",
      "areaServed": serviceAreaSchema(),
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Small-business growth services",
        "itemListElement": [
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Website design and rebuilds", "url": `${SITE_ORIGIN}/ai-websites` } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Local search and AI search visibility", "url": `${SITE_ORIGIN}/ai-seo` } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Social media management", "url": `${SITE_ORIGIN}/ai-social-media` } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Video marketing", "url": `${SITE_ORIGIN}/ai-video-marketing` } },
          { "@type": "Offer", "itemOffered": { "@type": "Course", "name": "Practical AI Education for Small Business" } },
          { "@type": "Offer", "itemOffered": { "@type": "LearningResource", "name": "NTA Knowledge Library" } },
          { "@type": "Offer", "itemOffered": { "@type": "CreativeWorkSeries", "name": "The NTA Growth Show" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Business Growth Guidance" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Done-for-You Digital Growth Systems" } }
        ]
      }
    };


    // ── 6. PERSON SCHEMA (Rick Hesse — founder authority) ─────────────────
    updateSiteSchemas(document, [WEBSITE_SCHEMA, localBusinessSchema, PERSON_SCHEMA]);

    // ── 7. SPEAKABLE SCHEMA ───────────────────────────────────────────────
    const speakableSchema = {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": ["h1", "h2", ".speakable"]
      },
      "url": resolvedCanonical
    };
    elements.push(addSchema(speakableSchema));

    // ── 8. ARTICLE SCHEMA (when articleData is provided) ──────────────────
    if (articleData) {
      const articleSchema = {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": articleData.title || resolvedTitle,
        "description": articleData.description || resolvedDescription,
        "author": {
          "@type": "Person",
          "@id": `${SITE_ORIGIN}/#rick-hesse`,
          "name": articleData.author || "Rick Hesse"
        },
        "publisher": {
          "@type": "Organization",
          "@id": `${SITE_ORIGIN}/#organization`,
          "name": SITE_NAME,
          "logo": {
            "@type": "ImageObject",
            "url": NTA_LOGO_URL
          }
        },
        ...(articleData.datePublished ? { "datePublished": articleData.datePublished } : {}),
        ...(articleData.dateModified || articleData.datePublished ? { "dateModified": articleData.dateModified || articleData.datePublished } : {}),
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": resolvedCanonical
        },
        "image": articleData.image || NTA_SOCIAL_IMAGE_URL,
        "url": resolvedCanonical
      };
      elements.push(addSchema(articleSchema));
    }

    // ── 9. VIDEO SCHEMA (when videoData is provided) ──────────────────────
    if (videoData && isVideoPublicationTimestamp(videoData.uploadDate)) {
      const videoSchema = {
        "@context": "https://schema.org",
        "@type": "VideoObject",
        "url": resolvedCanonical,
        "name": videoData.name || resolvedTitle,
        "description": videoData.description || resolvedDescription,
        ...(videoData.thumbnailUrl ? { "thumbnailUrl": videoData.thumbnailUrl } : {}),
        ...(videoData.uploadDate ? { "uploadDate": videoData.uploadDate } : {}),
        ...(videoData.contentUrl ? { "contentUrl": videoData.contentUrl } : {}),
        ...(videoData.embedUrl ? { "embedUrl": videoData.embedUrl } : {}),
        "publisher": {
          "@type": "Organization",
          "@id": `${SITE_ORIGIN}/#organization`
        },
        "author": {
          "@type": "Person",
          "@id": `${SITE_ORIGIN}/#rick-hesse`
        }
      };
      if (videoData.duration) videoSchema.duration = videoData.duration;
      elements.push(addSchema(videoSchema));
    }

    // ── 10. LEARNING RESOURCE SCHEMA ──────────────────────────────────────
    if (learningData) {
      const learningSchema = {
        "@context": "https://schema.org",
        "@type": "LearningResource",
        "name": learningData.name || resolvedTitle,
        "description": learningData.description || resolvedDescription,
        "educationalLevel": learningData.educationalLevel || "Beginner",
        "learningResourceType": learningData.learningResourceType || "lesson",
        "provider": {
          "@type": "Organization",
          "@id": `${SITE_ORIGIN}/#organization`
        },
        "author": {
          "@type": "Person",
          "@id": `${SITE_ORIGIN}/#rick-hesse`
        },
        "inLanguage": "en",
        "url": resolvedCanonical
      };
      elements.push(addSchema(learningSchema));
    }

    // ── 11. COLLECTION PAGE SCHEMA ────────────────────────────────────────
    if (collectionData) {
      const collectionSchema = {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "name": collectionData.name || resolvedTitle,
        "description": collectionData.description || resolvedDescription,
        "url": resolvedCanonical,
        "numberOfItems": collectionData.numberOfItems || 0,
        "publisher": {
          "@type": "Organization",
          "@id": `${SITE_ORIGIN}/#organization`
        }
      };
      if (collectionData.hasPart && collectionData.hasPart.length > 0) {
        collectionSchema.hasPart = collectionData.hasPart.map((item, i) => ({
          "@type": "CreativeWork",
          "position": i + 1,
          "name": item.name,
          "url": item.url ? `${SITE_ORIGIN}${item.url}` : undefined
        }));
      }
      elements.push(addSchema(collectionSchema));
    }

    // ── 12. HOWTO SCHEMA ──────────────────────────────────────────────────
    if (howToData) {
      const howToSchema = {
        "@context": "https://schema.org",
        "@type": "HowTo",
        "name": howToData.name || resolvedTitle,
        "description": howToData.description || resolvedDescription,
        "step": (howToData.steps || []).map((step, i) => ({
          "@type": "HowToStep",
          "position": i + 1,
          "name": step.name,
          "text": step.text
        }))
      };
      elements.push(addSchema(howToSchema));
    }

    // ── 13. SERVICE SCHEMA ────────────────────────────────────────────────
    if (serviceData) {
      const serviceSchema = {
        "@context": "https://schema.org",
        "@type": "Service",
        "@id": `${resolvedCanonical}#service`,
        "name": serviceData.name || resolvedTitle,
        "description": serviceData.description || resolvedDescription,
        "serviceType": serviceData.serviceType || serviceData.name || resolvedTitle,
        "provider": {
          "@type": "Organization",
          "@id": `${SITE_ORIGIN}/#organization`,
          "name": SITE_NAME,
          "url": SITE_ORIGIN
        },
        "url": resolvedCanonical,
        ...(serviceData.areaServed ? { "areaServed": serviceData.areaServed } : {}),
        ...(serviceData.audience ? {
          "audience": {
            "@type": "Audience",
            "audienceType": serviceData.audience
          }
        } : {})
      };
      elements.push(addSchema(serviceSchema));
    }

    // ── 14. FAQ SCHEMA ────────────────────────────────────────────────────
    // Emit FAQ structured data only when the page supplies matching, visible FAQs.
    // This prevents stale legacy pricing, service, and performance claims from
    // being repeated across pages that do not have page-specific FAQ content.
    const finalFaqs = Array.isArray(faqs) ? faqs : [];
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": finalFaqs.map(faq => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.answer
        }
      }))
    };
    if (finalFaqs.length > 0) {
      elements.push(addSchema(faqSchema));
    }

    // ── 15. BREADCRUMB SCHEMA ─────────────────────────────────────────────
    const pathParts = new URL(resolvedCanonical).pathname.split('/').filter(Boolean);
    let breadcrumbUrl = SITE_ORIGIN;
    const breadcrumbItems = [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": SITE_ORIGIN + "/"
      }
    ];

    pathParts.forEach((part, index) => {
      breadcrumbUrl += `/${part}`;
      const name = part.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
      breadcrumbItems.push({
        "@type": "ListItem",
        "position": index + 2,
        "name": name,
        "item": breadcrumbUrl
      });
    });

    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": breadcrumbItems
    };
    elements.push(addSchema(breadcrumbSchema));

    // Cleanup
    return () => {
      elements.forEach(el => {
        if (typeof el === 'function') { el(); return; }
        // RouteMeta owns document-level defaults across page transitions.
        // An old page must not remove tags already updated for its successor.
        if (el?.getAttribute?.("data-route-meta") === "true") return;
        if (el && el.parentNode) {
          el.parentNode.removeChild(el);
        }
      });
    };
  }, [resolvedTitle, resolvedDescription, resolvedCanonical, resolvedNoIndex, faqs, articleData, videoData, learningData, collectionData, howToData, serviceData]);

  return null;
}
