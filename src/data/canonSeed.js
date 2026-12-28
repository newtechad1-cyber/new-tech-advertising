/**
 * R0.6.2 — Canon Seed Data
 * Complete knowledge graph for the Rick Hesse Canon.
 * Used by AdminCanonMigration to populate the Publishing Engine.
 * Once populated, entities are the source of truth — this file becomes archive.
 */
import { YOUTUBE_PLAYLISTS } from '@/config/youtubePlaylists';

// ─── Articles (21) ────────────────────────────────────────────────────────
export const SEED_ARTICLES = [
  {"canon_id": "A-001", "title": "AI Brought Me Out of Retirement", "summary": "Rick Hesse's founding story \u2014 45 years of entrepreneurial experience, from waterbeds and TV advertising to practical AI education. Why he came back.", "slug": "ai-brought-me-out-of-retirement", "content_type": "Article", "asset_type": "article", "author": "Rick Hesse", "status": "Published", "primary_theme": "AI & Technology", "tags": ["rick hesse", "new tech advertising", "mason city marketing", "practical AI education iowa", "retirement entrepreneur"], "collection_slugs": ["start-here", "from-ricks-desk"], "buyer_stage": "Awareness", "primary_audience": "Local business owners curious about NTA", "primary_question": "Who is Rick Hesse and why did he start NTA?", "primary_business_problem": "Small-business owners need practical AI guidance from someone who understands their world", "primary_nta_principle": "Authority compounds over time", "google_search_intent": "Informational \u2014 who is behind this company", "ai_search_intent": "Entity recognition \u2014 establish Rick Hesse as the founder/authority", "search_keywords": "rick hesse, new tech advertising, mason city marketing, practical AI education iowa, retirement entrepreneur", "evergreen_score": 9, "authority_score": 10, "content_quality_score": 9, "canonical_url": "/ai-brought-me-out-of-retirement", "original_page_key": "AiBroughtMeOutOfRetirement", "index_status": "pending", "canonical_status": "canonical", "featured": true, "suggested_reading_order": 1, "has_video": true, "video_url": "https://www.youtube.com/embed/UPPqjOPkHGc", "related_articles": ["CS-001", "CS-002"], "related_video_ids": ["UPPqjOPkHGc"], "related_case_study_ids": ["CS-001", "CS-002"], "related_lesson_ids": [], "related_services": [], "cta_text": "Start the Growth Conversation", "cta_url": "/growth-conversation", "difficulty": "Beginner", "estimated_read_time": 4, "publish_to_channels": ["Website", "RSS"], "published_date": "2026-01-01"},
  {"canon_id": "A-002", "title": "I Was Early Again", "summary": "Rick reflects on a career-long pattern of adopting technology before the mainstream \u2014 QR codes, streaming, AI \u2014 and why small businesses in North Iowa need to act now.", "slug": "i-was-early-again", "content_type": "Article", "asset_type": "article", "author": "Rick Hesse", "status": "Published", "primary_theme": "AI & Technology", "tags": ["early adopter technology", "AI marketing early", "north iowa technology", "QR codes early", "streaming tv early"], "collection_slugs": ["start-here", "from-ricks-desk"], "buyer_stage": "Awareness", "primary_audience": "Skeptical local business owners evaluating NTA", "primary_question": "Why should I trust someone who says AI marketing is the future?", "primary_business_problem": "Business owners are skeptical about new technology claims", "primary_nta_principle": "Early movers build authority", "google_search_intent": "Informational \u2014 founder credibility", "ai_search_intent": "Authority signal \u2014 pattern of early adoption validates expertise", "search_keywords": "early adopter technology, AI marketing early, north iowa technology, QR codes early, streaming tv early", "evergreen_score": 9, "authority_score": 10, "content_quality_score": 9, "canonical_url": "/i-was-early-again", "original_page_key": "IWasEarlyAgain", "index_status": "pending", "canonical_status": "canonical", "featured": true, "suggested_reading_order": 2, "has_video": true, "video_url": "https://www.youtube.com/embed/MsiyOAZrCNo", "related_articles": ["A-017", "A-018"], "related_video_ids": ["MsiyOAZrCNo"], "related_case_study_ids": [], "related_lesson_ids": ["A-017", "A-018"], "related_services": [], "cta_text": "Start the Growth Conversation", "cta_url": "/growth-conversation", "difficulty": "Beginner", "estimated_read_time": 4, "publish_to_channels": ["Website", "RSS"], "published_date": "2026-01-01"},
  {"canon_id": "A-003", "title": "Growth Systems vs. Campaigns", "summary": "The fundamental difference between one-off campaigns and growth systems that compound. Why systems win long-term.", "slug": "growth-systems-vs-campaigns", "content_type": "Article", "asset_type": "article", "author": "Rick Hesse", "status": "Published", "primary_theme": "AI & Technology", "tags": ["growth systems vs campaigns", "marketing system", "compound marketing", "sustainable marketing", "marketing ROI"], "collection_slugs": ["legacy"], "buyer_stage": "Consideration", "primary_audience": "Business owners frustrated with inconsistent marketing ROI", "primary_question": "Why don't my marketing campaigns produce lasting results?", "primary_business_problem": "Businesses waste money on campaigns that stop producing when spending stops", "primary_nta_principle": "Growth is a system, not a campaign", "google_search_intent": "Informational \u2014 marketing strategy education", "ai_search_intent": "Conceptual differentiation \u2014 systems thinking vs campaign thinking", "search_keywords": "growth systems vs campaigns, marketing system, compound marketing, sustainable marketing, marketing ROI", "evergreen_score": 10, "authority_score": 9, "content_quality_score": 9, "canonical_url": "/growth-systems-vs-campaigns", "original_page_key": "GrowthSystemsVsCampaigns", "index_status": "pending", "canonical_status": "canonical", "featured": true, "suggested_reading_order": 3, "has_video": true, "video_url": "https://www.youtube.com/embed/6kB55gnGGHo", "related_articles": ["CS-001", "A-017"], "related_video_ids": ["6kB55gnGGHo"], "related_case_study_ids": ["CS-001"], "related_lesson_ids": ["A-017"], "related_services": ["AiSeo", "SocialMediaManagement", "LocalLeadSystems"], "cta_text": "Start the Growth Conversation", "cta_url": "/growth-conversation", "difficulty": "Beginner", "estimated_read_time": 4, "publish_to_channels": ["Website", "RSS"], "published_date": "2026-01-01"},
  {"canon_id": "A-004", "title": "Campaigns vs. Authority", "summary": "Why building authority in your market is more valuable than any ad campaign. Authority compounds; campaigns expire.", "slug": "campaigns-vs-authority", "content_type": "Article", "asset_type": "article", "author": "Rick Hesse", "status": "Published", "primary_theme": "AI & Technology", "tags": ["authority vs campaigns", "brand building vs advertising", "owned vs rented attention", "market authority", "local authority"], "collection_slugs": [], "buyer_stage": "Consideration", "primary_audience": "Business owners spending heavily on ads with diminishing returns", "primary_question": "Should I invest in building authority or running more ads?", "primary_business_problem": "Businesses rely on rented attention instead of owned authority", "primary_nta_principle": "Authority beats attention", "google_search_intent": "Informational \u2014 marketing philosophy", "ai_search_intent": "Strategic insight \u2014 authority-first approach to local marketing", "search_keywords": "authority vs campaigns, brand building vs advertising, owned vs rented attention, market authority, local authority", "evergreen_score": 10, "authority_score": 9, "content_quality_score": 9, "canonical_url": "/campaigns-vs-authority", "original_page_key": "CampaignsVsAuthority", "index_status": "pending", "canonical_status": "canonical", "featured": false, "suggested_reading_order": 4, "has_video": true, "video_url": "https://www.youtube.com/embed/6Toyby7CTsA", "related_articles": ["CS-001"], "related_video_ids": ["6Toyby7CTsA"], "related_case_study_ids": ["CS-001"], "related_lesson_ids": [], "related_services": ["AiSeo", "SocialMediaContentSystem", "AiVideos"], "cta_text": "Start the Growth Conversation", "cta_url": "/growth-conversation", "difficulty": "Beginner", "estimated_read_time": 4, "publish_to_channels": ["Website", "RSS"], "published_date": "2026-01-01"},
  {"canon_id": "A-005", "title": "The Future Belongs to Market Leaders", "summary": "Why early adoption of AI marketing separates leaders from followers. Position yourself now or get left behind.", "slug": "the-future-belongs-to-market-leaders", "content_type": "Article", "asset_type": "article", "author": "Rick Hesse", "status": "Published", "primary_theme": "NTA Philosophy", "tags": ["market leadership", "first mover advantage", "AI marketing early adopter", "competitive advantage local", "future of marketing"], "collection_slugs": ["legacy"], "buyer_stage": "Decision", "primary_audience": "Ambitious business owners ready to invest in leadership", "primary_question": "Is it too late to become the leader in my local market?", "primary_business_problem": "Businesses that wait too long lose first-mover advantage to competitors", "primary_nta_principle": "The future rewards leaders, not followers", "google_search_intent": "Informational \u2014 competitive strategy", "ai_search_intent": "Forward-looking authority \u2014 AI era competitive positioning", "search_keywords": "market leadership, first mover advantage, AI marketing early adopter, competitive advantage local, future of marketing", "evergreen_score": 8, "authority_score": 9, "content_quality_score": 8, "canonical_url": "/the-future-belongs-to-market-leaders", "original_page_key": "TheFutureBelongsToMarketLeaders", "index_status": "pending", "canonical_status": "canonical", "featured": false, "suggested_reading_order": 5, "has_video": true, "video_url": "https://www.youtube.com/embed/jNQXAC9IVRw", "related_articles": ["CS-001", "A-017", "A-018"], "related_video_ids": ["jNQXAC9IVRw"], "related_case_study_ids": ["CS-001"], "related_lesson_ids": ["A-017", "A-018"], "related_services": ["AiMarketingPlatform", "AiSeo", "AiVideos"], "cta_text": "Start the Growth Conversation", "cta_url": "/growth-conversation", "difficulty": "Beginner", "estimated_read_time": 4, "publish_to_channels": ["Website", "RSS"], "published_date": "2026-01-01"},
  {"canon_id": "A-006", "title": "Building Digital Trust", "summary": "How local businesses build digital trust through consistent online presence, reviews, and AI-powered marketing.", "slug": "building-digital-trust", "content_type": "Article", "asset_type": "article", "author": "Rick Hesse", "status": "Published", "primary_theme": "Digital Trust", "tags": ["digital trust small business", "online trust signals", "build trust online", "reviews trust", "local business credibility"], "collection_slugs": ["building-trust"], "buyer_stage": "Awareness", "primary_audience": "Local business owners with weak digital presence", "primary_question": "How do I get customers to trust my business online?", "primary_business_problem": "Lack of online trust signals loses customers to competitors", "primary_nta_principle": "Trust is built through consistency", "google_search_intent": "Informational \u2014 building digital credibility", "ai_search_intent": "Trust signal education \u2014 what AI evaluates as trustworthy", "search_keywords": "digital trust small business, online trust signals, build trust online, reviews trust, local business credibility", "evergreen_score": 9, "authority_score": 8, "content_quality_score": 7, "canonical_url": "/building-digital-trust", "original_page_key": "BuildingDigitalTrust", "index_status": "pending", "canonical_status": "canonical", "featured": false, "suggested_reading_order": 6, "has_video": true, "video_url": "https://www.youtube.com/embed/E5vE1kXlAhw", "related_articles": ["CS-002"], "related_video_ids": ["E5vE1kXlAhw"], "related_case_study_ids": ["CS-002"], "related_lesson_ids": [], "related_services": ["SocialMediaManagement", "AiSeo", "WebsiteRebuild"], "cta_text": "Start the Growth Conversation", "cta_url": "/growth-conversation", "difficulty": "Beginner", "estimated_read_time": 4, "publish_to_channels": ["Website", "RSS"], "published_date": "2026-01-01"},
  {"canon_id": "A-007", "title": "Reputation Is Now a Growth Engine", "summary": "Online reputation is no longer damage control \u2014 it's your most powerful growth tool. Reviews drive revenue.", "slug": "reputation-is-now-a-growth-engine", "content_type": "Article", "asset_type": "article", "author": "Rick Hesse", "status": "Published", "primary_theme": "Business Growth", "tags": ["reputation management", "online reviews growth", "review marketing", "reputation as growth engine", "google reviews"], "collection_slugs": ["building-trust"], "buyer_stage": "Consideration", "primary_audience": "Business owners undervaluing review management", "primary_question": "How do online reviews actually affect my business growth?", "primary_business_problem": "Businesses treat reputation as reactive instead of as a growth lever", "primary_nta_principle": "Reputation compounds like interest", "google_search_intent": "Informational \u2014 reputation management strategy", "ai_search_intent": "Reputation signals \u2014 how AI weighs reviews in recommendations", "search_keywords": "reputation management, online reviews growth, review marketing, reputation as growth engine, google reviews", "evergreen_score": 9, "authority_score": 8, "content_quality_score": 8, "canonical_url": "/reputation-is-now-a-growth-engine", "original_page_key": "ReputationIsNowAGrowthEngine", "index_status": "pending", "canonical_status": "canonical", "featured": false, "suggested_reading_order": 7, "has_video": true, "video_url": "https://www.youtube.com/embed/BT3WY2WdVDY", "related_articles": ["CS-001", "CS-002"], "related_video_ids": ["BT3WY2WdVDY"], "related_case_study_ids": ["CS-001", "CS-002"], "related_lesson_ids": [], "related_services": ["SocialMediaManagement", "AiSeo"], "cta_text": "Start the Growth Conversation", "cta_url": "/growth-conversation", "difficulty": "Beginner", "estimated_read_time": 4, "publish_to_channels": ["Website", "RSS"], "published_date": "2026-01-01"},
  {"canon_id": "A-008", "title": "Web Accessibility Builds Trust", "summary": "Accessible design can help more visitors understand and use a website. It requires testing and maintenance.", "slug": "web-accessibility-trust", "content_type": "Article", "asset_type": "article", "author": "Rick Hesse", "status": "Published", "primary_theme": "Digital Trust", "tags": ["web accessibility trust", "ADA compliance small business", "website accessibility", "WCAG compliance", "inclusive design"], "collection_slugs": ["building-trust"], "buyer_stage": "Awareness", "primary_audience": "Business owners unaware of accessibility impact", "primary_question": "Does website accessibility actually matter for my small business?", "primary_business_problem": "Inaccessible websites exclude customers and create legal risk", "primary_nta_principle": "Trust is built through consistency", "google_search_intent": "Informational \u2014 accessibility as business advantage", "ai_search_intent": "Accessibility expertise \u2014 EEAT signal for trustworthiness", "search_keywords": "web accessibility trust, ADA compliance small business, website accessibility, WCAG compliance, inclusive design", "evergreen_score": 9, "authority_score": 7, "content_quality_score": 7, "canonical_url": "/web-accessibility-trust", "original_page_key": "WebAccessibilityTrust", "index_status": "pending", "canonical_status": "canonical", "featured": false, "suggested_reading_order": 8, "has_video": false, "video_url": "", "related_articles": [], "related_video_ids": [], "related_case_study_ids": [], "related_lesson_ids": [], "related_services": ["AccessibleWebsites", "WebsiteRebuild", "AiAccessibilityChecker"], "cta_text": "Start the Growth Conversation", "cta_url": "/growth-conversation", "difficulty": "Beginner", "estimated_read_time": 4, "publish_to_channels": ["Website", "RSS"], "published_date": "2026-01-01"},
  {"canon_id": "A-009", "title": "Accessible Websites", "summary": "A practical approach to finding and fixing website accessibility barriers using WCAG as a benchmark.", "slug": "accessible-websites", "content_type": "Article", "asset_type": "article", "author": "Rick Hesse", "status": "Published", "primary_theme": "Web Strategy", "tags": ["accessible website design", "ADA website", "WCAG compliance", "ADA website rebuild", "accessibility audit"], "collection_slugs": ["building-trust"], "buyer_stage": "Consideration", "primary_audience": "Business owners needing website rebuilds or accessibility audits", "primary_question": "What does an accessibility-focused website review include?", "primary_business_problem": "Websites built without accessibility may exclude customers", "primary_nta_principle": "Trust is built through consistency", "google_search_intent": "Commercial \u2014 ADA website services", "ai_search_intent": "Service capability \u2014 accessibility expertise demonstration", "search_keywords": "accessible website design, ADA website, WCAG compliance, ADA website rebuild, accessibility audit", "evergreen_score": 8, "authority_score": 7, "content_quality_score": 7, "canonical_url": "/accessible-websites", "original_page_key": "AccessibleWebsites", "index_status": "pending", "canonical_status": "canonical", "featured": false, "suggested_reading_order": 9, "has_video": false, "video_url": "", "related_articles": [], "related_video_ids": [], "related_case_study_ids": [], "related_lesson_ids": [], "related_services": ["AccessibleWebsites", "WebsiteRebuild", "AiAccessibilityChecker"], "cta_text": "Start the Growth Conversation", "cta_url": "/growth-conversation", "difficulty": "Beginner", "estimated_read_time": 4, "publish_to_channels": ["Website", "RSS"], "published_date": "2026-01-01"},
  {"canon_id": "A-010", "title": "What Changed Online", "summary": "The internet changed how customers find businesses. AI is rewriting the rules. Here's what happened and what to do about it.", "slug": "what-changed-online", "content_type": "Article", "asset_type": "article", "author": "Rick Hesse", "status": "Published", "primary_theme": "NTA Philosophy", "tags": ["what changed online", "AI search changes", "local visibility changes", "zero click search", "AI overview"], "collection_slugs": [], "buyer_stage": "Awareness", "primary_audience": "Business owners confused by declining online visibility", "primary_question": "Why isn't my business showing up online like it used to?", "primary_business_problem": "Traditional online marketing approaches stopped working", "primary_nta_principle": "The future rewards leaders, not followers", "google_search_intent": "Informational \u2014 understanding the shift", "ai_search_intent": "Contextual authority \u2014 explains AI search from practitioner perspective", "search_keywords": "what changed online, AI search changes, local visibility changes, zero click search, AI overview", "evergreen_score": 7, "authority_score": 8, "content_quality_score": 8, "canonical_url": "/what-changed-online", "original_page_key": "WhatChangedOnline", "index_status": "pending", "canonical_status": "canonical", "featured": true, "suggested_reading_order": 10, "has_video": false, "video_url": "", "related_articles": ["A-017", "A-018"], "related_video_ids": [], "related_case_study_ids": [], "related_lesson_ids": ["A-017", "A-018"], "related_services": ["AiSeo", "AiMarketingPlatform"], "cta_text": "Start the Growth Conversation", "cta_url": "/growth-conversation", "difficulty": "Beginner", "estimated_read_time": 4, "publish_to_channels": ["Website", "RSS"], "published_date": "2026-01-01"},
  {"canon_id": "A-011", "title": "SEO vs AI Search", "summary": "Traditional SEO is dying. AI search engines answer questions differently. How to be visible in both worlds.", "slug": "seo-vs-ai-search", "content_type": "Article", "asset_type": "article", "author": "Rick Hesse", "status": "Published", "primary_theme": "AI & Technology", "tags": ["SEO vs AI search", "AI search optimization", "AISO", "ChatGPT search", "Google AI Overview", "traditional SEO dying"], "collection_slugs": [], "buyer_stage": "Consideration", "primary_audience": "Business owners investing in traditional SEO", "primary_question": "Should I still invest in SEO or focus on AI search optimization?", "primary_business_problem": "SEO strategies that worked 5 years ago no longer drive traffic", "primary_nta_principle": "The future rewards leaders, not followers", "google_search_intent": "Informational \u2014 SEO strategy evolution", "ai_search_intent": "Expertise signal \u2014 understands both traditional and AI search", "search_keywords": "SEO vs AI search, AI search optimization, AISO, ChatGPT search, Google AI Overview, traditional SEO dying", "evergreen_score": 6, "authority_score": 9, "content_quality_score": 8, "canonical_url": "/seo-vs-ai-search", "original_page_key": "SEOVsAISearch", "index_status": "pending", "canonical_status": "canonical", "featured": false, "suggested_reading_order": 11, "has_video": false, "video_url": "", "related_articles": ["A-018"], "related_video_ids": [], "related_case_study_ids": [], "related_lesson_ids": ["A-018"], "related_services": ["AiSeo", "AiMarketingPlatform"], "cta_text": "Start the Growth Conversation", "cta_url": "/growth-conversation", "difficulty": "Beginner", "estimated_read_time": 4, "publish_to_channels": ["Website", "RSS"], "published_date": "2026-01-01"},
  {"canon_id": "A-012", "title": "The Role of AI in Local Marketing", "summary": "AI gives small local businesses the same marketing power that used to require big budgets and big teams.", "slug": "role-of-ai-in-local-marketing", "content_type": "Article", "asset_type": "article", "author": "Rick Hesse", "status": "Published", "primary_theme": "AI & Technology", "tags": ["AI local marketing", "AI small business", "AI marketing automation", "level playing field AI", "local marketing AI"], "collection_slugs": [], "buyer_stage": "Awareness", "primary_audience": "Small business owners feeling outmatched by larger competitors", "primary_question": "How can AI actually help my small business compete?", "primary_business_problem": "Small businesses can't afford enterprise-level marketing", "primary_nta_principle": "Growth is a system, not a campaign", "google_search_intent": "Informational \u2014 AI marketing education", "ai_search_intent": "Practical AI expertise \u2014 real implementations, not theory", "search_keywords": "AI local marketing, AI small business, AI marketing automation, level playing field AI, local marketing AI", "evergreen_score": 7, "authority_score": 8, "content_quality_score": 8, "canonical_url": "/role-of-ai-in-local-marketing", "original_page_key": "TheRoleOfAIInLocalMarketing", "index_status": "pending", "canonical_status": "canonical", "featured": false, "suggested_reading_order": 12, "has_video": true, "video_url": "https://www.youtube.com/embed/scPcJSMFn-E", "related_articles": ["A-017"], "related_video_ids": ["scPcJSMFn-E"], "related_case_study_ids": [], "related_lesson_ids": ["A-017"], "related_services": ["AiMarketingPlatform", "AiSeo", "AiSocialMedia"], "cta_text": "Start the Growth Conversation", "cta_url": "/growth-conversation", "difficulty": "Beginner", "estimated_read_time": 4, "publish_to_channels": ["Website", "RSS"], "published_date": "2026-01-01"},
  {"canon_id": "A-013", "title": "Digital Risks Nobody Warns Small Businesses About", "summary": "Hidden visibility, reputation, and technology gaps that cost small businesses customers and revenue.", "slug": "digital-risks", "content_type": "Article", "asset_type": "article", "author": "Rick Hesse", "status": "Published", "primary_theme": "Business Growth", "tags": ["digital risks small business", "hidden marketing costs", "online visibility risks", "business technology gaps"], "collection_slugs": ["building-better-businesses"], "buyer_stage": "Awareness", "primary_audience": "Business owners who think their online presence is 'fine'", "primary_question": "What digital risks am I not seeing that could hurt my business?", "primary_business_problem": "Business owners unaware of invisible digital vulnerabilities", "primary_nta_principle": "Growth is a system, not a campaign", "google_search_intent": "Informational \u2014 risk awareness", "ai_search_intent": "Problem identification \u2014 diagnostic expertise", "search_keywords": "digital risks small business, hidden marketing costs, online visibility risks, business technology gaps", "evergreen_score": 8, "authority_score": 7, "content_quality_score": 7, "canonical_url": "/digital-risks", "original_page_key": "DigitalRisks", "index_status": "pending", "canonical_status": "canonical", "featured": false, "suggested_reading_order": 13, "has_video": false, "video_url": "", "related_articles": ["CS-002"], "related_video_ids": [], "related_case_study_ids": ["CS-002"], "related_lesson_ids": [], "related_services": ["AiSeo", "WebsiteRebuild", "SocialMediaManagement"], "cta_text": "Start the Growth Conversation", "cta_url": "/growth-conversation", "difficulty": "Beginner", "estimated_read_time": 4, "publish_to_channels": ["Website", "RSS"], "published_date": "2026-01-01"},
  {"canon_id": "A-014", "title": "The Hidden Cost of Outdated Marketing", "summary": "Outdated marketing doesn't just underperform \u2014 it actively costs you customers every month you wait.", "slug": "hidden-cost-of-outdated-marketing", "content_type": "Article", "asset_type": "article", "author": "Rick Hesse", "status": "Published", "primary_theme": "Business Growth", "tags": ["outdated marketing cost", "hidden marketing expenses", "modernize marketing", "old website costs", "marketing ROI loss"], "collection_slugs": ["building-better-businesses"], "buyer_stage": "Consideration", "primary_audience": "Business owners using marketing methods from 5+ years ago", "primary_question": "What is my outdated marketing actually costing me?", "primary_business_problem": "Inaction creates invisible revenue leakage", "primary_nta_principle": "Growth is a system, not a campaign", "google_search_intent": "Informational \u2014 cost of inaction", "ai_search_intent": "Problem quantification \u2014 making invisible costs visible", "search_keywords": "outdated marketing cost, hidden marketing expenses, modernize marketing, old website costs, marketing ROI loss", "evergreen_score": 8, "authority_score": 8, "content_quality_score": 8, "canonical_url": "/hidden-cost-of-outdated-marketing", "original_page_key": "TheHiddenCostOfOutdatedMarketing", "index_status": "pending", "canonical_status": "canonical", "featured": false, "suggested_reading_order": 14, "has_video": true, "video_url": "https://www.youtube.com/embed/jU_2Wae-_14", "related_articles": ["CS-002"], "related_video_ids": ["jU_2Wae-_14"], "related_case_study_ids": ["CS-002"], "related_lesson_ids": [], "related_services": ["AiMarketingPlatform", "WebsiteRebuild", "AiSeo"], "cta_text": "Start the Growth Conversation", "cta_url": "/growth-conversation", "difficulty": "Beginner", "estimated_read_time": 4, "publish_to_channels": ["Website", "RSS"], "published_date": "2026-01-01"},
  {"canon_id": "A-015", "title": "Websites as Salespeople", "summary": "Your website should work as your 24/7 salesperson, converting visitors into customers automatically.", "slug": "websites-as-salespeople", "content_type": "Article", "asset_type": "article", "author": "Rick Hesse", "status": "Published", "primary_theme": "Web Strategy", "tags": ["website lead generation", "website as salesperson", "converting website", "website ROI", "website rebuilds"], "collection_slugs": ["building-better-businesses"], "buyer_stage": "Consideration", "primary_audience": "Business owners with underperforming websites", "primary_question": "How do I make my website actually generate leads?", "primary_business_problem": "Websites that look nice but don't convert", "primary_nta_principle": "Growth is a system, not a campaign", "google_search_intent": "Commercial \u2014 website conversion optimization", "ai_search_intent": "Solution framing \u2014 websites as revenue tools not brochures", "search_keywords": "website lead generation, website as salesperson, converting website, website ROI, website rebuilds", "evergreen_score": 9, "authority_score": 8, "content_quality_score": 8, "canonical_url": "/websites-as-salespeople", "original_page_key": "WebsitesAsSalespeople", "index_status": "pending", "canonical_status": "canonical", "featured": false, "suggested_reading_order": 15, "has_video": true, "video_url": "https://www.youtube.com/embed/elcnGAfYdgk", "related_articles": ["CS-001", "CS-002"], "related_video_ids": ["elcnGAfYdgk"], "related_case_study_ids": ["CS-001", "CS-002"], "related_lesson_ids": [], "related_services": ["WebsiteRebuild", "AiWebsites", "LocalLeadSystems"], "cta_text": "Start the Growth Conversation", "cta_url": "/growth-conversation", "difficulty": "Beginner", "estimated_read_time": 4, "publish_to_channels": ["Website", "RSS"], "published_date": "2026-01-01"},
  {"canon_id": "A-016", "title": "Video Storytelling Builds Confidence", "summary": "How video storytelling builds trust and confidence with local customers. Authenticity beats production value.", "slug": "video-storytelling-builds-confidence", "content_type": "Article", "asset_type": "article", "author": "Rick Hesse", "status": "Published", "primary_theme": "Content Strategy", "tags": ["video marketing small business", "video storytelling", "authentic video", "video builds trust", "local business video"], "collection_slugs": ["building-better-businesses"], "buyer_stage": "Consideration", "primary_audience": "Business owners hesitant about video marketing", "primary_question": "Does video marketing really work for small local businesses?", "primary_business_problem": "Business owners afraid of video or spending too much on polished commercials", "primary_nta_principle": "Trust is built through consistency", "google_search_intent": "Informational \u2014 video marketing strategy", "ai_search_intent": "Content format authority \u2014 video as trust-building medium", "search_keywords": "video marketing small business, video storytelling, authentic video, video builds trust, local business video", "evergreen_score": 9, "authority_score": 8, "content_quality_score": 8, "canonical_url": "/video-storytelling-builds-confidence", "original_page_key": "VideoStorytellingBuildsConfidence", "index_status": "pending", "canonical_status": "canonical", "featured": false, "suggested_reading_order": 16, "has_video": true, "video_url": "https://www.youtube.com/embed/3_P36VrK9jc", "related_articles": [], "related_video_ids": ["3_P36VrK9jc"], "related_case_study_ids": [], "related_lesson_ids": [], "related_services": ["AiVideos", "AiVideoStudio", "TvVideo"], "cta_text": "Start the Growth Conversation", "cta_url": "/growth-conversation", "difficulty": "Beginner", "estimated_read_time": 4, "publish_to_channels": ["Website", "RSS"], "published_date": "2026-01-01"},
  {"canon_id": "A-017", "title": "From Conversation to a Working Business System", "summary": "A practical six-step method for turning an owner's spoken experience and everyday work into approved business systems without surrendering judgment or control.", "slug": "ai-makes-complicated-work-easier", "content_type": "Learning Lesson", "asset_type": "lesson", "author": "Rick Hesse", "status": "Published", "primary_theme": "AI & Technology", "tags": ["practical AI small business", "AI collaboration", "business knowledge", "AI systems", "voice prompting"], "collection_slugs": ["ai-foundations"], "buyer_stage": "Awareness", "primary_audience": "Business owners wanting practical AI guidance without losing control", "primary_question": "How can I use AI on real business work without becoming a technology expert?", "primary_business_problem": "AI feels overwhelming, disconnected, and difficult to apply to real work", "primary_nta_principle": "Begin with the business, not the tool", "google_search_intent": "Informational \u2014 practical AI method for small business", "ai_search_intent": "Practical AI collaboration and business systems", "search_keywords": "practical AI small business, AI collaboration, use AI for business, voice prompts AI, AI business systems", "evergreen_score": 9, "authority_score": 9, "content_quality_score": 9, "canonical_url": "/knowledge/ai-foundations/ai-makes-complicated-work-easier", "original_page_key": "AIFoundationsLesson", "index_status": "pending", "canonical_status": "canonical", "featured": true, "suggested_reading_order": 17, "has_video": false, "video_url": "", "related_articles": ["A-018"], "related_video_ids": [], "related_case_study_ids": [], "related_lesson_ids": ["A-018"], "related_services": ["AiMarketingPlatform", "AiSocialMedia", "AiSeo"], "cta_text": "Start the Growth Conversation", "cta_url": "/growth-conversation", "difficulty": "Beginner", "estimated_read_time": 13, "publish_to_channels": ["Website", "RSS"], "published_date": "2026-07-21"},
  {"canon_id": "A-018", "title": "AI Visibility Basics", "summary": "How ChatGPT, Gemini, and Google's AI Overview choose which local businesses to recommend.", "slug": "ai-visibility-basics", "content_type": "Learning Lesson", "asset_type": "lesson", "author": "Rick Hesse", "status": "Published", "primary_theme": "AI & Technology", "tags": ["AI visibility", "AI search basics", "ChatGPT recommendations", "AI search optimization", "AISO basics"], "collection_slugs": ["ai-learning-center"], "buyer_stage": "Awareness", "primary_audience": "Business owners wanting to understand AI search", "primary_question": "How do AI search engines decide which businesses to recommend?", "primary_business_problem": "Businesses invisible to AI search recommendations", "primary_nta_principle": "The future rewards leaders, not followers", "google_search_intent": "Informational \u2014 AI search education", "ai_search_intent": "Meta-expertise \u2014 understands how AI search works from inside", "search_keywords": "AI visibility, AI search basics, ChatGPT recommendations, AI search optimization, AISO basics", "evergreen_score": 6, "authority_score": 9, "content_quality_score": 7, "canonical_url": "/ai-visibility-basics", "original_page_key": "AIVisibilityBasics", "index_status": "pending", "canonical_status": "canonical", "featured": false, "suggested_reading_order": 18, "has_video": false, "video_url": "", "related_articles": ["A-017"], "related_video_ids": [], "related_case_study_ids": [], "related_lesson_ids": ["A-017"], "related_services": ["AiSeo", "AiMarketingPlatform"], "cta_text": "Start the Growth Conversation", "cta_url": "/growth-conversation", "difficulty": "Beginner", "estimated_read_time": 4, "publish_to_channels": ["Website", "RSS"], "published_date": "2026-01-01"},
  {"canon_id": "CS-001", "title": "Johnson Heating & AC — Building a Digital Foundation That Can Keep Improving", "summary": "An honest account of NTA’s roughly 14-year working relationship with Johnson Heating, including website development, business-information corrections, search cleanup, and improved reporting.", "slug": "case-studies/johnson-heating", "content_type": "Case Study", "asset_type": "case_study", "author": "Rick Hesse", "status": "Published", "primary_theme": "Client Relationships", "tags": ["Johnson Heating", "HVAC website", "long-term client relationship", "digital foundation"], "collection_slugs": [], "buyer_stage": "Decision", "primary_audience": "Established service-business owners", "primary_question": "What does long-term digital support actually involve?", "primary_business_problem": "Established businesses need accurate, maintained, measurable digital systems", "primary_nta_principle": "Consistency and accuracy build trust", "google_search_intent": "Commercial — evidence of long-term client work", "ai_search_intent": "Grounded client-work evidence", "search_keywords": "Johnson Heating case study, HVAC website Mason City, long-term digital support", "evergreen_score": 8, "authority_score": 8, "content_quality_score": 9, "canonical_url": "/case-studies/johnson-heating", "original_page_key": "CaseStudyJohnsonHeating", "index_status": "pending", "canonical_status": "canonical", "featured": true, "suggested_reading_order": 19, "has_video": false, "video_url": "", "related_articles": ["CS-002"], "related_video_ids": [], "related_case_study_ids": ["CS-002"], "related_lesson_ids": [], "related_services": ["AiSeo", "WebsiteRebuild"], "cta_text": "Talk to My Office", "cta_url": "/growth-guide", "difficulty": "Beginner", "estimated_read_time": 5, "publish_to_channels": ["Website", "RSS"], "published_date": "2026-08-12"},
  {"canon_id": "CS-002", "title": "Monson Plumbing — Bringing the Real Business Into One Connected System", "summary": "A work-in-development case study about connecting Monson’s website, brand assets, Brothers Ace relationship materials, and practical back-office ideas.", "slug": "case-studies/monson-plumbing", "content_type": "Case Study", "asset_type": "case_study", "author": "Rick Hesse", "status": "Published", "primary_theme": "Client Work in Development", "tags": ["Monson Plumbing", "trades website", "business systems", "client collaboration"], "collection_slugs": [], "buyer_stage": "Decision", "primary_audience": "Trade-business owners building a connected digital foundation", "primary_question": "How can digital work reflect the way a real trades business operates?", "primary_business_problem": "Websites, branding, partnerships, and operations often become disconnected", "primary_nta_principle": "Every step is a collaboration", "google_search_intent": "Commercial — current client work and process", "ai_search_intent": "Grounded work-in-progress evidence", "search_keywords": "Monson Plumbing case study, plumbing website Mason City, connected business systems", "evergreen_score": 7, "authority_score": 8, "content_quality_score": 9, "canonical_url": "/case-studies/monson-plumbing", "original_page_key": "CaseStudyMonsonPlumbing", "index_status": "pending", "canonical_status": "canonical", "featured": true, "suggested_reading_order": 20, "has_video": false, "video_url": "", "related_articles": ["CS-001"], "related_video_ids": [], "related_case_study_ids": ["CS-001"], "related_lesson_ids": [], "related_services": ["WebsiteRebuild"], "cta_text": "Talk to My Office", "cta_url": "/growth-guide", "difficulty": "Beginner", "estimated_read_time": 5, "publish_to_channels": ["Website", "RSS"], "published_date": "2026-08-12"},
];

// ─── Service Pages (18) ──────────────────────────────────────────────────
export const SEED_SERVICE_PAGES = [
  {"canon_id": "S-001", "title": "AI SEO", "summary": "NTA AI SEO service \u2014 comprehensive solutions for local businesses.", "slug": "AiSeo", "content_type": "Article", "asset_type": "service_page", "author": "Rick Hesse", "status": "Published", "primary_theme": "Business Growth", "buyer_stage": "Consideration", "canonical_url": "/AiSeo", "original_page_key": "AiSeo", "index_status": "pending", "canonical_status": "canonical", "featured": false, "has_video": false, "published_date": "2026-01-01", "cta_text": "Request Your Free Gap Audit", "cta_url": "/gap-audit"},
  {"canon_id": "S-002", "title": "AI Social Media", "summary": "NTA AI Social Media service \u2014 comprehensive solutions for local businesses.", "slug": "AiSocialMedia", "content_type": "Article", "asset_type": "service_page", "author": "Rick Hesse", "status": "Published", "primary_theme": "Business Growth", "buyer_stage": "Consideration", "canonical_url": "/AiSocialMedia", "original_page_key": "AiSocialMedia", "index_status": "pending", "canonical_status": "canonical", "featured": false, "has_video": false, "published_date": "2026-01-01", "cta_text": "Request Your Free Gap Audit", "cta_url": "/gap-audit"},
  {"canon_id": "S-003", "title": "AI Websites", "summary": "NTA AI Websites service \u2014 comprehensive solutions for local businesses.", "slug": "AiWebsites", "content_type": "Article", "asset_type": "service_page", "author": "Rick Hesse", "status": "Published", "primary_theme": "Business Growth", "buyer_stage": "Consideration", "canonical_url": "/AiWebsites", "original_page_key": "AiWebsites", "index_status": "pending", "canonical_status": "canonical", "featured": false, "has_video": false, "published_date": "2026-01-01", "cta_text": "Request Your Free Gap Audit", "cta_url": "/gap-audit"},
  {"canon_id": "S-004", "title": "AI Advertising", "summary": "NTA AI Advertising service \u2014 comprehensive solutions for local businesses.", "slug": "AiAdvertising", "content_type": "Article", "asset_type": "service_page", "author": "Rick Hesse", "status": "Published", "primary_theme": "Business Growth", "buyer_stage": "Consideration", "canonical_url": "/AiAdvertising", "original_page_key": "AiAdvertising", "index_status": "pending", "canonical_status": "canonical", "featured": false, "has_video": false, "published_date": "2026-01-01", "cta_text": "Request Your Free Gap Audit", "cta_url": "/gap-audit"},
  {"canon_id": "S-005", "title": "AI Videos", "summary": "NTA AI Videos service \u2014 comprehensive solutions for local businesses.", "slug": "AiVideos", "content_type": "Article", "asset_type": "service_page", "author": "Rick Hesse", "status": "Published", "primary_theme": "Business Growth", "buyer_stage": "Consideration", "canonical_url": "/AiVideos", "original_page_key": "AiVideos", "index_status": "pending", "canonical_status": "canonical", "featured": false, "has_video": false, "published_date": "2026-01-01", "cta_text": "Request Your Free Gap Audit", "cta_url": "/gap-audit"},
  {"canon_id": "S-006", "title": "AI Marketing Platform", "summary": "NTA AI Marketing Platform service \u2014 comprehensive solutions for local businesses.", "slug": "AiMarketingPlatform", "content_type": "Article", "asset_type": "service_page", "author": "Rick Hesse", "status": "Published", "primary_theme": "Business Growth", "buyer_stage": "Consideration", "canonical_url": "/AiMarketingPlatform", "original_page_key": "AiMarketingPlatform", "index_status": "pending", "canonical_status": "canonical", "featured": false, "has_video": false, "published_date": "2026-01-01", "cta_text": "Request Your Free Gap Audit", "cta_url": "/gap-audit"},
  {"canon_id": "S-007", "title": "AI Video Studio", "summary": "NTA AI Video Studio service \u2014 comprehensive solutions for local businesses.", "slug": "AiVideoStudio", "content_type": "Article", "asset_type": "service_page", "author": "Rick Hesse", "status": "Published", "primary_theme": "Business Growth", "buyer_stage": "Consideration", "canonical_url": "/AiVideoStudio", "original_page_key": "AiVideoStudio", "index_status": "pending", "canonical_status": "canonical", "featured": false, "has_video": false, "published_date": "2026-01-01", "cta_text": "Request Your Free Gap Audit", "cta_url": "/gap-audit"},
  {"canon_id": "S-008", "title": "Social Media Management", "summary": "NTA Social Media Management service \u2014 comprehensive solutions for local businesses.", "slug": "SocialMediaManagement", "content_type": "Article", "asset_type": "service_page", "author": "Rick Hesse", "status": "Published", "primary_theme": "Business Growth", "buyer_stage": "Consideration", "canonical_url": "/SocialMediaManagement", "original_page_key": "SocialMediaManagement", "index_status": "pending", "canonical_status": "canonical", "featured": false, "has_video": false, "published_date": "2026-01-01", "cta_text": "Request Your Free Gap Audit", "cta_url": "/gap-audit"},
  {"canon_id": "S-009", "title": "Website Rebuild", "summary": "NTA Website Rebuild service \u2014 comprehensive solutions for local businesses.", "slug": "WebsiteRebuild", "content_type": "Article", "asset_type": "service_page", "author": "Rick Hesse", "status": "Published", "primary_theme": "Business Growth", "buyer_stage": "Consideration", "canonical_url": "/WebsiteRebuild", "original_page_key": "WebsiteRebuild", "index_status": "pending", "canonical_status": "canonical", "featured": false, "has_video": false, "published_date": "2026-01-01", "cta_text": "Request Your Free Gap Audit", "cta_url": "/gap-audit"},
  {"canon_id": "S-010", "title": "Local Lead Systems", "summary": "NTA Local Lead Systems service \u2014 comprehensive solutions for local businesses.", "slug": "local-lead-systems", "content_type": "Article", "asset_type": "service_page", "author": "Rick Hesse", "status": "Published", "primary_theme": "Business Growth", "buyer_stage": "Consideration", "canonical_url": "/local-lead-systems", "original_page_key": "local-lead-systems", "index_status": "pending", "canonical_status": "canonical", "featured": false, "has_video": false, "published_date": "2026-01-01", "cta_text": "Request Your Free Gap Audit", "cta_url": "/gap-audit"},
  {"canon_id": "S-011", "title": "SEO Pages for Local Businesses", "summary": "NTA SEO Pages for Local Businesses service \u2014 comprehensive solutions for local businesses.", "slug": "seo-pages-for-local-businesses", "content_type": "Article", "asset_type": "service_page", "author": "Rick Hesse", "status": "Published", "primary_theme": "Business Growth", "buyer_stage": "Consideration", "canonical_url": "/seo-pages-for-local-businesses", "original_page_key": "seo-pages-for-local-businesses", "index_status": "pending", "canonical_status": "canonical", "featured": false, "has_video": false, "published_date": "2026-01-01", "cta_text": "Request Your Free Gap Audit", "cta_url": "/gap-audit"},
  {"canon_id": "S-012", "title": "Seasonal Campaigns", "summary": "NTA Seasonal Campaigns service \u2014 comprehensive solutions for local businesses.", "slug": "seasonal-campaigns", "content_type": "Article", "asset_type": "service_page", "author": "Rick Hesse", "status": "Published", "primary_theme": "Business Growth", "buyer_stage": "Consideration", "canonical_url": "/seasonal-campaigns", "original_page_key": "seasonal-campaigns", "index_status": "pending", "canonical_status": "canonical", "featured": false, "has_video": false, "published_date": "2026-01-01", "cta_text": "Request Your Free Gap Audit", "cta_url": "/gap-audit"},
  {"canon_id": "S-013", "title": "Social Media Content System", "summary": "NTA Social Media Content System service \u2014 comprehensive solutions for local businesses.", "slug": "social-media-content-system", "content_type": "Article", "asset_type": "service_page", "author": "Rick Hesse", "status": "Published", "primary_theme": "Business Growth", "buyer_stage": "Consideration", "canonical_url": "/social-media-content-system", "original_page_key": "social-media-content-system", "index_status": "pending", "canonical_status": "canonical", "featured": false, "has_video": false, "published_date": "2026-01-01", "cta_text": "Request Your Free Gap Audit", "cta_url": "/gap-audit"},
  {"canon_id": "S-014", "title": "AI Video Marketing", "summary": "NTA AI Video Marketing service \u2014 comprehensive solutions for local businesses.", "slug": "ai-video-marketing", "content_type": "Article", "asset_type": "service_page", "author": "Rick Hesse", "status": "Published", "primary_theme": "Business Growth", "buyer_stage": "Consideration", "canonical_url": "/ai-video-marketing", "original_page_key": "ai-video-marketing", "index_status": "pending", "canonical_status": "canonical", "featured": false, "has_video": false, "published_date": "2026-01-01", "cta_text": "Request Your Free Gap Audit", "cta_url": "/gap-audit"},
  {"canon_id": "S-015", "title": "Back-Office Solutions", "summary": "NTA Back-Office Solutions service \u2014 comprehensive solutions for local businesses.", "slug": "back-office-solutions", "content_type": "Article", "asset_type": "service_page", "author": "Rick Hesse", "status": "Published", "primary_theme": "Business Growth", "buyer_stage": "Consideration", "canonical_url": "/back-office-solutions", "original_page_key": "back-office-solutions", "index_status": "pending", "canonical_status": "canonical", "featured": false, "has_video": false, "published_date": "2026-01-01", "cta_text": "Request Your Free Gap Audit", "cta_url": "/gap-audit"},
  {"canon_id": "S-016", "title": "Accessible Websites (Service)", "summary": "NTA Accessible Websites (Service) service \u2014 comprehensive solutions for local businesses.", "slug": "Ada", "content_type": "Article", "asset_type": "service_page", "author": "Rick Hesse", "status": "Published", "primary_theme": "Business Growth", "buyer_stage": "Consideration", "canonical_url": "/Ada", "original_page_key": "Ada", "index_status": "pending", "canonical_status": "canonical", "featured": false, "has_video": false, "published_date": "2026-01-01", "cta_text": "Request Your Free Gap Audit", "cta_url": "/gap-audit"},
  {"canon_id": "S-017", "title": "TV/Video Advertising", "summary": "NTA TV/Video Advertising service \u2014 comprehensive solutions for local businesses.", "slug": "TvVideo", "content_type": "Article", "asset_type": "service_page", "author": "Rick Hesse", "status": "Published", "primary_theme": "Business Growth", "buyer_stage": "Consideration", "canonical_url": "/TvVideo", "original_page_key": "TvVideo", "index_status": "pending", "canonical_status": "canonical", "featured": false, "has_video": false, "published_date": "2026-01-01", "cta_text": "Request Your Free Gap Audit", "cta_url": "/gap-audit"},
  {"canon_id": "S-018", "title": "Streaming TV Advertising", "summary": "NTA Streaming TV Advertising service \u2014 comprehensive solutions for local businesses.", "slug": "StreamingTvAdvertising", "content_type": "Article", "asset_type": "service_page", "author": "Rick Hesse", "status": "Published", "primary_theme": "Business Growth", "buyer_stage": "Consideration", "canonical_url": "/streaming-tv-advertising", "original_page_key": "StreamingTvAdvertising", "index_status": "pending", "canonical_status": "canonical", "featured": false, "has_video": false, "published_date": "2026-01-01", "cta_text": "Request Your Free Gap Audit", "cta_url": "/gap-audit"},
];

// ─── Industry Pages (11) ─────────────────────────────────────────────────
export const SEED_INDUSTRY_PAGES = [
  {"canon_id": "I-001", "title": "HVAC Marketing", "summary": "NTA marketing solutions for HVAC businesses.", "slug": "HvacMarketing", "content_type": "Article", "asset_type": "industry_page", "author": "Rick Hesse", "status": "Published", "primary_theme": "Industry Trends", "buyer_stage": "Consideration", "target_industry": "HVAC", "canonical_url": "/HvacMarketing", "original_page_key": "HvacMarketing", "index_status": "pending", "canonical_status": "canonical", "featured": false, "has_video": false, "published_date": "2026-01-01", "cta_text": "Grow Your HVAC Business", "cta_url": "/growth-conversation"},
  {"canon_id": "I-002", "title": "HVAC Industry Marketing", "summary": "NTA marketing solutions for HVAC businesses.", "slug": "HvacIndustry", "content_type": "Article", "asset_type": "industry_page", "author": "Rick Hesse", "status": "Published", "primary_theme": "Industry Trends", "buyer_stage": "Consideration", "target_industry": "HVAC", "canonical_url": "/HvacIndustry", "original_page_key": "HvacIndustry", "index_status": "pending", "canonical_status": "canonical", "featured": false, "has_video": false, "published_date": "2026-01-01", "cta_text": "Grow Your HVAC Business", "cta_url": "/growth-conversation"},
  {"canon_id": "I-003", "title": "HVAC Marketing North Iowa", "summary": "NTA marketing solutions for HVAC businesses.", "slug": "hvac-marketing-north-iowa", "content_type": "Article", "asset_type": "industry_page", "author": "Rick Hesse", "status": "Published", "primary_theme": "Industry Trends", "buyer_stage": "Consideration", "target_industry": "HVAC", "canonical_url": "/hvac-marketing-north-iowa", "original_page_key": "hvac-marketing-north-iowa", "index_status": "pending", "canonical_status": "canonical", "featured": false, "has_video": false, "published_date": "2026-01-01", "cta_text": "Grow Your HVAC Business", "cta_url": "/growth-conversation"},
  {"canon_id": "I-004", "title": "Dentist Marketing", "summary": "NTA marketing solutions for Dental businesses.", "slug": "DentistMarketing", "content_type": "Article", "asset_type": "industry_page", "author": "Rick Hesse", "status": "Published", "primary_theme": "Industry Trends", "buyer_stage": "Consideration", "target_industry": "Dental", "canonical_url": "/DentistMarketing", "original_page_key": "DentistMarketing", "index_status": "pending", "canonical_status": "canonical", "featured": false, "has_video": false, "published_date": "2026-01-01", "cta_text": "Grow Your Dental Business", "cta_url": "/growth-conversation"},
  {"canon_id": "I-005", "title": "Plumbing Marketing", "summary": "NTA marketing solutions for Plumbing businesses.", "slug": "PlumbingMarketing", "content_type": "Article", "asset_type": "industry_page", "author": "Rick Hesse", "status": "Published", "primary_theme": "Industry Trends", "buyer_stage": "Consideration", "target_industry": "Plumbing", "canonical_url": "/PlumbingMarketing", "original_page_key": "PlumbingMarketing", "index_status": "pending", "canonical_status": "canonical", "featured": false, "has_video": false, "published_date": "2026-01-01", "cta_text": "Grow Your Plumbing Business", "cta_url": "/growth-conversation"},
  {"canon_id": "I-006", "title": "Roofing Marketing", "summary": "NTA marketing solutions for Roofing businesses.", "slug": "RoofingMarketing", "content_type": "Article", "asset_type": "industry_page", "author": "Rick Hesse", "status": "Published", "primary_theme": "Industry Trends", "buyer_stage": "Consideration", "target_industry": "Roofing", "canonical_url": "/RoofingMarketing", "original_page_key": "RoofingMarketing", "index_status": "pending", "canonical_status": "canonical", "featured": false, "has_video": false, "published_date": "2026-01-01", "cta_text": "Grow Your Roofing Business", "cta_url": "/growth-conversation"},
  {"canon_id": "I-007", "title": "Med Spa Marketing", "summary": "NTA marketing solutions for Med Spa businesses.", "slug": "MedSpaMarketing", "content_type": "Article", "asset_type": "industry_page", "author": "Rick Hesse", "status": "Published", "primary_theme": "Industry Trends", "buyer_stage": "Consideration", "target_industry": "Med Spa", "canonical_url": "/MedSpaMarketing", "original_page_key": "MedSpaMarketing", "index_status": "pending", "canonical_status": "canonical", "featured": false, "has_video": false, "published_date": "2026-01-01", "cta_text": "Grow Your Med Spa Business", "cta_url": "/growth-conversation"},
  {"canon_id": "I-008", "title": "Restaurant Marketing", "summary": "NTA marketing solutions for Restaurant businesses.", "slug": "RestaurantMarketing", "content_type": "Article", "asset_type": "industry_page", "author": "Rick Hesse", "status": "Published", "primary_theme": "Industry Trends", "buyer_stage": "Consideration", "target_industry": "Restaurant", "canonical_url": "/RestaurantMarketing", "original_page_key": "RestaurantMarketing", "index_status": "pending", "canonical_status": "canonical", "featured": false, "has_video": false, "published_date": "2026-01-01", "cta_text": "Grow Your Restaurant Business", "cta_url": "/growth-conversation"},
  {"canon_id": "I-009", "title": "Local Business Marketing", "summary": "NTA marketing solutions for General Local businesses.", "slug": "LocalBusinessMarketing", "content_type": "Article", "asset_type": "industry_page", "author": "Rick Hesse", "status": "Published", "primary_theme": "Industry Trends", "buyer_stage": "Consideration", "target_industry": "General Local", "canonical_url": "/local-business-marketing", "original_page_key": "LocalBusinessMarketing", "index_status": "pending", "canonical_status": "canonical", "featured": false, "has_video": false, "published_date": "2026-01-01", "cta_text": "Grow Your General Local Business", "cta_url": "/growth-conversation"},
  {"canon_id": "I-010", "title": "Contractor Marketing North Iowa", "summary": "NTA marketing solutions for Contractors businesses.", "slug": "contractor-marketing-north-iowa", "content_type": "Article", "asset_type": "industry_page", "author": "Rick Hesse", "status": "Published", "primary_theme": "Industry Trends", "buyer_stage": "Consideration", "target_industry": "Contractors", "canonical_url": "/contractor-marketing-north-iowa", "original_page_key": "contractor-marketing-north-iowa", "index_status": "pending", "canonical_status": "canonical", "featured": false, "has_video": false, "published_date": "2026-01-01", "cta_text": "Grow Your Contractors Business", "cta_url": "/growth-conversation"},
  {"canon_id": "I-011", "title": "Small Business Marketing North Iowa", "summary": "NTA marketing solutions for General Local businesses.", "slug": "small-business-marketing-north-iowa", "content_type": "Article", "asset_type": "industry_page", "author": "Rick Hesse", "status": "Published", "primary_theme": "Industry Trends", "buyer_stage": "Consideration", "target_industry": "General Local", "canonical_url": "/small-business-marketing-north-iowa", "original_page_key": "small-business-marketing-north-iowa", "index_status": "pending", "canonical_status": "canonical", "featured": false, "has_video": false, "published_date": "2026-01-01", "cta_text": "Grow Your General Local Business", "cta_url": "/growth-conversation"},
];

// ─── Geo Pages (8) ───────────────────────────────────────────────────────
export const SEED_GEO_PAGES = [
  {"canon_id": "G-001", "title": "Website Rebuilds Mason City IA", "summary": "NTA Website Rebuild services in Mason City, IA.", "slug": "website-rebuilds/mason-city-ia", "content_type": "Article", "asset_type": "geo_page", "author": "Rick Hesse", "status": "Published", "primary_theme": "Local Marketing", "buyer_stage": "Decision", "target_geo": "Mason City, IA", "canonical_url": "/website-rebuilds/mason-city-ia", "original_page_key": "website-rebuilds/mason-city-ia", "index_status": "pending", "canonical_status": "canonical", "featured": false, "has_video": false, "published_date": "2026-01-01", "cta_text": "Get Started in Mason City, IA", "cta_url": "/growth-conversation"},
  {"canon_id": "G-002", "title": "Website Rebuilds Rochester MN", "summary": "NTA Website Rebuild services in Rochester, MN.", "slug": "website-rebuilds/rochester-mn", "content_type": "Article", "asset_type": "geo_page", "author": "Rick Hesse", "status": "Published", "primary_theme": "Local Marketing", "buyer_stage": "Decision", "target_geo": "Rochester, MN", "canonical_url": "/website-rebuilds/rochester-mn", "original_page_key": "website-rebuilds/rochester-mn", "index_status": "pending", "canonical_status": "canonical", "featured": false, "has_video": false, "published_date": "2026-01-01", "cta_text": "Get Started in Rochester, MN", "cta_url": "/growth-conversation"},
  {"canon_id": "G-003", "title": "Website Rebuilds Austin MN", "summary": "NTA Website Rebuild services in Austin, MN.", "slug": "website-rebuilds/austin-mn", "content_type": "Article", "asset_type": "geo_page", "author": "Rick Hesse", "status": "Published", "primary_theme": "Local Marketing", "buyer_stage": "Decision", "target_geo": "Austin, MN", "canonical_url": "/website-rebuilds/austin-mn", "original_page_key": "website-rebuilds/austin-mn", "index_status": "pending", "canonical_status": "canonical", "featured": false, "has_video": false, "published_date": "2026-01-01", "cta_text": "Get Started in Austin, MN", "cta_url": "/growth-conversation"},
  {"canon_id": "G-004", "title": "Website Rebuilds Albert Lea MN", "summary": "NTA Website Rebuild services in Albert Lea, MN.", "slug": "website-rebuilds/albert-lea-mn", "content_type": "Article", "asset_type": "geo_page", "author": "Rick Hesse", "status": "Published", "primary_theme": "Local Marketing", "buyer_stage": "Decision", "target_geo": "Albert Lea, MN", "canonical_url": "/website-rebuilds/albert-lea-mn", "original_page_key": "website-rebuilds/albert-lea-mn", "index_status": "pending", "canonical_status": "canonical", "featured": false, "has_video": false, "published_date": "2026-01-01", "cta_text": "Get Started in Albert Lea, MN", "cta_url": "/growth-conversation"},
  {"canon_id": "G-005", "title": "Social Media Mason City IA", "summary": "NTA Social Media services in Mason City, IA.", "slug": "social-media/mason-city-ia", "content_type": "Article", "asset_type": "geo_page", "author": "Rick Hesse", "status": "Published", "primary_theme": "Local Marketing", "buyer_stage": "Decision", "target_geo": "Mason City, IA", "canonical_url": "/social-media/mason-city-ia", "original_page_key": "social-media/mason-city-ia", "index_status": "pending", "canonical_status": "canonical", "featured": false, "has_video": false, "published_date": "2026-01-01", "cta_text": "Get Started in Mason City, IA", "cta_url": "/growth-conversation"},
  {"canon_id": "G-006", "title": "Social Media Rochester MN", "summary": "NTA Social Media services in Rochester, MN.", "slug": "social-media/rochester-mn", "content_type": "Article", "asset_type": "geo_page", "author": "Rick Hesse", "status": "Published", "primary_theme": "Local Marketing", "buyer_stage": "Decision", "target_geo": "Rochester, MN", "canonical_url": "/social-media/rochester-mn", "original_page_key": "social-media/rochester-mn", "index_status": "pending", "canonical_status": "canonical", "featured": false, "has_video": false, "published_date": "2026-01-01", "cta_text": "Get Started in Rochester, MN", "cta_url": "/growth-conversation"},
  {"canon_id": "G-007", "title": "Social Media Austin MN", "summary": "NTA Social Media services in Austin, MN.", "slug": "social-media/austin-mn", "content_type": "Article", "asset_type": "geo_page", "author": "Rick Hesse", "status": "Published", "primary_theme": "Local Marketing", "buyer_stage": "Decision", "target_geo": "Austin, MN", "canonical_url": "/social-media/austin-mn", "original_page_key": "social-media/austin-mn", "index_status": "pending", "canonical_status": "canonical", "featured": false, "has_video": false, "published_date": "2026-01-01", "cta_text": "Get Started in Austin, MN", "cta_url": "/growth-conversation"},
  {"canon_id": "G-008", "title": "Social Media Albert Lea MN", "summary": "NTA Social Media services in Albert Lea, MN.", "slug": "social-media/albert-lea-mn", "content_type": "Article", "asset_type": "geo_page", "author": "Rick Hesse", "status": "Published", "primary_theme": "Local Marketing", "buyer_stage": "Decision", "target_geo": "Albert Lea, MN", "canonical_url": "/social-media/albert-lea-mn", "original_page_key": "social-media/albert-lea-mn", "index_status": "pending", "canonical_status": "canonical", "featured": false, "has_video": false, "published_date": "2026-01-01", "cta_text": "Get Started in Albert Lea, MN", "cta_url": "/growth-conversation"},
];

// ─── YouTube Playlists ─────────────────────────────────────────────────────
export const SEED_YOUTUBE_PLAYLISTS = YOUTUBE_PLAYLISTS.map(playlist => ({
  slug: playlist.slug,
  title: playlist.title,
  related_collection_slug: playlist.collectionSlug,
  display_order: playlist.displayOrder,
  active: true,
}));

// ─── YouTube Videos (13) ──────────────────────────────────────────────────
export const SEED_YOUTUBE_VIDEOS = [
  {"video_title": "AI Brought Me Out of Retirement", "youtube_video_id": "UPPqjOPkHGc", "video_url": "https://www.youtube.com/watch?v=UPPqjOPkHGc", "source_canon_id": "A-001", "source_asset_slug": "ai-brought-me-out-of-retirement", "asset_format": "Long Form", "playlist": "Start Here", "playlist_slug": "start-here", "publish_status": "Published", "related_journal_title": "AiBroughtMeOutOfRetirement", "category": "Education", "visibility": "Public"},
  {"video_title": "I Was Early Again", "youtube_video_id": "MsiyOAZrCNo", "video_url": "https://www.youtube.com/watch?v=MsiyOAZrCNo", "source_canon_id": "A-002", "source_asset_slug": "i-was-early-again", "asset_format": "Long Form", "playlist": "Start Here", "playlist_slug": "start-here", "publish_status": "Published", "related_journal_title": "IWasEarlyAgain", "category": "Education", "visibility": "Public"},
  {"video_title": "Growth Systems vs Campaigns", "youtube_video_id": "6kB55gnGGHo", "video_url": "https://www.youtube.com/watch?v=6kB55gnGGHo", "source_canon_id": "A-003", "source_asset_slug": "growth-systems-vs-campaigns", "asset_format": "Long Form", "playlist": "NTA Principles", "playlist_slug": "nta-principles", "publish_status": "Published", "related_journal_title": "GrowthSystemsVsCampaigns", "category": "Education", "visibility": "Public"},
  {"video_title": "Campaigns vs Authority", "youtube_video_id": "6Toyby7CTsA", "video_url": "https://www.youtube.com/watch?v=6Toyby7CTsA", "source_canon_id": "A-004", "source_asset_slug": "campaigns-vs-authority", "asset_format": "Long Form", "playlist": "NTA Principles", "playlist_slug": "nta-principles", "publish_status": "Published", "related_journal_title": "CampaignsVsAuthority", "category": "Education", "visibility": "Public"},
  {"video_title": "The Future Belongs to Market Leaders", "youtube_video_id": "jNQXAC9IVRw", "video_url": "https://www.youtube.com/watch?v=jNQXAC9IVRw", "source_canon_id": "A-005", "source_asset_slug": "the-future-belongs-to-market-leaders", "asset_format": "Long Form", "playlist": "NTA Principles", "playlist_slug": "nta-principles", "publish_status": "Published", "related_journal_title": "TheFutureBelongsToMarketLeaders", "category": "Education", "visibility": "Public"},
  {"video_title": "Building Digital Trust", "youtube_video_id": "E5vE1kXlAhw", "video_url": "https://www.youtube.com/watch?v=E5vE1kXlAhw", "source_canon_id": "A-006", "source_asset_slug": "building-digital-trust", "asset_format": "Long Form", "playlist": "Building Trust", "playlist_slug": "building-trust", "publish_status": "Published", "related_journal_title": "BuildingDigitalTrust", "category": "Education", "visibility": "Public"},
  {"video_title": "Reputation Is Now a Growth Engine", "youtube_video_id": "BT3WY2WdVDY", "video_url": "https://www.youtube.com/watch?v=BT3WY2WdVDY", "source_canon_id": "A-007", "source_asset_slug": "reputation-is-now-a-growth-engine", "asset_format": "Long Form", "playlist": "Building Trust", "playlist_slug": "building-trust", "publish_status": "Published", "related_journal_title": "ReputationIsNowAGrowthEngine", "category": "Education", "visibility": "Public"},
  {"video_title": "The Hidden Cost of Outdated Marketing", "youtube_video_id": "jU_2Wae-_14", "video_url": "https://www.youtube.com/watch?v=jU_2Wae-_14", "source_canon_id": "A-014", "source_asset_slug": "hidden-cost-of-outdated-marketing", "asset_format": "Long Form", "playlist": "Building Better Businesses", "playlist_slug": "building-better-businesses", "publish_status": "Published", "related_journal_title": "TheHiddenCostOfOutdatedMarketing", "category": "Education", "visibility": "Public"},
  {"video_title": "Websites as Salespeople", "youtube_video_id": "elcnGAfYdgk", "video_url": "https://www.youtube.com/watch?v=elcnGAfYdgk", "source_canon_id": "A-015", "source_asset_slug": "websites-as-salespeople", "asset_format": "Long Form", "playlist": "Building Better Businesses", "playlist_slug": "building-better-businesses", "publish_status": "Published", "related_journal_title": "WebsitesAsSalespeople", "category": "Education", "visibility": "Public"},
  {"video_title": "Video Storytelling Builds Confidence", "youtube_video_id": "3_P36VrK9jc", "video_url": "https://www.youtube.com/watch?v=3_P36VrK9jc", "source_canon_id": "A-016", "source_asset_slug": "video-storytelling-builds-confidence", "asset_format": "Long Form", "playlist": "Building Better Businesses", "playlist_slug": "building-better-businesses", "publish_status": "Published", "related_journal_title": "VideoStorytellingBuildsConfidence", "category": "Education", "visibility": "Public"},
  {"video_title": "The Role of AI in Local Marketing", "youtube_video_id": "scPcJSMFn-E", "video_url": "https://www.youtube.com/watch?v=scPcJSMFn-E", "source_canon_id": "A-012", "source_asset_slug": "role-of-ai-in-local-marketing", "asset_format": "Long Form", "playlist": "Future of Marketing", "playlist_slug": "future-of-marketing", "publish_status": "Published", "related_journal_title": "TheRoleOfAIInLocalMarketing", "category": "Education", "visibility": "Public"},
  {"video_title": "AI Video Services Overview", "youtube_video_id": "FRVnWkBvZCM", "video_url": "https://www.youtube.com/watch?v=FRVnWkBvZCM", "source_canon_id": "S-005", "source_asset_slug": "AiVideos", "asset_format": "Long Form", "playlist": "Services", "playlist_slug": "services", "publish_status": "Published", "related_journal_title": "AiVideos", "category": "Education", "visibility": "Public"},
  {"video_title": "Website Rebuild Services", "youtube_video_id": "cbgGLgaBurs", "video_url": "https://www.youtube.com/watch?v=cbgGLgaBurs", "source_canon_id": "S-009", "source_asset_slug": "WebsiteRebuild", "asset_format": "Long Form", "playlist": "Services", "playlist_slug": "services", "publish_status": "Published", "related_journal_title": "WebsiteRebuildService", "category": "Education", "visibility": "Public"},
];

// ─── Canon Collections (10) ────────────────────────────────────────────────
export const SEED_COLLECTIONS = [
  {"slug": "start-here", "title": "Start Here", "subtitle": "Meet Rick Hesse \u2014 the man behind the mission", "purpose": "If you're new, start here. Understand who Rick is, why he built NTA, and the pattern that drives everything.", "introduction": "Welcome to the Rick Hesse Canon. These five articles tell the complete story: who Rick is, why he came back, and the principles that drive everything NTA builds. Read them in order \u2014 each one builds on the last.", "icon": "Compass", "color": "blue", "display_order": 1, "featured": true, "collection_type": "reader_journey", "entry_canon_ids": ["A-001", "A-002", "A-003", "A-004", "A-005"], "estimated_total_time": 20, "entry_count": 5, "status": "Published"},
  {"slug": "nta-principles", "title": "The NTA Principles", "subtitle": "The philosophy behind everything we build", "purpose": "The foundational beliefs that guide NTA.", "icon": "Lightbulb", "color": "amber", "display_order": 2, "featured": true, "collection_type": "reader_journey", "entry_canon_ids": ["A-003", "A-004", "A-005"], "status": "Published"},
  {"slug": "building-trust", "title": "Building Trust", "subtitle": "Trust is the currency of modern business", "purpose": "How local businesses earn, build, and protect trust in a digital world.", "icon": "Shield", "color": "emerald", "display_order": 3, "featured": false, "collection_type": "reader_journey", "entry_canon_ids": ["A-006", "A-007", "A-008", "A-009"], "status": "Published"},
  {"slug": "future-of-marketing", "title": "The Future of Marketing", "subtitle": "Where marketing is headed \u2014 and how to get there first", "purpose": "AI is rewriting the rules. These entries explain what changed and how small businesses stay visible.", "icon": "Rocket", "color": "purple", "display_order": 4, "featured": true, "collection_type": "reader_journey", "entry_canon_ids": ["A-014", "A-010", "A-012", "A-013", "A-011"], "status": "Published"},
  {"slug": "building-better-businesses", "title": "Building Better Businesses", "subtitle": "Practical strategies for growth", "purpose": "The tactical side of Rick's philosophy.", "icon": "Building2", "color": "orange", "display_order": 5, "featured": false, "collection_type": "reader_journey", "entry_canon_ids": ["A-015", "A-016", "A-017", "A-018"], "status": "Published"},
  {"slug": "from-ricks-desk", "title": "From Rick's Desk", "subtitle": "Personal reflections and founder wisdom", "purpose": "Rick's personal journal entries, reflections, and lessons learned.", "icon": "PenTool", "color": "rose", "display_order": 6, "featured": false, "collection_type": "reader_journey", "entry_canon_ids": ["A-001", "A-002"], "status": "Published"},
  {"slug": "nta-journal", "title": "The NTA Journal", "subtitle": "Ongoing insights and updates", "purpose": "The living record of NTA.", "icon": "BookOpen", "color": "cyan", "display_order": 7, "featured": false, "collection_type": "series", "entry_canon_ids": [], "status": "Published"},
  {"slug": "ai-learning-center", "title": "AI Learning Center", "subtitle": "Learn AI marketing at your own pace", "purpose": "Practical AI education for small business owners.", "icon": "GraduationCap", "color": "indigo", "display_order": 8, "featured": false, "collection_type": "topic", "entry_canon_ids": ["A-011", "A-014", "A-012", "A-013"], "status": "Published"},
  {"slug": "success-stories", "title": "Success Stories", "subtitle": "Real clients. Real results.", "purpose": "See what happens when local businesses commit to growth systems.", "icon": "Trophy", "color": "teal", "display_order": 9, "featured": true, "collection_type": "reader_journey", "entry_canon_ids": ["CS-001", "CS-002"], "status": "Published"},
  {"slug": "legacy", "title": "Legacy", "subtitle": "Building something that outlasts the founder", "purpose": "NTA isn't just a business \u2014 it's a system designed to outlive any single person.", "icon": "Landmark", "color": "red", "display_order": 10, "featured": false, "collection_type": "reader_journey", "entry_canon_ids": ["A-005", "A-003"], "status": "Published"},
];

// ─── Duplicate Groups ─────────────────────────────────────────────────────
export const DUPLICATE_GROUPS = [
  {"canonical": "S-014", "canonical_title": "Social Media Management", "secondaries": [{"id": "S-015", "title": "Social Media Marketing", "action": "merge"}], "reason": "Near-identical intent, keyword cannibalization risk"},
  {"canonical": "I-001", "canonical_title": "HVAC Marketing", "secondaries": [{"id": "I-002", "title": "HVAC Industry", "action": "merge"}], "reason": "Both target HVAC audience with overlapping keywords"},
  {"canonical": "S-008", "canonical_title": "Website Rebuild Service", "secondaries": [{"id": "S-009", "title": "Website Rebuilds NTA", "action": "redirect"}], "reason": "Three website rebuild pages dilute signals"},
];

// ─── NTA Journal Editions ─────────────────────────────────────────────────
// A Journal edition is a complete weekly publication, not an article alias.
// Keeping the launch edition here guarantees that the public archive remains
// available even before Base44 contains its first JournalIssue record.
export const SEED_JOURNAL_ENTRIES = [
{
  "subtitle": "Your listing isn’t something you set up once and forget.",
  "estimated_reading_time": "3 min",
  "introduction_headline": null,
  "introductory_message": null,
  "closing_message": "Continue with the full lesson, [Google Had My Business in the Wrong City](https://newtechadvertising.com/knowledge/ai-foundations/google-had-my-business-in-the-wrong-city), in the NTA Knowledge Library. Want to go through the whole checklist together? Join my free workshop, [Get Found on Google, Maps & AI](https://newtechadvertising.com/get-found-workshop), Thursday, January 14, noon to 1:00 p.m. Central. Half the hour is for your questions. Nothing to buy.",
  "editor_signature": "Rick Hesse",
  "selected_articles": [
    {
      "source_type": "KnowledgeLesson",
      "source_id": "ai-foundations-25",
      "title": "Google Had My Business in the Wrong City",
      "url": "https://newtechadvertising.com/knowledge/ai-foundations/google-had-my-business-in-the-wrong-city",
      "excerpt": "This fall, Google Maps had my business pinned in the Twin Cities. Here is how it happened, what moved it home, and three things to check on your own listing.",
      "reading_time": "5 min",
      "featured_image_url": null,
      "is_lead": true,
      "display_order": 0
    }
  ],
  "issue_number": 23,
  "volume": 1,
  "title": "Google Had My Business in the Wrong City",
  "slug": "issue-23-google-had-my-business-in-the-wrong-city",
  "date": "2026-12-29",
  "status": "Draft",
  "scheduled_date": null,
  "scheduled_time": "07:00",
  "from_ricks_desk": "Last week I asked you to check your Google Business Profile first. I should tell you what I found when I checked mine.\n\nThis fall, Google Maps had New Tech Advertising pinned in the Twin Cities. I work in Mason City, about 120 miles south. And I help businesses get found for a living.",
  "what_we_built": "I had done it myself. I listed whole states as my service area, thinking bigger was better, and Google centered me near Minneapolis. I had also added “AI Marketing Agency” to my business name, which Google doesn’t allow.\n\nI listed the towns I actually serve, with Mason City first. I put my name back the way people know it. On December 7, the pin moved home.",
  "what_we_learned": "Saving a change isn’t the same as seeing it on the map. You have to go back and look.\n\nI don’t know yet how much this fix alone will bring in. I’ll keep checking in January and tell you what I find.",
  "what_it_means_for_your_business": "Three things are worth checking first:\n\n- **Your main category.** Does it say what you really do?\n- **Your service area and hours.** Are they right today?\n- **Your name, phone and towns.** Do they match everywhere you’re listed?",
  "this_weeks_challenge": "Open Google Maps and search your business name and town. Look at it the way a customer would. Is the pin where it should be? Are your New Year’s hours right?\n\nFix the first wrong thing you find, and write down the date.\n\nOne fix at a time.",
  "summary": "This fall, Google Maps had my business pinned in the Twin Cities. Here is how it happened, what moved it home, and three things to check on your own listing.",
  "featured_image_url": "https://i.ytimg.com/vi/4XWQfU72Bpo/hqdefault.jpg",
  "category": "Founder Reflections",
  "series": null,
  "tags": [
    "Google Business Profile",
    "Google Maps",
    "getting found online"
  ],
  "related_article_ids": [],
  "related_video_ids": [],
  "related_video_url": "https://www.youtube.com/watch?v=4XWQfU72Bpo",
  "related_video_title": "Google Had My Business in the Wrong City | NTA Growth Show 23",
  "related_learning_lesson_ids": [
    "25"
  ],
  "related_service_slugs": [],
  "publishing_article_id": null,
  "canon_entry_id": null,
  "newsletter_sent": false,
  "newsletter_subject": "Google had my business in the wrong city",
  "subscriber_count": 0,
  "views": 0,
  "shares": 0,
  "author": "Rick Hesse",
  "featured": false,
  "cta_text": "Read the full lesson",
  "cta_url": "https://newtechadvertising.com/knowledge/ai-foundations/google-had-my-business-in-the-wrong-city",
  "created_date": "2026-12-28T12:40:00.000000Z",
  "id": "seed-journal-issue-23",
  "updated_date": "2026-12-28T12:40:00.000000Z"
},
{
  "subtitle": null,
  "estimated_reading_time": "3 min",
  "introduction_headline": null,
  "introductory_message": null,
  "closing_message": "Continue with the full lesson, [Google Was Looking at the Wrong Page](https://newtechadvertising.com/knowledge/ai-foundations/google-was-looking-at-the-wrong-page), in the NTA Knowledge Library. Want help checking your own business? Join my free workshop, [Get Found on Google, Maps & AI](https://newtechadvertising.com/get-found-workshop), Thursday, January 14, noon to 1:00 p.m. Central. Half the hour is for your questions. Nothing to buy.",
  "editor_signature": "Rick Hesse",
  "selected_articles": [
    {
      "source_type": "KnowledgeLesson",
      "source_id": "ai-foundations-24",
      "title": "Google Was Looking at the Wrong Page",
      "url": "https://newtechadvertising.com/knowledge/ai-foundations/google-was-looking-at-the-wrong-page",
      "excerpt": "Google was seeing my homepage when it visited one of my most important pages. Here’s what I did, and the real numbers a week later.",
      "reading_time": "6 min",
      "featured_image_url": null,
      "is_lead": true,
      "display_order": 0
    }
  ],
  "issue_number": 22,
  "volume": 1,
  "title": "Google Was Looking at the Wrong Page",
  "slug": "issue-22-google-was-looking-at-the-wrong-page",
  "date": "2026-12-22",
  "status": "Draft",
  "scheduled_date": null,
  "scheduled_time": "07:00",
  "from_ricks_desk": "Last week I told you I’d done months of work on my website and still wasn’t seeing traffic. I promised I’d check my numbers again and tell you what I found, either way.\n\nBefore I get to the numbers, I want to tell you about the hardest part. When I checked what Google actually saw on one of my most important pages, the one about showing up in AI answers, it wasn’t my page at all. Google was seeing my homepage.",
  "what_we_built": "That page wasn’t the only one. About 66 older addresses on my site were sending Google to my homepage too.\n\nI fixed what was mine. I pointed the important old addresses to the right pages, up to my website platform’s limit of 50 redirects. The page showing my homepage was a problem on the platform’s side, so I reported it plainly. It took a few rounds. On December 13, their team refreshed an old saved copy of the page, and Google could finally see the real thing. Then I asked Google to look at my most important pages again.",
  "what_we_learned": "It was discouraging. But the problem wasn’t my effort. Something between my website and Google was broken, and broken things can be found.\n\nHere is what my Search Console showed on December 20, comparing the last 28 days with the 28 days before:\n\n- My pages appeared in Google results about 1,460 times, up from 581.\n- Clicks went from 7 to 12.\n- Searching “New Tech Advertising” now brings up my site in about the second or third spot. Last week it didn’t show up.\n\nThose are small numbers, and it’s early. But the direction has turned.",
  "what_it_means_for_your_business": "When Google or AI gets your business wrong, it usually isn’t a judgment on your work. AI tools learn about you from what they can find and read. If Google sees the wrong page, or your hours and address don’t match everywhere, AI can repeat the mistake with confidence.",
  "this_weeks_challenge": "Ask an AI tool, like ChatGPT, three questions about your business:\n\n- What do we do?\n- Where are we?\n- When are we open?\n\nWrite down anything it gets wrong. Then check your Google Business Profile first. That’s usually where the fix starts.\n\nOne fix at a time.",
  "summary": "I found Google seeing my homepage when it visited one of my most important pages. Here’s what I did about it, and the real numbers a week later.",
  "featured_image_url": "https://i.ytimg.com/vi/jwniIvi9nbM/hqdefault.jpg",
  "category": "Founder Reflections",
  "series": null,
  "tags": [
    "getting found online",
    "Google Search Console",
    "AI search"
  ],
  "related_article_ids": [],
  "related_video_ids": [
    "6b2829324fe3623969106617"
  ],
  "related_video_url": "https://www.youtube.com/watch?v=jwniIvi9nbM",
  "related_video_title": "Google Was Looking at the Wrong Page | NTA Growth Show 22",
  "related_learning_lesson_ids": [
    "24"
  ],
  "related_service_slugs": [],
  "publishing_article_id": null,
  "canon_entry_id": null,
  "newsletter_sent": false,
  "newsletter_subject": "Google was looking at the wrong page",
  "subscriber_count": 0,
  "views": 0,
  "shares": 0,
  "author": "Rick Hesse",
  "featured": false,
  "cta_text": "Read the full lesson",
  "cta_url": "https://newtechadvertising.com/knowledge/ai-foundations/google-was-looking-at-the-wrong-page",
  "created_date": "2026-12-20T18:30:00.000000Z",
  "id": "seed-journal-issue-22",
  "updated_date": "2026-12-20T18:30:00.000000Z"
},
{
  "subtitle": null,
  "estimated_reading_time": "3 min",
  "introduction_headline": null,
  "introductory_message": null,
  "closing_message": "Continue with the full lesson, [I Did the Work. Why Wasn’t Anyone Finding Me?](https://newtechadvertising.com/knowledge/ai-foundations/i-did-the-work-why-wasnt-anyone-finding-me), in the NTA Knowledge Library.",
  "editor_signature": "Rick Hesse",
  "selected_articles": [
    {
      "source_type": "KnowledgeLesson",
      "source_id": "ai-foundations-23",
      "title": "I Did the Work. Why Wasn’t Anyone Finding Me?",
      "url": "https://newtechadvertising.com/knowledge/ai-foundations/i-did-the-work-why-wasnt-anyone-finding-me",
      "excerpt": "After months of work on my own website and almost no traffic, I took an honest look from the outside.",
      "reading_time": "6 min",
      "featured_image_url": null,
      "is_lead": true,
      "display_order": 0
    }
  ],
  "issue_number": 21,
  "volume": 1,
  "title": "I Did the Work. Why Wasn’t Anyone Finding Me?",
  "slug": "issue-21-i-did-the-work-why-wasnt-anyone-finding-me",
  "date": "2026-12-15",
  "status": "Draft",
  "scheduled_date": null,
  "scheduled_time": "07:00",
  "from_ricks_desk": "For months, I have worked on my own website so business owners could find it on Google and in AI answers. I wrote a lesson every week. I answered the questions owners ask me. I set up the technical pieces.\n\nLast week, I admitted something to myself. After all that work, I was not seeing traffic. Not a drop.\n\nSo I stopped adding and started looking. I checked my site from the outside, the way Google and a customer would see it.",
  "what_we_built": "The biggest problem had nothing to do with my writing. Google thought my business was in the Minneapolis area, because I had listed whole states as my service area. I had also added “AI Marketing Agency” to my business name, which Google doesn’t allow. To Google, I wasn’t a Mason City business at all.\n\nMy page titles used names I created. They mean something to me, but nobody searches for them. My homepage never said plainly what I do or where.\n\nI had also published a lot of pages quickly. Google left many of them out, and the pages people actually found weren’t the ones I expected.",
  "what_we_learned": "Effort isn’t the same as being found.\n\nI fixed my location, my service area and my business name. Each lesson now gets a search title written as a question an owner would ask. I’m putting fewer, stronger pages in front of Google, and showing real local work.\n\nI don’t have results to share yet. Search takes time. I’ll check again at the end of the month and tell you what I find, either way.",
  "what_it_means_for_your_business": "If your website isn’t bringing anyone in, more content may not be the answer. Start with the basics. Is your name, location and service area right, and the same everywhere? Does your website say what you do and where, in the words your customers would use?\n\nThose fixes are usually smaller than writing another page, and they can matter more.",
  "this_weeks_challenge": "Search for your business name and your town.\n\n- Does your website show up?\n- Where does Google place you on the map?\n- Would a customer recognize the words in your page titles?\n\nWrite down the one thing that surprised you. That is your first fix.\n\nOne fix at a time.",
  "summary": "After months of work on my own website and almost no traffic, I took an honest look from the outside. Here is what I found and what I’m changing.",
  "featured_image_url": "https://i.ytimg.com/vi/wUTqx24Be38/hqdefault.jpg",
  "category": "Founder Reflections",
  "series": null,
  "tags": [
    "getting found online",
    "Google Business Profile",
    "small business websites"
  ],
  "related_article_ids": [],
  "related_video_ids": [
    "6b2021caae017e1662af4bd6"
  ],
  "related_video_url": "https://www.youtube.com/watch?v=wUTqx24Be38",
  "related_video_title": "I Did the Work. Why Wasn't Anyone Finding Me? | NTA Growth Show 21",
  "related_learning_lesson_ids": [
    "23"
  ],
  "related_service_slugs": [],
  "publishing_article_id": null,
  "canon_entry_id": null,
  "newsletter_sent": false,
  "newsletter_subject": "I did the work. Why wasn’t anyone finding me?",
  "subscriber_count": 0,
  "views": 0,
  "shares": 0,
  "author": "Rick Hesse",
  "featured": false,
  "cta_text": "Read the full lesson",
  "cta_url": "https://newtechadvertising.com/knowledge/ai-foundations/i-did-the-work-why-wasnt-anyone-finding-me",
  "created_date": "2026-12-13T18:30:00.000000Z",
  "id": "seed-journal-issue-21",
  "updated_date": "2026-12-13T18:30:00.000000Z"
},
{
  "subtitle": null,
  "estimated_reading_time": "3 min",
  "introduction_headline": null,
  "introductory_message": null,
  "closing_message": "Continue with the full lesson, [A Good Conversation Is Only the Beginning](https://newtechadvertising.com/knowledge/what-a-lifetime-in-business-taught-me/a-good-conversation-is-only-the-beginning), in the NTA Knowledge Library.",
  "editor_signature": "Rick Hesse",
  "selected_articles": [
    {
      "source_type": "PublishingArticle",
      "source_id": "6b12e9b79f7faa1de4ae393f",
      "title": "A Good Conversation Is Only the Beginning",
      "url": "https://newtechadvertising.com/knowledge/what-a-lifetime-in-business-taught-me/a-good-conversation-is-only-the-beginning",
      "excerpt": "What client feedback is teaching me about carrying a useful conversation into completed work.",
      "reading_time": "8 min",
      "featured_image_url": null,
      "is_lead": true,
      "display_order": 0
    }
  ],
  "issue_number": 20,
  "volume": 1,
  "title": "A Good Conversation Is Only the Beginning",
  "slug": "issue-20-a-good-conversation-is-only-the-beginning",
  "date": "2026-12-08",
  "status": "Draft",
  "scheduled_date": null,
  "scheduled_time": "07:00",
  "from_ricks_desk": "Last week, I wrote about reminding myself to ask first. Before explaining what I think might help a business, I need to understand what the owner is working through.\n\nThis week, I have been thinking about what happens after that conversation. We find something worth doing. I prepare the work. Then the owner has something to consider.\n\nOne recent client relationship has been the kind I have hoped for for a long time. When I thought about what made the difference, the answer was simple: the feedback. After I do my work, the owner responds quickly with his thoughts or direction. We can keep moving forward.",
  "what_we_built": "That owner is using what I have built for the business. Our conversations continue as the work develops, and we have carried those conversations through to completed work.\n\nI bring my experience and what I have prepared. He brings his knowledge of the business and his response to what he sees. Together, those contributions help us understand the next step.\n\nThis experience is also helping me think about the working spaces I build for clients. I want the purpose, the work, the decisions, and the feedback to stay connected. When we return to a project, we should be able to understand where we left it.",
  "what_we_learned": "Feedback is part of the work.\n\nI have also left productive meetings, asked for information needed to explore an agreed direction, and found myself waiting for an answer. That can be frustrating. I want to continue, and a piece of information still needs to come from the business.\n\nSilence alone does not explain what is happening. It gives me a reason to examine my own part: Have I made the request clear? Have I explained what the answer will help us do? Do we have a practical way to continue?\n\nA response can be an approval, a correction, a question, or a different direction to consider. I need to remain willing to listen after I have put my own thought into the work.",
  "what_it_means_for_your_business": "When someone prepares work for your business, your response helps them understand how well it fits. You know things they may need to hear before they continue.\n\nYou can describe your reaction in ordinary language. What seems accurate? What needs more explanation? What is missing? If you need time to consider it, saying that helps both people plan.\n\nThe person presenting the work has a responsibility too. I should explain what stage the work is in and what I need you to consider. A rough idea and a finished piece ready for approval need different kinds of attention.\n\nAfter receiving your response, I should make clear what I understood and what comes next. That gives us another opportunity to catch a misunderstanding before carrying it further.",
  "this_weeks_challenge": "Choose one piece of work that involves another person. Ask yourself:\n\n- What does that person need from me to take the next step?\n- Is my question, concern, or direction clear enough to act on?\n- Do we know who is doing what next and when we will reconnect?\n\nGive the answer the attention you would give any other part of the work.\n\nA good first conversation gives us a beginning. The conversations that follow help us finish what we started.",
  "summary": "What client feedback is teaching me about carrying a useful conversation into completed work.",
  "featured_image_url": null,
  "category": "Founder Reflections",
  "series": null,
  "tags": [
    "client feedback",
    "business relationships",
    "collaboration"
  ],
  "related_article_ids": [
    "6b12e9b79f7faa1de4ae393f"
  ],
  "related_video_ids": [
    "6b1413128cb29442f9d1ad53"
  ],
  "related_video_url": "https://www.youtube.com/watch?v=whO2mGd4pss",
  "related_video_title": "A Good Conversation Is Only the Beginning | NTA Growth Show 20",
  "related_learning_lesson_ids": [
    "908"
  ],
  "related_service_slugs": [],
  "publishing_article_id": "6b12e9b79f7faa1de4ae393f",
  "canon_entry_id": null,
  "newsletter_sent": false,
  "newsletter_subject": "A Good Conversation Is Only the Beginning",
  "subscriber_count": 0,
  "views": 0,
  "shares": 0,
  "author": "Rick Hesse",
  "featured": false,
  "cta_text": "Read the full lesson",
  "cta_url": "https://newtechadvertising.com/knowledge/what-a-lifetime-in-business-taught-me/a-good-conversation-is-only-the-beginning",
  "created_date": "2026-12-04T16:26:56.539565Z",
  "id": "6b12e9d0121e82aba0acb89e",
  "updated_date": "2026-12-04T16:26:56.539568Z"
},
{
  "subtitle": "Begin with one real question. Choose a useful guide, apply one idea, and consider what you learn.",
  "estimated_reading_time": "3 min read",
  "introduction_headline": "Start with the question in front of you",
  "introductory_message": "There is plenty to read about running a business and using AI. Deciding which idea deserves your attention can be harder than finding another resource.\n\nI have three free guides available through New Tech Advertising. Each begins with a different kind of question. I want you to be able to find the one that fits what you are trying to understand.\n\nBefore opening a book, take a moment to put that question into words. What is happening in your business? What would you like to understand more clearly? What piece of work would you like to improve?\n\nThat gives your reading a purpose.",
  "closing_message": "Take the time you need. Begin with something that matters to you, and see what you can put to work.",
  "editor_signature": "Rick Hesse",
  "selected_articles": [
    {
      "source_type": "PublishingArticle",
      "source_id": "",
      "title": "A Book for the Question You Are Working Through",
      "url": "https://newtechadvertising.com/knowledge/a-book-for-the-question-you-are-working-through",
      "excerpt": "Three NTA guides offer different places to begin. Start with a real question, connect an idea to your own business, and choose one practical step you can review.",
      "reading_time": "7 min read",
      "is_lead": true,
      "display_order": 1
    },
    {
      "source_type": "Custom",
      "source_id": "ai-curious",
      "title": "AI Curious?",
      "url": "https://newtechadvertising.com/ai-curious?utm_source=nta_journal&utm_medium=email&utm_campaign=rick_books_202612&utm_content=journal_ai_curious",
      "excerpt": "A starting point for everyday questions about AI, with practical examples and room for your own judgment.",
      "reading_time": null,
      "featured_image_url": null,
      "is_lead": false,
      "display_order": 2
    },
    {
      "source_type": "Custom",
      "source_id": "better-business-book",
      "title": "The Better Business Building Book",
      "url": "https://newtechadvertising.com/better-business-book?utm_source=nta_journal&utm_medium=email&utm_campaign=rick_books_202612&utm_content=journal_better_business",
      "excerpt": "Lessons about customers, trust, relationships, and the systems that support the work.",
      "reading_time": null,
      "featured_image_url": null,
      "is_lead": false,
      "display_order": 3
    },
    {
      "source_type": "Custom",
      "source_id": "practical-ai-for-small-business",
      "title": "Practical AI for Small Business",
      "url": "https://newtechadvertising.com/practical-ai-for-small-business?utm_source=nta_journal&utm_medium=email&utm_campaign=rick_books_202612&utm_content=journal_practical_ai",
      "excerpt": "Where AI could help with communication, follow-up, and recurring work in a business.",
      "reading_time": null,
      "featured_image_url": null,
      "is_lead": false,
      "display_order": 4
    }
  ],
  "featured_video": null,
  "issue_number": 18,
  "volume": 1,
  "title": "A Book for the Question You Are Working Through",
  "slug": "issue-18-a-book-for-the-question-you-are-working-through",
  "date": "2026-12-01",
  "status": "Published",
  "scheduled_date": null,
  "scheduled_time": "07:00",
  "from_ricks_desk": "There is plenty to read about running a business and using AI. Deciding which idea deserves your attention can be harder than finding another resource.\n\nI have three free guides available through New Tech Advertising. Each begins with a different kind of question. I want you to be able to find the one that fits what you are trying to understand.\n\nBefore opening a book, take a moment to put that question into words. What is happening in your business? What would you like to understand more clearly? What piece of work would you like to improve?\n\nThat gives your reading a purpose.",
  "what_we_built": "The three NTA guides offer different places to begin:\n\n- [AI Curious?](https://newtechadvertising.com/ai-curious?utm_source=nta_journal&utm_medium=email&utm_campaign=rick_books_202612&utm_content=journal_ai_curious) explores everyday questions about AI, practical examples, checking answers, privacy, and keeping your judgment involved.\n- [The Better Business Building Book](https://newtechadvertising.com/better-business-book?utm_source=nta_journal&utm_medium=email&utm_campaign=rick_books_202612&utm_content=journal_better_business) draws on my business experience to examine customers, trust, relationships, and useful systems.\n- [Practical AI for Small Business](https://newtechadvertising.com/practical-ai-for-small-business?utm_source=nta_journal&utm_medium=email&utm_campaign=rick_books_202612&utm_content=journal_practical_ai) looks at how AI could support real work, including communication, follow-up, and recurring tasks.\n\nYou can choose the starting point that is most useful to you. Each book page explains the guide and how to get it.",
  "what_we_learned": "A useful idea needs a connection to the way your business actually works.\n\nImagine reading about customer communication while people keep asking what is included in a service. That question gives you something specific to examine. You can review your current explanation, talk with the people who answer customers, and identify what needs to be clearer.\n\nThe book contributes a principle. You contribute knowledge of the service, the customers, and the people doing the work.\n\nIf AI helps prepare a revised explanation, someone who knows the facts still needs to review it. Your judgment remains part of putting the idea to work.",
  "what_it_means_for_your_business": "Start with a question you recognize from an ordinary day. It does not have to sound polished.\n\n“Customers keep asking about this.”\n\n“We lose track of this part of the work.”\n\n“I want to understand what I can trust in an AI answer.”\n\nUse that question to guide your reading. When an idea seems useful, decide what a small first step could look like in your own situation.\n\nAlso consider who should review the work and what you could observe afterward. With a customer explanation, you might ask your team whether it helps them answer clearly and notice which questions customers still ask.\n\nThat gives you a way to learn from what you try.",
  "this_weeks_challenge": "Choose one question you are working through. Open the guide that seems closest to it and read a section.\n\nThen write three short notes:\n\n- The idea I want to explore.\n- The next step I can take.\n- What I will look for to decide whether it helped.\n\nKeep those notes where you can find them when you return to the work. You may need to adjust your first idea. What you learn can help you decide where to go next.",
  "summary": "Three NTA guides offer different places to begin. Start with a real question, connect an idea to your own business, and choose one practical step you can review.",
  "featured_image_url": null,
  "featured_image_prompt": null,
  "category": "Business Growth",
  "series": null,
  "tags": [
    "Books",
    "AI",
    "Business Growth",
    "Human Judgment"
  ],
  "related_article_ids": [],
  "related_video_ids": [],
  "related_learning_lesson_ids": [
    "a-book-for-the-question-you-are-working-through"
  ],
  "related_service_slugs": [],
  "publishing_article_id": "6b0eeeae910073b07ed42562",
  "canon_entry_id": null,
  "newsletter_sent": false,
  "newsletter_subject": "A book for the question you are working through",
  "subscriber_count": 0,
  "views": 0,
  "shares": 0,
  "author": "Rick Hesse",
  "featured": false,
  "cta_text": "Read the complete lesson",
  "cta_url": "https://newtechadvertising.com/knowledge/a-book-for-the-question-you-are-working-through",
  "created_date": "2026-11-25T20:51:53.179000",
  "id": "6b074a7ab4c06f358920d641",
  "updated_date": "2026-11-28T16:43:28.136000",
  "created_by_id": "6a7215451eb90dc843a94547",
  "is_sample": false
},
{
  "id": "6b0adf77fd7e1381851a12db",
  "issue_number": 19,
  "volume": 1,
  "title": "I Still Have to Remind Myself to Ask First",
  "subtitle": "Let the other person's answer shape the conversation.",
  "slug": "issue-19-i-still-have-to-remind-myself-to-ask-first",
  "date": "2026-12-01",
  "status": "Published",
  "estimated_reading_time": "3 min read",
  "closing_message": "What helps you feel understood when someone offers your business advice? Take a moment to consider it, or reply and share your thoughts.\n\nRick Hesse\nNew Tech Advertising",
  "editor_signature": "Rick Hesse",
  "selected_articles": [
    {
      "source_type": "PublishingArticle",
      "source_id": "6b0adf634c938a8262a38008",
      "title": "I Still Have to Remind Myself to Ask First",
      "url": "https://newtechadvertising.com/knowledge/what-a-lifetime-in-business-taught-me/i-still-have-to-remind-myself-to-ask-first",
      "excerpt": "Rick Hesse reflects on a recent sales call and the habit he still catches in himself: presenting an idea before understanding the other person's situation. He explores how listening helps people discover a useful first step together.",
      "reading_time": "8 min read",
      "featured_image_url": null,
      "is_lead": true,
      "display_order": 1
    }
  ],
  "from_ricks_desk": "Recently, someone contacted me about services similar to ones I already offer. Before agreeing to a call, I asked whether she was interested in selling me something or looking for support with her advertising. I explained that I offered the services she was presenting.\n\nShe replied, “I may have some leads for you.”\n\nThat gave me a reason to speak with her. When the call began, she launched into what her company did, without showing interest in my business.\n\nThe experience made me look at myself. Throughout my career, I presented ideas through the particular media I represented. I would see possibilities and explain how what I offered might help.\n\nI still catch myself doing it. An idea seems clear to me, and I can start explaining before I understand what the other person is struggling with. That is why I still need the reminder to ask first.",
  "what_we_built": "I developed this week's Knowledge Library lesson, “I Still Have to Remind Myself to Ask First,” from that experience and the questions it raised about my own work.\n\nThe lesson explores how a conversation can help us understand where our ideas fit in someone else's situation. It is a reminder I want to carry into my work at NTA, where I have plenty of possibilities to explain and still need to understand which ones would be useful to the person in front of me.",
  "what_we_learned": "Experience helps me notice opportunities. A first look at a business still leaves a lot to understand about its history, pressures, and priorities.\n\nImagine seeing an opportunity to attract more customers, then learning that the owner is struggling to respond to the inquiries already coming in. Organizing those responses may be where the owner wants to begin.\n\nTheir answer needs to influence my recommendation. It may change the idea, its timing, or the next question I ask.\n\nThat is the reminder I am taking from this: asking first matters when I give the answer room to change what happens next.",
  "what_it_means_for_your_business": "You may recognize this in your own conversations with customers. You know your work, see a possible solution, and want to explain it. Taking time to understand their concern helps you decide how your experience can serve them.\n\nI find it useful to ask what they have already tried, where the difficulty shows up, and what they wish would happen differently. Then I can explain what I think I heard and ask whether I understood correctly.\n\nSometimes a first step becomes clear quickly. Sometimes we need another conversation.\n\nThe outcome I want is that we agree to continue the conversation and discover their next step or what they want to work on first. I believe trust can begin when someone feels their concerns are being taken seriously and their answers affect the direction we take.",
  "this_weeks_challenge": "In your next conversation with a customer or prospective client, give yourself a moment before presenting an idea. Ask what they are trying to work through, and let their answer guide your next question.\n\nAfterward, consider:\n\n- What did I learn about what matters to this person?\n- How did that influence what I suggested?\n- Did we find a useful reason to continue?\n\nI will be asking myself those questions, too. I still have ideas to offer. I want them to grow from a conversation in which the other person has been heard.",
  "summary": "A recent sales call made me examine my own habit of explaining an idea before understanding the other person's situation. This week, I explore how listening can help us discover a useful place to begin together.",
  "featured_image_url": "https://i.ytimg.com/vi/-0QjRQ0ZeAc/hqdefault.jpg",
  "category": "Founder Reflections",
  "series": "NTA Journal",
  "tags": [
    "NTA Point of View",
    "listening",
    "customer discovery",
    "sales conversations",
    "trust"
  ],
  "related_article_ids": [
    "6b0adf634c938a8262a38008"
  ],
  "related_video_ids": [
    "6b0da5a760e5160ccf76a463"
  ],
  "related_learning_lesson_ids": [
    "what-a-lifetime-in-business-taught-me/i-still-have-to-remind-myself-to-ask-first"
  ],
  "related_service_slugs": [],
  "publishing_article_id": "6b0adf634c938a8262a38008",
  "author": "Rick Hesse",
  "featured": false,
  "cta_text": "Read the full lesson",
  "cta_url": "https://newtechadvertising.com/knowledge/what-a-lifetime-in-business-taught-me/i-still-have-to-remind-myself-to-ask-first",
  "related_video_url": "https://www.youtube.com/watch?v=-0QjRQ0ZeAc",
  "related_video_title": "I Still Have to Remind Myself to Ask First | NTA Growth Show 19"
},
{
  "subtitle": "Experience, judgment, and seeing how everything fits together",
  "estimated_reading_time": "3 min read",
  "introduction_headline": null,
  "introductory_message": null,
  "closing_message": "You can [read the complete Knowledge Library lesson](https://newtechadvertising.com/knowledge/ai-foundations/the-person-behind-the-ai-matters) or [watch the Growth Show conversation](https://www.youtube.com/watch?v=0WvTalkYedk). [Open the episode and related resources](https://newtechadvertising.com/growth-show/the-person-behind-the-ai-matters) to keep exploring the idea.",
  "editor_signature": "Rick Hesse",
  "selected_articles": [
    {
      "source_type": "KnowledgeLibrary",
      "source_id": "ai-foundations/the-person-behind-the-ai-matters",
      "title": "The Person Behind the AI Matters",
      "url": "https://newtechadvertising.com/knowledge/ai-foundations/the-person-behind-the-ai-matters",
      "excerpt": "Experience, judgment, connections, and continued learning shape useful work with AI. The business owner’s knowledge belongs in that work.",
      "reading_time": "7 min read",
      "featured_image_url": null,
      "is_lead": true,
      "display_order": 1
    }
  ],
  "issue_number": 17,
  "volume": 1,
  "title": "The Person Behind the AI Matters",
  "slug": "issue-17-the-person-behind-the-ai-matters",
  "date": "2026-11-23",
  "status": "Published",
  "from_ricks_desk": "A thought came to me as I was thinking about my work: “Nobody can build what I build because they are not me.”\n\nThe more I considered it, the more I understood what I meant. My experiences come into the work with me. So do the questions I ask, the connections I see, and what I’m continually learning.\n\nAnother person may see something I miss. I may recognize a possibility they haven’t considered. And when I work with a business owner, their experience becomes part of what we build together.\n\nThat is why the person behind the AI matters.",
  "what_we_built": "The work we’re developing with Appliance Outlet is an example. We’re bringing together Scratch and the Appliance Guy, store footage, the phrase “Perfect is overpriced,” and a jingle. I’m thinking about how the personality, message, sound, and actual store can support a recognizable presence.\n\nI’m also thinking about what those pieces could make possible. A longer video can provide material for shorter pieces. A character can introduce an offer or explain a helpful tip. A campaign can send someone to the website for more information.\n\nThis project is still taking shape. Feedback about a voice, a movement, or the footage helps us improve the next version. The client brings knowledge of the store and its customers. I bring ideas about how to connect that knowledge with the possibilities I’m learning.",
  "what_we_learned": "Years ago, I could see that building websites was becoming easier and more accessible. I started thinking about where my contribution would fit as the tools changed.\n\nI still ask that question. Keeping pace takes learning, trying things, finding limitations, and deciding what may be useful to the people I work with.\n\nSometimes that helps me recognize a need before an owner has put it into words. Then we talk about it. Their priorities, time, and resources help determine whether it deserves attention now.\n\nExperience helps me ask better questions. Continued learning gives us more possibilities to consider.",
  "what_it_means_for_your_business": "Your experience belongs in the work, too. You know what customers ask, where your team gets stuck, what you’ve already tried, and what matters to you.\n\nBring that knowledge into the conversation when you use AI or work with someone who does. It helps you judge whether an idea fits your business.\n\nThe last Journal was called “I Build With AI. AI Doesn’t Build for Me.” This week, I’m looking more closely at what each of us brings to that work. I still need to understand the problem, provide context, check the result, and keep shaping the work with the client.\n\nEach addition should have a useful purpose and a clear connection to what the business needs.",
  "this_weeks_challenge": "Choose one project or idea you’re considering. Before choosing another tool, write a few words in response to these questions:\n\n1. What do we need to improve for the customer or the business?\n2. How should this connect with what we already have?\n3. What would we look at to know whether it is helping?\n\nBring those answers into your next conversation about the project. They give you a starting point and a way to review what you build.\n\nI explore this further in the Knowledge Library lesson, [The Person Behind the AI Matters](https://newtechadvertising.com/knowledge/ai-foundations/the-person-behind-the-ai-matters).\n\nWe bring what we know, learn what we need, and keep shaping the work together.\n\n—Rick",
  "summary": "Your experience, your questions, and the connections you see help shape useful work. Rick Hesse uses the developing Appliance Outlet work to explore experience, continued learning, and the client’s own knowledge.",
  "featured_image_url": "https://i.ytimg.com/vi/0WvTalkYedk/hqdefault.jpg",
  "category": "Founder Reflections",
  "series": null,
  "tags": [
    "AI",
    "Experience",
    "Human judgment",
    "Client collaboration",
    "Appliance Outlet"
  ],
  "related_article_ids": [],
  "related_video_ids": [
    "6b0319be9c162780d22420f4"
  ],
  "related_video_url": "https://www.youtube.com/watch?v=0WvTalkYedk",
  "related_video_title": "The Person Behind the AI Matters | NTA Growth Show 17",
  "related_learning_lesson_ids": [],
  "related_service_slugs": [],
  "publishing_article_id": null,
  "canon_entry_id": null,
  "author": "Rick Hesse",
  "featured": true,
  "cta_text": "Read the Knowledge Library lesson",
  "cta_url": "https://newtechadvertising.com/knowledge/ai-foundations/the-person-behind-the-ai-matters",
  "id": "6b02ee5d06134954a6025290"
},
{
  "subtitle": "When building gets easier, experience and judgment matter more.",
  "estimated_reading_time": null,
  "introduction_headline": null,
  "introductory_message": null,
  "closing_message": "[Watch Episode 16 of the NTA Growth Show](https://youtu.be/UZb4zC5_g7A)\n\nExplore more practical lessons in the [NTA Knowledge Library](https://newtechadvertising.com/knowledge).",
  "editor_signature": null,
  "selected_articles": [],
  "featured_video": {
    "source_id": "UZb4zC5_g7A",
    "source_type": "YouTube",
    "title": "I Build With AI... AI Doesn't Build for Me | NTA Growth Show",
    "url": "https://youtu.be/UZb4zC5_g7A",
    "duration": null,
    "description": "Rick Hesse and the Free AI Guy discuss why AI-assisted production still needs human experience and judgment.",
    "cta_text": "Watch Episode 16"
  },
  "issue_number": 16,
  "volume": 1,
  "title": "I Build With AI. AI Doesn't Build for Me.",
  "slug": "issue-16-i-build-with-ai",
  "date": "2026-11-17",
  "status": "Published",
  "from_ricks_desk": "I've been watching website building get easier for more than a decade. I knew the day was coming when almost anyone could put a website together. AI has accelerated that change. But I don't believe easier building means the thinking behind it has become less important. It means the opposite. I build with AI. AI doesn't build for me.",
  "what_we_built": "This week I developed a lesson and Growth Show conversation about how I work with AI. The Free AI Guy and I talk about the difference between making something quickly and understanding what a business actually needs.",
  "what_we_learned": "A website is not the business strategy. AI can help write code, organize content, and create pages. It cannot replace the years of experience, relationships, questions, and judgment that tell me what needs to be built and why.",
  "what_it_means_for_your_business": "Before asking AI to build a website or marketing system, ask what problem you're trying to solve. Who are you helping? What does a customer need to understand? How will you know the finished work is useful? Let AI help you build, but keep your judgment in the process.",
  "this_weeks_challenge": "Think of one task you're asking AI to do. Can you explain why that task matters to your customer or business? If not, spend a little time on that question before generating another result.",
  "summary": "Rick Hesse explains why easier AI-assisted building increases the importance of experience, judgment and understanding a business's real needs.",
  "featured_image_url": null,
  "featured_image_prompt": null,
  "category": "AI & Technology",
  "series": "NTA Journal",
  "tags": [
    "AI",
    "small business",
    "websites",
    "human judgment",
    "NTA Growth Show"
  ],
  "related_article_ids": [],
  "related_video_ids": [],
  "related_learning_lesson_ids": [],
  "related_service_slugs": [],
  "publishing_article_id": null,
  "canon_entry_id": null,
  "views": 0,
  "shares": 0,
  "author": "Rick Hesse",
  "featured": false,
  "cta_text": "Watch Episode 16",
  "cta_url": "https://youtu.be/UZb4zC5_g7A",
  "id": "seed-journal-issue-16",
  "related_video_url": "https://youtu.be/UZb4zC5_g7A",
  "related_video_title": "I Build With AI... AI Doesn't Build for Me | NTA Growth Show"
},
{
  "issue_number": 15,
  "volume": 1,
  "title": "Can AI Understand Your Business?",
  "slug": "issue-15-can-ai-understand-your-business",
  "date": "2026-11-10",
  "status": "Published",
  "from_ricks_desk": "I’ve been working through a question on my own New Tech Advertising website:\n\nWhen someone asks an AI system about something my business knows, sells, or does, can that system understand my information well enough to use it?\n\nThat’s the practical question behind GEO, or Generative Engine Optimization.\n\nPeople are asking search tools questions that sound like conversations. Who can help with this problem? What should I know before buying? What would work for a business like mine?\n\nThe system then tries to put together an answer.\n\nSEO still matters. Our websites still need to work, and our information still needs to be accessible and accurate. GEO adds another consideration: how clearly does the whole website explain the business and what it knows?",
  "what_we_built": "On the NTA website, we have been building the information system behind that understanding—not merely adding another page or another acronym.\n\nWe worked from real customer questions and clear answers. We examined what happens when a page moves or does not exist. We looked at what a search crawler receives when it first reaches a page, which can differ from what I see after the website finishes loading in my browser.\n\nWe also connected authorship, dates, lessons, articles, videos, and services so they contribute to one understandable picture of the business. The GEO lesson, this Journal teaching, and this week’s Growth Show carry that same source idea. In the episode, the Free AI Guy and I talk through what it means for a small business.",
  "what_we_learned": "Working on NTA helped me see that search visibility depends on the whole information system.\n\nThe words matter. The technology matters. The relationships among the pages matter. Then comes verification, because making a change does not tell us whether it worked.\n\nGEO is not a magic switch, and it does not make SEO unnecessary. It gives us another reason to make useful business knowledge accessible, understandable, trustworthy, and verifiable.",
  "what_it_means_for_your_business": "Your own experience belongs in that system.\n\nThink about the questions customers keep asking you. The mistakes you’ve seen. The problems that return. The things you’ve learned by doing the work that do not appear in a product brochure.\n\nThat knowledge can help someone make a better decision. But people and search systems need a way to find and understand it.\n\nA conversation can be the starting point. Talk through a customer’s question, explain your answer, and give an example from your work. AI can help organize what you said. Then read it, correct it, and make sure it reflects your experience. Your judgment still matters.",
  "this_weeks_challenge": "Choose one question a customer asks you regularly.\n\nExplain the answer as though that customer were sitting across the table. Include something you’ve learned from experience. If the answer depends on the situation, explain that too.\n\nNow look at your website. Could someone find that answer there? Would it make sense to a person who does not already know your business?\n\nThat gives you a practical place to begin. Once the information is there, the next step is checking that search systems can actually reach it and assessing how they use it.",
  "summary": "Rick Hesse explains GEO in practical terms: make the business’s knowledge accessible, understandable, useful, trustworthy, and verifiable. Start with one real customer question, explain it from experience, and check whether people and search systems can reach the answer.",
  "category": "AI & Technology",
  "series": "NTA Journal",
  "tags": [
    "GEO",
    "AI search",
    "small business SEO",
    "business knowledge",
    "NTA Point of View"
  ],
  "related_video_url": "https://youtu.be/8PQyPhqT_LE",
  "related_video_title": "What Is GEO? Getting Your Business Ready for AI Search",
  "cta_text": "Read the full GEO lesson",
  "cta_url": "https://newtechadvertising.com/knowledge/ai-foundations/what-is-geo-getting-your-business-ready-for-ai-search",
  "introductory_message": null,
  "introduction_headline": null,
  "subtitle": "What GEO means, why your experience matters, and one useful place to start.",
  "selected_articles": [
    {
      "source_type": "KnowledgeLibrary",
      "source_id": "ai-foundations/what-is-geo-getting-your-business-ready-for-ai-search",
      "title": "What Is GEO? Getting Your Business Ready for AI Search",
      "url": "https://newtechadvertising.com/knowledge/ai-foundations/what-is-geo-getting-your-business-ready-for-ai-search",
      "excerpt": "A plain-language lesson about making business knowledge accessible and understandable for people and AI-assisted search.",
      "reading_time": "10 min read",
      "featured_image_url": null,
      "is_lead": true,
      "display_order": 1
    }
  ],
  "closing_message": "Nobody can promise that an AI system will recommend a particular business. The systems and their answers change.\n\nWe can work on what we control: useful answers, accurate information, clear organization, and a website that works. Then we can check what happens and keep learning.\n\n[Read the full lesson: What Is GEO? Getting Your Business Ready for AI Search](https://newtechadvertising.com/knowledge/ai-foundations/what-is-geo-getting-your-business-ready-for-ai-search)\n\n[Watch this week’s Growth Show: What Is GEO?](https://newtechadvertising.com/growth-show/what-is-geo-getting-your-business-ready-for-ai-search)",
  "author": "Rick Hesse",
  "editor_signature": "Rick Hesse",
  "featured_image_url": null
},
{
  "issue_number": 14,
  "volume": 1,
  "title": "Issue 14 Follow-up: The Growth Show Is Ready",
  "subtitle": "The video that goes with Tuesday’s Journal",
  "slug": "issue-14-ai-seo-growth-show-video-follow-up",
  "date": "2026-11-06",
  "status": "Published",
  "author": "Rick Hesse",
  "editor_signature": "Rick Hesse",
  "newsletter_subject": "Issue 14 follow-up: Sorry for the delay—the Growth Show is ready",
  "newsletter_sent": false,
  "summary": "A follow-up to NTA Journal Issue 14: apologies for the delayed video. The Growth Show conversation that goes with Tuesday’s lesson is ready to watch.",
  "introduction_headline": "Sorry for the delay—the Growth Show is ready",
  "introductory_message": "I’m sorry I didn’t have the Growth Show video ready to include when I sent Issue 14 on Tuesday.",
  "from_ricks_desk": "I’m sorry I didn’t have the Growth Show video ready to include when I sent Issue 14 on Tuesday.\n\nIt’s ready now. In “I Asked AI to SEO My Website. Why Wasn’t That Enough?” the Free AI Guy and I talk through what I learned about asking better questions, understanding the problem, and checking whether the work actually did what we expected.\n\nThis is the video that goes with Tuesday’s lesson. You can watch the conversation below, or read the full lesson on the website.",
  "what_we_learned": "",
  "this_weeks_challenge": "",
  "cta_text": "Watch the Growth Show",
  "cta_url": "https://newtechadvertising.com/growth-show/i-asked-ai-to-seo-my-website-why-wasnt-that-enough#watch",
  "featured_video": {
    "source_id": "wIRtYpEMyD4",
    "source_type": "YouTube",
    "title": "I Asked AI to SEO My Website. Why Wasn’t That Enough? | NTA Growth Show",
    "url": "https://youtu.be/wIRtYpEMyD4",
    "duration": "4:50",
    "description": "Rick Hesse and the Free AI Guy discuss what repeated SEO work taught Rick about asking better questions, understanding the problem, and checking whether a change actually worked.",
    "cta_text": "Watch the episode"
  },
  "selected_articles": [
    {
      "source_type": "KnowledgeLibrary",
      "source_id": "ai-foundations/i-asked-ai-to-seo-my-website-why-wasnt-that-enough",
      "title": "I Asked AI to SEO My Website. Why Wasn’t That Enough?",
      "url": "https://newtechadvertising.com/knowledge/ai-foundations/i-asked-ai-to-seo-my-website-why-wasnt-that-enough",
      "excerpt": "The full lesson behind this Growth Show conversation.",
      "reading_time": "8–10 min read",
      "is_lead": true,
      "display_order": 1
    }
  ],
  "related_learning_lesson_ids": [
    "ai-foundations/i-asked-ai-to-seo-my-website-why-wasnt-that-enough"
  ],
  "related_video_ids": [
    "6ae9f639fbb037c64632066d"
  ],
  "related_video_url": "https://youtu.be/wIRtYpEMyD4",
  "related_video_title": "I Asked AI to SEO My Website. Why Wasn’t That Enough? | NTA Growth Show",
  "closing_message": "[Watch the Growth Show](https://newtechadvertising.com/growth-show/i-asked-ai-to-seo-my-website-why-wasnt-that-enough#watch) · [Read the full lesson](https://newtechadvertising.com/knowledge/ai-foundations/i-asked-ai-to-seo-my-website-why-wasnt-that-enough) · [Return to Tuesday’s Issue 14](https://newtechadvertising.com/journal/issue-14-i-asked-ai-to-seo-my-website-why-wasnt-that-enough)\n\nHave a question about using AI in your business? Reply to this email.",
  "category": "AI & Technology",
  "series": "NTA Journal Follow-up",
  "tags": [
    "AI",
    "SEO",
    "Growth Show",
    "human judgment",
    "verification"
  ],
  "id": "seed-journal-issue-14-video-follow-up"
},
{
  "subtitle": "What one year of working with AI taught me about better questions and human judgment",
  "estimated_reading_time": "4 min read",
  "introduction_headline": "Getting an answer is not the same as understanding the problem",
  "introductory_message": null,
  "closing_message": "Read the complete lesson: [I Asked AI to SEO My Website. Why Wasn’t That Enough?](https://newtechadvertising.com/knowledge/ai-foundations/i-asked-ai-to-seo-my-website-why-wasnt-that-enough).\n\n[Watch the finished Growth Show episode](https://newtechadvertising.com/growth-show/i-asked-ai-to-seo-my-website-why-wasnt-that-enough#watch).\n\n[Explore the NTA Knowledge Library](https://newtechadvertising.com/knowledge).",
  "editor_signature": "Rick Hesse",
  "selected_articles": [
    {
      "source_type": "KnowledgeLibrary",
      "source_id": "ai-foundations/i-asked-ai-to-seo-my-website-why-wasnt-that-enough",
      "title": "I Asked AI to SEO My Website. Why Wasn't That Enough?",
      "url": "https://newtechadvertising.com/knowledge/ai-foundations/i-asked-ai-to-seo-my-website-why-wasnt-that-enough",
      "excerpt": "Why asking AI to optimize a website is not enough by itself—and how better questions, verification, experience, and human judgment improve the work.",
      "reading_time": "8–10 min read",
      "featured_image_url": null,
      "is_lead": true,
      "display_order": 1
    }
  ],
  "featured_video": {
    "source_id": "wIRtYpEMyD4",
    "source_type": "YouTube",
    "title": "I Asked AI to SEO My Website. Why Wasn’t That Enough? | NTA Growth Show",
    "url": "https://youtu.be/wIRtYpEMyD4",
    "duration": "4:50",
    "description": "Rick Hesse and the Free AI Guy discuss what repeated SEO work taught Rick about asking better questions, understanding the problem, and checking whether a change actually worked.",
    "cta_text": "Watch the Growth Show"
  },
  "issue_number": 14,
  "volume": 1,
  "title": "I Asked AI to SEO My Website. Why Wasn't That Enough?",
  "slug": "issue-14-i-asked-ai-to-seo-my-website-why-wasnt-that-enough",
  "date": "2026-11-03",
  "status": "Published",
  "scheduled_date": null,
  "scheduled_time": "07:00",
  "from_ricks_desk": "Over the last year, I've probably asked ChatGPT at least half a dozen times to SEO my website.\n\nAnd we did things. We changed titles, worked on descriptions, improved content, looked at keywords, dealt with indexing, and fixed pages.\n\nSo I could have reasonably assumed: **We've already done the SEO.**\n\nThen I started digging deeper into AI search and GEO, and I discovered something that taught me a much bigger lesson about AI: we hadn't finished the job.\n\nI don't think the useful conclusion is that AI failed. ChatGPT was helping me solve the problem I gave it. The bigger issue was that I didn't completely understand the problem yet.\n\nThat's what I want to share this week.",
  "what_we_built": "This week, I went deeper into what search engines and AI systems actually receive from a website—not just what the page looks like to a person.\n\nThat meant looking at things like crawler behavior, redirects, real 404 responses, initial HTML, structured information, and how lessons, articles, videos, and services reinforce one another.\n\nThe work reminded me that saying \"SEO my website\" can cover a hundred different questions. The quality of the result depends partly on whether we know which questions still need to be asked.",
  "what_we_learned": "A prompt is limited by what we understand well enough to ask about.\n\nIf I don't know a technical issue exists, I probably won't put it in my prompt. If I don't know something should be verified, I may accept the first answer. If I don't understand how the pieces fit together, I may optimize one piece while missing the system around it.\n\nAI can help accelerate learning and expertise. But it doesn't remove the need for judgment.\n\nOne of the most useful rules I'm learning is simple: **Do the work. Then check the work.**",
  "what_it_means_for_your_business": "You do not have to become an expert in every technical detail before using AI.\n\nStart with a real business problem. Let AI help you investigate, explain, compare, and work through it. But don't confuse receiving an answer with fully understanding the problem.\n\nAsk what changed. Ask what was verified. Ask what may still be missing. As your understanding improves, your questions improve too.\n\nThat is where AI becomes more useful—not just because it gives better answers, but because it helps you learn what question to ask next.",
  "this_weeks_challenge": "Take one thing you've recently asked AI to help you with.\n\nLook at the result and ask: **What have we actually checked?**\n\nIf you can't answer that yet, you've found a useful next question.\n\nDo the work. Then check the work. Let what you learn guide the next step.",
  "summary": "Rick Hesse shares what deeper SEO and GEO work taught him about AI: getting an answer is not the same as understanding the problem, and better results come from better questions, human judgment, and verification.",
  "featured_image_url": null,
  "featured_image_prompt": null,
  "category": "AI & Technology",
  "series": "NTA Journal",
  "tags": [
    "AI",
    "SEO",
    "GEO",
    "human judgment",
    "verification",
    "NTA Point of View"
  ],
  "related_article_ids": [],
  "related_video_ids": [
    "6ae9f639fbb037c64632066d"
  ],
  "related_learning_lesson_ids": [
    "ai-foundations/i-asked-ai-to-seo-my-website-why-wasnt-that-enough"
  ],
  "related_service_slugs": [],
  "publishing_article_id": null,
  "canon_entry_id": null,
  "newsletter_sent": true,
  "newsletter_subject": "I Asked AI to SEO My Website. Why Wasn't That Enough?",
  "subscriber_count": 0,
  "views": 0,
  "shares": 0,
  "author": "Rick Hesse",
  "featured": false,
  "cta_text": "Read the full lesson",
  "cta_url": "https://newtechadvertising.com/knowledge/ai-foundations/i-asked-ai-to-seo-my-website-why-wasnt-that-enough",
  "related_video_url": "https://youtu.be/wIRtYpEMyD4",
  "related_video_title": "I Asked AI to SEO My Website. Why Wasn’t That Enough? | NTA Growth Show"
},
{
  "issue_number": 13,
  "volume": 1,
  "title": "From Ideas to Finished Work",
  "subtitle": "What I’m learning about putting AI to work",
  "slug": "issue-13-from-ideas-to-finished-work",
  "date": "2026-10-25",
  "status": "Published",
  "summary": "A practical lesson from Rick’s own work: preserve ideas, agree on useful tasks, make progress visible, and check what actually got finished.",
  "category": "AI & Technology",
  "series": "NTA Journal",
  "tags": [
    "practical AI",
    "business workflow",
    "human judgment",
    "NTA Point of View"
  ],
  "author": "Rick Hesse",
  "editor_signature": "Rick Hesse",
  "introduction_headline": "From Ideas to Finished Work",
  "estimated_reading_time": "3 min read",
  "newsletter_subject": "When AI helps you think, what helps the work get finished?",
  "newsletter_sent": false,
  "featured": false,
  "cta_text": "Read the full lesson: From Ideas to Finished Work",
  "cta_url": "https://newtechadvertising.com/knowledge/ai-foundations/from-ideas-to-finished-work",
  "closing_message": "Read the complete lesson, [From Ideas to Finished Work](https://newtechadvertising.com/knowledge/ai-foundations/from-ideas-to-finished-work).\n\n[Watch Growth Show 13](https://newtechadvertising.com/growth-show/from-ideas-to-finished-work#watch) · [Listen to the complete podcast](https://newtechadvertising.com/growth-show/from-ideas-to-finished-work#listen)\n\n[Explore the NTA Knowledge Library](https://newtechadvertising.com/knowledge).",
  "related_learning_lesson_ids": [
    "ai-foundations/from-ideas-to-finished-work"
  ],
  "related_article_ids": ["6ae0a32e0231f55b1dadbe90"],
  "related_video_ids": ["6adf5286b5d2d79c6784d173"],
  "related_video_url": "https://www.youtube.com/watch?v=wFRRiJu-DHs",
  "related_video_title": "From Ideas to Finished Work | Putting AI to Work | NTA Growth Show 13",
  "featured_video": {
    "source_id": "wFRRiJu-DHs",
    "source_type": "YouTube",
    "title": "From Ideas to Finished Work | Putting AI to Work | NTA Growth Show 13",
    "url": "https://www.youtube.com/watch?v=wFRRiJu-DHs",
    "description": "Rick Hesse and the Free AI Guy discuss preserving ideas, agreeing on useful tasks, making progress visible, and verifying that the work is finished.",
    "cta_text": "Watch Growth Show 13"
  },
  "related_service_slugs": [],
  "selected_articles": [
    {
      "source_type": "KnowledgeLibrary",
      "source_id": "ai-foundations/from-ideas-to-finished-work",
      "title": "From Ideas to Finished Work",
      "url": "https://newtechadvertising.com/knowledge/ai-foundations/from-ideas-to-finished-work",
      "excerpt": "Rick Hesse shares what babysitting tabs and chasing approvals taught him about carrying ideas into useful, finished work.",
      "reading_time": "6 min read",
      "is_lead": true,
      "display_order": 1
    }
  ],
  "from_ricks_desk": "I want to keep pouring in my ideas. I also want the work that comes out of those conversations to get finished.\n\nThat has become a very practical question for me. I have been working across open tabs, going back and forth, responding to approval requests, and checking whether the next step actually happened.\n\nI find myself babysitting the tabs.\n\nI teach by doing, and this is part of the lesson I am learning: a useful conversation needs a dependable way to carry the agreed work forward.",
  "what_we_built": "My Working Brain is the place I want to preserve my thinking and connect it to decisions, projects, and work. I want to be able to speak an idea while it is fresh and come back to it with its meaning intact.\n\nSome thoughts need time to develop. Others lead to a task we decide to carry out. The process needs to respect both.\n\nWhen something becomes a task, I want one place to see what we agreed to do, where it stands, and what it needs next. That remains something I am building and testing in my own work.",
  "what_we_learned": "The phrase “Let’s work on that” leaves plenty of room for misunderstanding.\n\nSuppose an owner wants a short article answering a common customer question. A clearer agreement would identify the approved information to use, where to save the article, and when to bring it back for review.\n\nNow we can recognize a completed drafting task. Publishing the article remains another step unless it was also authorized.\n\nThis is what I mean by approving the flow: understanding the work, agreeing on its boundaries, and allowing the preparation to proceed. Some access and confirmation prompts still interrupt that process today. I want to be honest about what remains unfinished.",
  "what_it_means_for_your_business": "Start with the work your business needs to get done. Where does it lose momentum? What keeps coming back to you because the next step is unclear?\n\nYou may need a better handoff, a clear review point, or one place to find the result.\n\nAsk what finished would look like for that task. A draft prepared, an email sent, a page published, and a customer response are different outcomes. The record should say which one actually happened.\n\nThat is part of the Digital Growth Office I am building toward: business knowledge, people, tools, and work connected well enough to serve the business together.",
  "this_weeks_challenge": "Choose one small task that already matters to your business.\n\nWrite down the result you want, the information to use, the work you are authorizing, where the result belongs, and when you need to review it. Give that task one place to be tracked.\n\nThen follow it through. Could you find the result? Was it clear when you needed to decide something? Did you spend less time chasing the work?\n\nThat is the test I care about in my own business: can I keep contributing ideas, make the decisions that need my judgment, and reliably see the agreed work reach completion?"
},
{
  "subtitle": "Representation or Deception? Using AI Without Misleading People",
  "estimated_reading_time": "3 min read",
  "introduction_headline": "Representation or Deception?",
  "closing_message": "Read the complete lesson: https://newtechadvertising.com/knowledge/truth-about-business-growth/representation-or-deception-using-ai-without-misleading-people\n\nWatch the Growth Show Episode 12: https://youtu.be/uKf9f_JFju8\n\nRead the Journal: https://newtechadvertising.com/journal/issue-12-representation-or-deception",
  "editor_signature": "Rick Hesse",
  "selected_articles": [
    {
      "source_type": "KnowledgeLibrary",
      "source_id": "truth-about-business-growth/representation-or-deception-using-ai-without-misleading-people",
      "title": "Representation or Deception? Using AI Without Misleading People",
      "url": "https://newtechadvertising.com/knowledge/truth-about-business-growth/representation-or-deception-using-ai-without-misleading-people",
      "excerpt": "The difference between truthful AI representation and misleading claims.",
      "reading_time": "6 min read",
      "featured_image_url": null,
      "is_lead": true,
      "display_order": 1
    }
  ],
  "issue_number": 12,
  "volume": 1,
  "title": "When Does AI Help You Tell the Truth—and When Does It Mislead?",
  "slug": "issue-12-representation-or-deception",
  "date": "2026-10-20",
  "status": "Published",
  "scheduled_time": "07:00",
  "from_ricks_desk": "I've been thinking about something that comes up whenever people see a video, image, or article made with AI.\n\n**Does using AI make it dishonest?**\n\nI don't think so. I use AI to help develop my own thoughts and show my work. I read it, correct it, and decide what I am willing to put my name on.\n\nBut there's another side to that. If I create a testimonial from a customer who doesn't exist, or make an illustration look like footage of something that never happened, I'm not simply using a tool. I'm giving people a reason to believe something false.\n\nThat's the difference I want us to understand.\n\nBefore I publish, I try to ask three things:\n\n- What did I mean?\n- What did I actually show?\n- What will someone reasonably believe when they see it?\n\nThe last question matters. I can intend to be honest and still leave a misleading impression.\n\nMy approach is simple: show the work, tell the truth about what it is, and keep a human being responsible for the result.\n\nThat's the lesson we're exploring this week in the Knowledge Library: **Representation or Deception? Using AI Without Misleading People.**\n\nYou don't need to reject AI to work honestly. You need to know what you're saying, what you're showing, and what you're asking people to believe.\n\n— Rick Hesse",
  "what_we_built": "A practical six-question human review for AI-assisted content: verify the message, remove unsupported facts or testimonials, check whether an illustration could be mistaken for evidence, confirm permission, add clarity where needed, and remain willing to explain how the piece was made.",
  "what_we_learned": "**Intention, expression, and perception** can differ. A good intention doesn't prevent a misleading impression.",
  "what_it_means_for_your_business": "Before publishing AI-assisted material, check the claims, make clear what is illustrative, and ask what a customer could reasonably believe.",
  "this_weeks_challenge": "If a customer asked you, **“Is this real?”**, could you give a clear and honest answer?",
  "summary": "Rick Hesse explains how AI can truthfully represent ideas without inventing evidence, and why human review must consider the audience's understanding.",
  "category": "AI & Technology",
  "series": "NTA Journal",
  "tags": [
    "AI representation",
    "trust",
    "truthful marketing",
    "NTA Point of View"
  ],
  "related_article_ids": ["6ad76a555684b2dbb9dac6c0"],
  "related_video_ids": ["uKf9f_JFju8"],
  "related_learning_lesson_ids": [
    "truth-about-business-growth/representation-or-deception-using-ai-without-misleading-people"
  ],
  "related_service_slugs": [],
  "publishing_article_id": "6ad76a555684b2dbb9dac6c0",
  "newsletter_sent": false,
  "newsletter_subject": "When Does AI Help You Tell the Truth—and When Does It Mislead?",
  "subscriber_count": 0,
  "views": 0,
  "shares": 0,
  "author": "Rick Hesse",
  "featured": false,
  "cta_text": "Read the full Knowledge Library lesson",
  "cta_url": "https://newtechadvertising.com/knowledge/truth-about-business-growth/representation-or-deception-using-ai-without-misleading-people",
  "featured_video": {
    "url": "https://youtu.be/uKf9f_JFju8",
    "title": "Representation or Deception? Using AI Without Misleading People | Growth Show Ep. 12",
    "source_id": "uKf9f_JFju8"
  },
  "related_video_url": "https://youtu.be/uKf9f_JFju8",
  "related_video_title": "Representation or Deception? Using AI Without Misleading People | Growth Show Ep. 12"
},
{
  "issue_number": 11,
  "volume": 1,
  "title": "Show Me Before You Sell Me",
  "subtitle": "What the Appliance Outlet proposal process helped me see",
  "slug": "issue-11-show-me-before-you-sell-me",
  "date": "2026-10-13",
  "status": "Published",
  "newsletter_subject": "Show me before you sell me",
  "newsletter_sent": false,
  "author": "Rick Hesse",
  "editor_signature": "Rick Hesse",
  "introduction_headline": "Show Me Before You Sell Me",
  "estimated_reading_time": "4 min read",
  "summary": "Rick Hesse shares how the Appliance Outlet conversations, demonstration, scope, costs, and next steps shaped a useful proposal.",
  "category": "Business Growth",
  "series": "NTA Journal",
  "tags": [
    "business proposal",
    "discovery",
    "NTA Point of View"
  ],
  "from_ricks_desk": "Last week, I wrote about business owners being tired of being sold. This week, I want to show how I've been trying to make that conversation more useful.\n\nI've been developing a proposal for Appliance Outlet Super Center. It became a detailed process, and I liked the way it flowed. Each conversation helped make the next part clearer.\n\nIt began with understanding the business.\n\nAppliance Outlet has retail and wholesale customers. Individual appliances can have different conditions, prices, locations, and selling terms. That information matters to the customer, and it matters to anyone trying to market what's available.\n\nScott brought his understanding of advertising, sales, and inventory. Don brought questions about parts, purchasing, tracking, and financial controls. Listening to both helped me see how much of the work needed to connect.\n\nThat is something worth remembering when you hire someone to help your business. Different people may understand different parts of the same problem. A useful proposal ought to reflect what those people know.\n\nThen we gave the conversation something concrete.\n\nWe developed a demonstration around the business process. Inventory, appliance information, and wholesale-group preparation became things we could examine and discuss.\n\nThat changes a conversation. People can point to something and explain what is missing, what needs to work differently, or what would help their team.\n\nThose corrections help shape the work. They also help shape the proposal.\n\nAs we continued, I wanted the scope to explain the digital marketing responsibility clearly: content creation, posting, scheduling, advertising management, tracking, and improvement, connected with the website and the business behind it.\n\nThe proposal also needed to make the money understandable. Initial setup had its own scope and acceptance point. Continuing service had its own starting point. Advertising dollars were separate from the fee for creating and managing the work.\n\nThat separation matters. A monthly service fee doesn't tell an owner how much will be spent running ads. Both need to be explained.\n\nThen came the practical path into working together: reviewing the agreement, understanding the payment steps, providing materials, and knowing what happens next. We worked on a private place for the business to contribute photos, videos, documents, and creative ideas.\n\nThe proposal was becoming a connected experience. What we heard shaped what we showed. What we showed helped clarify the scope. The scope helped explain the cost and the next decisions.\n\nI want to be clear about what this example shows. It documents the development of a proposal. A demonstration, an accepted agreement, a working implementation, and a measured business result are different stages. Each needs its own evidence.\n\nWhat I liked was having a reason for each step.\n\nIf you're considering a proposal for your business, here are a few questions I'd take into the conversation:\n\n- Can I recognize my business in what you're proposing?\n- Can you show me something that helps me understand the work?\n- What still needs my input or further testing?\n- What is included, what costs extra, and what counts as acceptance?\n- What happens after I decide to proceed?\n\nYou shouldn't have to learn every piece of software to understand what you're buying. You should be able to understand the purpose, participate in the decisions, and see how the work is developing.\n\nThat's the next part of the conversation I wanted to have after last week's lesson. When an owner says, \"Show me,\" we have an opportunity to make the work visible enough for a useful decision.",
  "cta_text": "Read: Show Me Before You Sell Me",
  "cta_url": "https://newtechadvertising.com/knowledge/truth-about-business-growth/show-me-before-you-sell-me",
  "closing_message": "Read the complete lesson, [Show Me Before You Sell Me](https://newtechadvertising.com/knowledge/truth-about-business-growth/show-me-before-you-sell-me).\n\n[Watch Episode 11 of the NTA Growth Show](https://youtu.be/HHFhZ-WJuaw), where the Free AI Guy and I discuss how a useful proposal takes shape.",
  "related_learning_lesson_ids": [
    "truth-about-business-growth/show-me-before-you-sell-me"
  ],
  "related_video_ids": [
    "HHFhZ-WJuaw"
  ],
  "publishing_article_id": "6acd387d74b52b52094b74aa",
  "selected_articles": [
    {
      "reading_time": "8 min read",
      "display_order": 1,
      "is_lead": true,
      "source_type": "PublishingArticle",
      "source_id": "6acd387d74b52b52094b74aa",
      "title": "Show Me Before You Sell Me",
      "excerpt": "Rick Hesse follows the Appliance Outlet proposal process from discovery and demonstration to clear scope, costs, acceptance, and onboarding.",
      "url": "https://newtechadvertising.com/knowledge/truth-about-business-growth/show-me-before-you-sell-me"
    }
  ],
  "id": "seed-journal-issue-11",
  "featured_video": {
    "url": "https://youtu.be/HHFhZ-WJuaw",
    "title": "Show Me Before You Sell Me | NTA Growth Show — Episode 11",
    "type": "youtube"
  },
  "related_video_url": "https://youtu.be/HHFhZ-WJuaw",
  "related_video_title": "Show Me Before You Sell Me | NTA Growth Show — Episode 11"
},
  {
  "issue_number": 10,
  "volume": 1,
  "title": "A Better Way to Buy Advertising",
  "subtitle": "Knowledge first. Then decide what to buy.",
  "slug": "issue-10-a-better-way-to-buy-advertising",
  "date": "2026-10-06",
  "status": "Published",
  "newsletter_subject": "Business owners are tired of being sold",
  "newsletter_sent": false,
  "author": "Rick Hesse",
  "editor_signature": "Rick Hesse",
  "introduction_headline": "A Better Way to Buy Advertising",
  "estimated_reading_time": "3 min read",
  "summary": "Rick Hesse draws on both sides of the advertising dollar to explain a better buying conversation: understand the business, ask five useful questions, and remain free to decide.",
  "category": "Business Growth",
  "series": "NTA Journal",
  "tags": [
    "buying advertising",
    "knowledge first",
    "NTA Point of View"
  ],
  "from_ricks_desk": "Something came together for me this week that I've been trying to explain for a long time.\n\nI bought advertising for my store in the 1980s. In the 1990s, I sold it. I've been on both sides of that dollar exchange, and the frustration behind this week's article has been with me for decades.\n\nThis isn't something I learned this morning. It's something I've carried for years. What finally came together was the language.\n\nWe've spent decades teaching people how to sell advertising. Maybe it's time somebody taught small-business owners how to buy it.\n\nThat sentence gets to the heart of what I mean.\n\nThe owner doesn't need another person explaining why their advertising package is wonderful. The owner needs to understand whether that package fits the business, what it is supposed to accomplish, and what happens after somebody responds.\n\nI'm not against advertising. I've sold it. I'm not suggesting every salesperson is the problem, either. I'm asking whether we can start the conversation somewhere different.\n\nInstead of beginning with what we have to sell, let's begin with what the business needs.\n\nAnd knowledge first doesn't mean asking you to learn another profession. It means helping you understand enough to make a decision without having to become an expert in every advertising choice.\n\nIn the full article, I walk through five questions: What are we trying to accomplish? Why does this fit our customers and our situation? What happens after someone responds? What are we really committing to? And how will we judge what happens?\n\nYou should be able to understand the answers. You should also be able to say yes, take a smaller first step, or decide not yet.\n\nI think this is one of the most important things I've written about advertising because it finally explains the kind of help I want to offer a business owner.\n\nNot a better way to sell you something. A better way to help you decide.\n\nKnowledge first. Then decide what to buy.",
  "selected_articles": [
    {
      "reading_time": "9 min read",
      "display_order": 1,
      "is_lead": true,
      "source_type": "PublishingArticle",
      "source_id": "6ac38ae01da8b49dc1015856",
      "title": "Business Owners Are Tired of Being Sold",
      "excerpt": "Rick Hesse draws on buying advertising in the 1980s and selling it in the 1990s to explain five questions owners can ask before buying.",
      "featured_image_url": null,
      "url": "https://newtechadvertising.com/knowledge/truth-about-business-growth/business-owners-are-tired-of-being-sold"
    }
  ],
  "cta_text": "Read: Business Owners Are Tired of Being Sold",
  "cta_url": "https://newtechadvertising.com/knowledge/truth-about-business-growth/business-owners-are-tired-of-being-sold",
  "closing_message": "Read the complete lesson, [Business Owners Are Tired of Being Sold](https://newtechadvertising.com/knowledge/truth-about-business-growth/business-owners-are-tired-of-being-sold).\n\n[Watch Episode 10 of the NTA Growth Show](https://youtu.be/814-k8Tl-LE), where the Free AI Guy and I talk through a better way to buy advertising.\n\nKnowledge first. Then decide what to buy.",
  "related_learning_lesson_ids": [
    "truth-about-business-growth/business-owners-are-tired-of-being-sold"
  ],
  "related_video_ids": [
    "814-k8Tl-LE"
  ],
  "related_video_url": "https://youtu.be/814-k8Tl-LE",
  "related_video_title": "Business Owners Are Tired of Being Sold | NTA Growth Show — Episode 10",
  "publishing_article_id": "6ac38ae01da8b49dc1015856",
  "id": "seed-journal-issue-10"
},
  {
    "id": "seed-journal-issue-9",
    "issue_number": 9,
    "volume": 1,
    "title": "Start With the Work, Then Choose the AI",
    "subtitle": "Putting AI to work begins with understanding the people and the business.",
    "slug": "issue-9-start-with-the-work-then-choose-the-ai",
    "summary": "Rick Hesse traces how an ongoing conversation became the NTA AI team and a more useful way to preserve business ideas. His practical starting point for a small business: understand the people and the work, then choose a specific job for AI.",
    "date": "2026-09-28",
    "status": "Published",
    "category": "AI & Technology",
    "series": "NTA Journal",
    "tags": [
      "small business AI",
      "business workflows",
      "NTA AI team",
      "people and businesses"
    ],
    "author": "Rick Hesse",
    "editor_signature": "Rick Hesse",
    "featured": true,
    "featured_image_url": null,
    "views": 0,
    "newsletter_sent": false,
    "newsletter_subject": "The NTA Journal #9: Start With the Work, Then Choose the AI",
    "estimated_reading_time": "5 min read",
    "introduction_headline": "Start With the Work, Then Choose the AI",
    "introductory_message": "Putting AI to work begins with understanding the people and the business.",
    "from_ricks_desk": "I've spent nearly two years working with different AIs. At first, I could see work I wanted them to help me do, but they often couldn't keep up with the conversation or hold enough of the larger picture. I tried other models, learned where each helped, and watched the capabilities improve.\n\nI didn't set out with a plan to build an AI team. I was trying to solve real problems and make the work useful.\n\nWhile reading a lesson we were preparing from our conversations, I kept stopping to capture an idea before I lost it. More than once, I read a little farther and found that the draft had already answered my question or moved in the direction I was about to suggest. My own words still mattered. But it showed me what an ongoing conversation, correction, and preserved context can do: the work can begin to fit the way a person thinks.",
    "what_we_built": "I've been developing what I call the **NTA AI team**. The point is not to put a roomful of models in front of a business owner. It is to understand a real piece of work, give each capability a specific job where it helps, and keep a person responsible for checking the result and making the decisions.\n\nI also need that kind of continuity in my own work. Ideas come while I'm reading or working on something else. If I leave them in a chat and never carry them forward, they disappear from the work. My Working Brain is where I preserve the thought, the decision, and the next step so I can return to it. I'm still improving that process; it has reminded me that useful AI depends on a clear handoff as much as on a clever answer.",
    "what_we_learned": "I've spent a lifetime trying to understand people and businesses. That helps me work with AI: I notice when an answer misses what someone meant or how a business actually operates, ask a better question, and keep the real work at the center.\n\nWhen somebody brings me a business idea, I want to know who needs it, what it costs to deliver, how customers find it, and what happens after a customer says yes. I've asked those questions through years of business, advertising, and sometimes failure. They concern people's livelihoods. They deserve more than an attractive answer on a screen.\n\nAI did not give me that experience. It is becoming a way to put more of it to work. I can talk through a problem, organize what we learn, and prepare a lesson, website answer, process, or next step. Then I still have to read it, correct what doesn't fit, and decide whether it would actually help a person.",
    "what_it_means_for_your_business": "Every business has its own people, customers, and way of working. The owner should be able to explain the business in a familiar way and understand what is being proposed. Employees and customers know things a public website cannot show. Their knowledge belongs in the conversation before we choose the technology.\n\nStart with one customer request and follow it from beginning to end. Who receives it? What information is needed? Where does it wait? Who decides what happens next? What does the customer experience while waiting?\n\nOnce you know where the work gets stuck, you can make a better decision about whether AI would help and what job it should do. You might find the first fix is a clearer handoff or a better follow-up habit.",
    "this_weeks_challenge": "Choose one request that your business handles often. Ask the person who receives it and the person who completes it what gets missed between them. Write down one question customers keep asking and one point where the work waits. Then decide what a clearer human handoff would solve before adding a tool.",
    "closing_message": "**Start with the business and the people; then give the technology a job.**\n\nRead the complete Knowledge Library lesson, [How Do You Put AI to Work in a Real Business?](https://newtechadvertising.com/knowledge/ai-foundations/how-do-you-put-ai-to-work-in-a-real-business).\n\nWatch this week's NTA Growth Show: [I Didn't Set Out to Build an AI Team](https://youtu.be/rbqIiynd1zo).\n\n— Rick",
    "selected_articles": [
      {
        "reading_time": null,
        "display_order": 1,
        "is_lead": true,
        "source_type": "KnowledgeLibrary",
        "source_id": "how-do-you-put-ai-to-work-in-a-real-business",
        "title": "How Do You Put AI to Work in a Real Business?",
        "excerpt": "The complete lesson behind this Journal edition.",
        "featured_image_url": null,
        "url": "https://newtechadvertising.com/knowledge/ai-foundations/how-do-you-put-ai-to-work-in-a-real-business"
      }
    ],
    "related_video_url": "https://youtu.be/rbqIiynd1zo",
    "related_video_title": "I Didn't Set Out to Build an AI Team | The NTA Growth Show",
    "related_learning_lesson_ids": [
      "how-do-you-put-ai-to-work-in-a-real-business"
    ],
    "cta_text": "Read the complete Knowledge Library lesson",
    "cta_url": "https://newtechadvertising.com/knowledge/ai-foundations/how-do-you-put-ai-to-work-in-a-real-business"
  },
{
  id: 'seed-journal-issue-8',
  issue_number: 8,
  volume: 1,
  title: 'Your Business Already Knows More Than You Think',
  subtitle: 'Automation is the last step, not the first.',
  slug: 'issue-8-your-business-already-knows-more-than-you-think',
  summary: 'One of the greatest values of AI for a small business may be helping the business use what it already knows. Before automating, learn how the business works, capture its knowledge, find the gaps, improve the process, and then automate what actually makes sense.',
  date: '2026-09-22',
  status: 'Published',
  category: 'Business Growth',
  series: 'NTA Journal',
  tags: ['small business AI', 'business automation', 'business knowledge', 'business growth', 'NTA Point of View'],
  author: 'Rick Hesse',
  editor_signature: 'Rick Hesse',
  featured: true,
  featured_image_url: null,
  views: 0,
  newsletter_sent: false,
  newsletter_subject: 'The NTA Journal #8: Automation Is the Last Step, Not the First',
  estimated_reading_time: '6 min read',
  introduction_headline: 'Start With the Business, Not the AI',
  introductory_message: `One of the greatest values of AI for a small business may be helping the business use what it already knows.`,
  from_ricks_desk: `I've spent somewhere around 45 years thinking about businesses and how they grow.

I've owned businesses. I've worked with small-business owners. During my years in advertising, I wasn't interested only in selling somebody an ad. I wanted to understand the business.

How did it make money? What did it sell? Who were its customers? What did the owner want to accomplish? What could the business afford to spend? What was normal for that industry? What was working? What wasn't?

Over the years, you begin to recognize patterns.

But I've discovered something interesting since I began working with AI.

**AI didn't give me that experience. It helps me use more of the experience I already have.**`,
  what_we_built: `I Don't Remember Everything I Know

When I'm sitting across from a business owner, I'm listening. The conversation moves, and I may know ten other questions I should ask without remembering all ten at that moment. Three hours later, I'll think, *I should have asked about that.*

AI has changed that for me. I can use it to help capture the conversation, organize what I've learned, connect it with other things we've already discussed and bring back important questions or steps I might otherwise have remembered later.

And I began realizing the same thing is true inside almost every small business.

Your Business Knows Things You May Not Be Capturing

The owner knows things. The person answering the telephone knows things. Your salesperson knows things. The technician working in somebody's home knows things. The employee dealing with customers every day knows things. And your customers are constantly telling you things.

What questions do customers ask over and over? What information gets missed when somebody calls? Where does that information get written down? Who follows up? Does one employee answer a customer's question differently than another employee?

A tremendous amount of business knowledge is sitting in people's heads, buried in emails and text messages, scattered among different software programs or simply disappearing in conversations.

Your business may already know much of what it needs to know to improve. The problem is that nobody has connected it all.`,
  what_we_learned: `Start With the Business, Not the AI

I don't believe the first question should be: What can we automate?

First, I want to understand the business. What do you do every day? What happens when a customer calls? What information do you collect? Where does it go? How do you follow up? How do you deliver the product or service? Where are people getting frustrated? What does the owner want to accomplish? Where are things falling through the cracks?

Only after we understand those things can we intelligently decide where AI, automation, a website, better software or simply a better process belongs.

Otherwise, we can end up automating broken pieces. Sometimes that just makes the broken process happen faster.

Automation Is the Last Step, Not the First

First, listen. Then understand. Organize what you've learned. Find the gaps. Improve the process. Get the right people on the same page. Then automate the parts that actually should be automated.

AI doesn't know your business. You do. Your employees do. Your customers do.`,
  what_it_means_for_your_business: `Two companies in the same industry can have completely different problems. One may need a better website. Another may think it needs a website when its bigger problem is what happens after a lead comes in. Another may have good people but no consistent way of sharing information. Another may have an owner carrying half the business around in his or her head.

That's why I don't think you start with a predetermined AI solution. You ask good questions. You listen. You learn how the business actually works. Then you bring back what you've learned and begin figuring out the next appropriate step together.

AI can help capture knowledge that used to disappear. A repeated customer question might become better website information, employee training, a video, a sales answer or a new service idea. One conversation can connect with another. Patterns become easier to see.`,
  this_weeks_challenge: `Before you ask what AI can do for your business, ask a different question:

**What does my business already know that we're not using?**

Ask your employees. Listen to your customers. Look at the questions that keep coming up. Look at the problems that keep repeating. Look at what you explain over and over. Look at what only one person in the company seems to know.

That's where I would start.`,
  selected_articles: [],
  featured_video: {
    source_id: 'T4fPojz2RmI',
    source_type: 'YouTube',
    title: 'Automation Is the Last Step, Not the First | NTA Growth Show',
    url: 'https://youtu.be/T4fPojz2RmI',
    duration: '',
    description: 'Rick Hesse and the AI Guy discuss why a business should understand its people, knowledge, workflow and problems before automating them.',
    cta_text: "Watch this week's NTA Growth Show",
  },
  related_article_ids: [],
  related_video_ids: ['T4fPojz2RmI'],
  related_video_url: 'https://youtu.be/T4fPojz2RmI',
  related_video_title: 'Automation Is the Last Step, Not the First | NTA Growth Show',
  cta_text: "Watch this week's NTA Growth Show",
  cta_url: 'https://youtu.be/T4fPojz2RmI',
  closing_message: `Your next growth opportunity may not come from teaching AI something it found on the Internet.

It may come from finally capturing, connecting and using the knowledge that's been inside your business all along.

**That's the NTA Point of View.**

Watch this week's NTA Growth Show: [Automation Is the Last Step, Not the First](https://youtu.be/T4fPojz2RmI).`,
}, {
  id: 'seed-journal-issue-7',
  issue_number: 7,
  volume: 1,
  title: 'Are You Building a Business—or Just a Website?',
  subtitle: 'Your website is not separate from the business experience. For many customers, it is where that experience begins.',
  slug: 'issue-7-are-you-building-a-business-or-just-a-website',
  summary: 'This week, Rick Hesse asks whether a business is merely building a website or using the website to build the business. NTA’s work on question-first doorways reinforced a practical lesson: answer the visitor’s question now, then make the next appropriate step clear.',
  date: '2026-09-15',
  status: 'Published',
  category: 'Business Growth',
  series: 'NTA Journal',
  tags: ['website strategy', 'customer experience', 'question-first website', 'digital growth', 'NTA Point of View'],
  author: 'Rick Hesse',
  editor_signature: 'Rick Hesse',
  featured: false,
  featured_image_url: 'https://i.ytimg.com/vi/PmXSEkj03ak/maxresdefault.jpg',
  views: 0,
  newsletter_sent: true,
  newsletter_subject: 'The NTA Journal #7: Are You Building a Business—or Just a Website?',
  estimated_reading_time: '5 min read',
  introduction_headline: 'The website has become part of the business itself',
  introductory_message: `A website is not a separate marketing project that sits beside the business. It is often where a customer first experiences the business—where questions are answered, trust begins, and the next step either becomes clear or gets lost.`,
  from_ricks_desk: `A question came to me this week:

**Are you building a business, or are you building a website?**

There is a difference—but not because the website is unimportant.

I have lived through brick-and-mortar business, wholesale, business-to-business selling, and the growth of the internet. I have watched the website move from being an extra advertising piece to becoming part of the place where the business itself is experienced.

A customer may search for you, read an answer, watch a video, look for proof, ask a question, fill out a form, or decide whether to call—all before you know that person exists.

That means the website cannot merely tell people how good the company is. It has to help them understand whether they are in the right place and what to do next.

This week I realized NTA needed to follow that advice more clearly on its own website. We had built a great deal of useful information, but the visitor should not have to understand everything about NTA before finding help.

So we began turning the experience around: start with the question the visitor has now, give a useful answer, and make the next appropriate step obvious.`,
  what_we_built: `This week, we reorganized the public NTA experience around the questions business owners actually bring.

Instead of making people begin with our services or our story, the website now gives them clearer doorways: I need more customers. I want to save time. My website is not working. I am trying to understand AI. I need better customer follow-up.

From there, the path is designed to stay useful and human:

**Question → useful answer → Your Digital Growth Guide™ → Free Business Gap Audit → clear next steps → human conversation**

We also simplified the way a person can reach NTA and continued testing the forms, notifications, and security behind the visible experience.

The goal is not to force everyone through one sales funnel. It is to help each person take the next step that fits the question they are trying to answer.

This week's NTA Growth Show explores the same principle through three connected conversations: why discovery comes before technology, the human element in business systems, and collaboration over automation. A clearer website is one practical example of beginning with the people and the work before choosing a tool.`,
  what_we_learned: `More information does not automatically make a website more helpful.

A business can build page after page and still make visitors work too hard to understand where to begin. The first job of a page is not to explain everything the company knows. It is to answer the question that brought the person there.

We also learned again that the visible page and the system behind it cannot be separated. The answer, the form, the notification, the follow-up, and the human conversation are all part of one business experience.

AI can help organize those pieces, reveal gaps, and carry work forward. It cannot decide what promise the business should make or take responsibility for keeping it.

That is why discovery matters before adding technology. Ask the people doing the work where it becomes difficult, what customers need, and what already works well. AI can help organize what you learn and prepare possible next steps. People still bring the experience, make the decisions, and take responsibility for the relationship.

**That is the NTA Point of View: answer the question the visitor has now, then make the next appropriate step obvious.**`,
  what_it_means_for_your_business: `Your website is already teaching people something about your business.

It may be teaching them that you understand their problem and can help. Or it may be teaching them that finding an answer will take too much work.

Look beyond colors and design. Ask what a real customer experiences:

- Does the page begin with the customer's question or the company's description of itself?
- Is the answer understandable without industry language?
- Can the visitor find proof that builds confidence?
- Is there a clear next step that does not feel pushy?
- When the person responds, does the business receive the information and follow up reliably?

A website becomes more valuable when it helps the business listen, explain, build trust, and continue the relationship—not merely when it looks new.`,
  this_weeks_challenge: `Choose the page where a potential customer is most likely to enter your website.

Then look at it as if you know nothing about the business.

1. What question is the visitor probably trying to answer?
2. Can that person recognize the answer within a few seconds?
3. Is there enough explanation or proof to build confidence?
4. Is the next step clear?
5. Have you tested what happens after that next step is taken?

Write down the first point where the experience becomes unclear. That is probably a better place to begin than adding another tool or another advertisement.`,
  selected_articles: [{
    source_type: 'PublishingArticle',
    source_id: '6a4bddd0f29cfc0dcba4d1ad',
    title: 'Websites as Salespeople',
    url: 'https://newtechadvertising.com/websites-as-salespeople',
    excerpt: 'A modern website should answer real customer questions, build trust, and help people take the next useful step.',
    reading_time: '4 min read',
    featured_image_url: '',
    is_lead: true,
    display_order: 1,
  }],
  featured_video: {
    source_id: 'PmXSEkj03ak',
    source_type: 'YouTube',
    title: "Your Business Comes First. Technology Comes Second.",
    url: 'https://youtu.be/PmXSEkj03ak',
    duration: '',
    description: "Rick Hesse and Free AI Guy explore why discovery comes before technology, why people remain central to business systems, and how collaboration with AI supports human judgment.",
    cta_text: "Watch this week's NTA Growth Show",
  },
  related_article_ids: ['6a4bddd0f29cfc0dcba4d1ad'],
  related_video_ids: ['PmXSEkj03ak'],
  related_video_url: 'https://youtu.be/PmXSEkj03ak',
  related_video_title: "Your Business Comes First. Technology Comes Second.",
  publishing_article_id: '6a4bddd0f29cfc0dcba4d1ad',
  cta_text: 'Read Websites as Salespeople',
  cta_url: 'https://newtechadvertising.com/websites-as-salespeople',
  closing_message: `A website is not the business by itself. But for many people, it is where the business first becomes real.

That is why NTA is building from the visitor's question forward and connecting each answer to a useful next step.

Read [“Websites as Salespeople”](https://newtechadvertising.com/websites-as-salespeople) and watch [“Your Business Comes First. Technology Comes Second.”](https://youtu.be/PmXSEkj03ak).`,
}, {
  id: 'seed-journal-issue-6',
  issue_number: 6,
  volume: 1,
  title: 'AI Finally Taught Me How to Multitask',
  subtitle: 'AI did not teach me to do more things at once. It helped me carry less while directing more.',
  slug: 'issue-6-ai-finally-taught-me-how-to-multitask',
  summary: 'AI did not make Rick Hesse multitask. It gave him a way to capture, contextualize, and direct multiple streams of worthwhile work without having to carry every detail in his head. This Journal issue shares what that idea can mean for a small-business owner.',
  date: '2026-09-08',
  status: 'Published',
  category: 'AI & Technology',
  series: 'NTA Journal',
  tags: ['practical AI', 'multitasking', 'business leadership', 'human judgment', 'NTA Point of View'],
  author: 'Rick Hesse',
  editor_signature: 'Rick Hesse',
  featured: false,
  featured_image_url: null,
  views: 0,
  newsletter_sent: false,
  newsletter_subject: 'The NTA Journal #6: AI Finally Taught Me How to Multitask',
  estimated_reading_time: '5 min read',
  introduction_headline: 'A different way to think about getting more done',
  introductory_message: `For years, multitasking sounded like doing several things at once. AI helped me see a more useful answer: a person can capture a worthwhile thought, give it context, get work moving, and return to it without trying to carry every detail alone.`,
  from_ricks_desk: `For most of my life, I thought multitasking meant trying to keep several things going in my head at the same time.

I was never especially good at that. A new idea would show up while I was working on something else, and I would either have to stop what I was doing or hope I could remember the thought later.

AI did not teach my brain to do four things at once.

It gave me somewhere to put the thought while it was still fresh.

I can open a conversation, explain what I am seeing, give it enough context to understand what I am trying to accomplish, and get that work moving. Then I can come back when my judgment, experience, or approval is needed.

From the outside, it may look like I am multitasking.

But I do not think that is what is happening.

**I am not doing four things at once. I am directing four things.**`,
  what_we_built: `This week, we connected one idea across several places instead of leaving it as a passing thought.

The latest NTA Growth Show takes up this question of multitasking. The Knowledge Library lesson, “AI Finally Taught Me How to Multitask,” explains the idea in more depth. This Journal edition carries the same lesson into a practical conversation for business owners.

That is part of what I am trying to build with NTA: not a pile of disconnected content, but a system where one useful idea can become a video, a lesson, a Journal edition, a conversation, and eventually a better decision for someone else.

The tools are not the point. The point is helping people understand what the tools can make possible when they are used with purpose.`,
  what_we_learned: `The limitation was not always time. A large part of the limitation was how much a person could personally keep track of.

An idea has to be remembered. Then it has to be thought through, organized, acted on, and returned to later. There are only so many of those chains a person can carry alone.

AI can help carry context and keep a stream of work from disappearing while attention moves somewhere else.

That does not mean AI should run the business or make the decisions. The human being still needs to recognize what matters, provide direction, correct misunderstandings, make the judgment calls, and approve the result.

**AI increases how much a person can direct. It does not remove the person from the responsibility.**`,
  what_it_means_for_your_business: `Most business owners already have more worthwhile work than they can comfortably hold in their heads: customer questions, follow-up, team needs, ideas for improvement, marketing decisions, and the daily work of serving people.

The first useful use of AI may not be a complicated automation.

It may be as simple as giving yourself a dependable place to capture an idea, explain the context, develop the next step, and return when you are ready.

That can help a business owner spend less energy trying not to forget and more energy thinking, deciding, connecting the right pieces, and serving people well.

Start with the work you are already carrying. Then ask where a little more context, organization, or follow-through would make the work easier.`,
  this_weeks_challenge: `Think of one useful idea, question, or unfinished piece of work you keep carrying around because you do not want to lose it.

1. Put it into a conversation or a simple written note while it is fresh.
2. Explain why it matters and what you think the next step might be.
3. Add enough context that you could return to it later without starting from zero.
4. Decide whether anything can move forward now—or whether it simply needs a good place to wait.

You do not have to solve every part of the business today. The goal is to stop making your mind be the only place where worthwhile work can live.`,
  selected_articles: [{
    source_type: 'Custom',
    source_id: 'ai-finally-taught-me-how-to-multitask',
    title: 'AI Finally Taught Me How to Multitask',
    url: 'https://newtechadvertising.com/knowledge/ai-foundations/ai-finally-taught-me-how-to-multitask',
    excerpt: 'AI did not make Rick’s brain multitask. It helped him carry less context while directing more ideas, projects, decisions, and work forward.',
    reading_time: '8–10 min read',
    featured_image_url: '',
    is_lead: true,
    display_order: 1,
  }],
  featured_video: {
    source_id: '6lhiYFHFsCQ',
    source_type: 'YouTube',
    title: 'This Week\'s NTA Video',
    url: 'https://youtu.be/6lhiYFHFsCQ',
    duration: '',
    description: 'A Growth Show conversation about how AI can help one person capture and direct more work without carrying every detail mentally.',
    cta_text: 'Watch this week\'s NTA Growth Show',
  },
  related_video_ids: ['6lhiYFHFsCQ'],
  related_video_url: 'https://youtu.be/6lhiYFHFsCQ',
  related_video_title: 'This Week\'s NTA Video',
  cta_text: 'Read “AI Finally Taught Me How to Multitask”',
  cta_url: 'https://newtechadvertising.com/knowledge/ai-foundations/ai-finally-taught-me-how-to-multitask',
  closing_message: `AI did not teach my brain to do more things at once. It allowed my brain to carry less while directing more.

That is the NTA Point of View: start with the real work, keep human judgment in the center, and use AI where it can make the work more understandable and more manageable.

Read [“AI Finally Taught Me How to Multitask”](https://newtechadvertising.com/knowledge/ai-foundations/ai-finally-taught-me-how-to-multitask) and watch [this week's NTA Growth Show](https://youtu.be/6lhiYFHFsCQ).`,
}, {
  id: 'seed-journal-issue-5',
  issue_number: 5,
  volume: 1,
  title: 'Build With the Budget You Have',
  subtitle: 'Why the first dollars should build a foundation, not disappear into a one-time campaign',
  slug: 'issue-5-build-with-the-budget-you-have',
  summary: 'This week at NTA, Rick Hesse reflects on a practical lesson for small businesses: the first dollars you invest in marketing should strengthen a foundation that keeps working, not disappear into another one-time campaign.',
  date: '2026-09-01',
  status: 'Published',
  category: 'Marketing Strategy',
  series: 'NTA Journal',
  tags: ['small business marketing', 'marketing budget', 'growth systems', 'customer experience', 'NTA Point of View'],
  author: 'Rick Hesse',
  editor_signature: 'Rick Hesse',
  featured: false,
  featured_image_url: null,
  views: 0,
  newsletter_sent: false,
  newsletter_subject: 'The NTA Journal #5: Build With the Budget You Have',
  estimated_reading_time: '5 min read',
  introduction_headline: 'A practical thought for the first $500 a month',
  introductory_message: `Not every business starts with a big marketing budget. Most do not. That does not mean it has to wait until it can afford everything. It means the first few decisions need to make the next ones easier.`,
  from_ricks_desk: `All my life in advertising, small-business owners have asked some version of the same question: “I have a limited budget. What should I do with it?”

There is never one answer for every business. A restaurant, a contractor, a retailer, and a professional service do not all need the same thing. But last week, while we were building NTA and talking through how a business can use a modest budget well, I kept coming back to one simple belief:

**You do not build confidence by spending a little money everywhere. You begin by helping people understand who you are, why they should trust you, and what to do next.**

That does not mean throwing away something that is already working. If referrals, radio, events, print, television, social media, or Google are helping you, build on them.

But when there is only so much money to begin with, the work should leave something useful behind for next month—not just create a flash of activity that disappears when the campaign ends.`,
  what_we_built: `This week at NTA, we kept connecting pieces instead of adding unrelated ones.

We worked on the public NTA experience and the working/onboarding side of the system, while continuing to connect the website, Knowledge Library, video, real conversations, and follow-up into a clearer path.

Part of that work is making the doorway simpler. A visitor should be able to slow down, read, watch, ask questions, and understand the vision before being pressured into a decision. That applies to a prospective client, a new team member, and the customer visiting one of our clients’ sites.

The pages and tools will keep improving. But the purpose is steady: every new piece should make the whole experience clearer and more useful.`,
  what_we_learned: `A campaign and a system are not the same thing.

A campaign can create attention. A system knows what should happen next.

The first $500 a month should not be asked to do every marketing job at once. It should begin answering a few important questions:

- Can a person quickly understand the business?
- Do they see reasons to trust it?
- Is there a clear next step when they are ready?
- Is the business learning what is working so it can make the next decision better?

The exact starting point will be different for every business. It may be a clearer website message, better Google information, more visible reviews, a stronger offer, or a simple way to respond and follow up. The important thing is that the next investment strengthens what came before it.

You do not have to buy every new tool to begin. Start by understanding the job the system needs to do.`,
  what_it_means_for_your_business: `Do not worry if you are not ready to do everything at once.

Start with a clear outcome. Decide how the right customer should find you, what that person needs to understand, and what should happen after they respond. Then choose the next piece that makes the rest of the system more useful.

Good advertising builds equity. Each month should leave something behind: clearer information, stronger trust, better visibility, a useful piece of content, a better customer experience, or a better understanding of what to do next.

That is how a small budget can become a foundation instead of a string of disconnected expenses.`,
  this_weeks_challenge: `Before your next marketing decision, do one simple check:

1. Write one sentence that says why a customer should choose your business.
2. Look at your website and Google presence as if you had never heard of the business before.
3. Notice one point of confusion, uncertainty, or friction.
4. Decide on one improvement that would help the next marketing dollar work better.

You do not need to solve every part of the business this week. Just make sure the next step can build on the last one.`,
  selected_articles: [{
    source_type: 'PublishingArticle',
    source_id: '6a4bddcad0069f62d8bd3fa3',
    title: 'Growth Systems vs. Campaigns',
    url: 'https://newtechadvertising.com/growth-systems-vs-campaigns',
    excerpt: 'One-off campaigns can create a burst of attention. A growth system gives each step somewhere useful to lead and keeps building value over time.',
    reading_time: '5 min read',
    featured_image_url: '',
    is_lead: true,
    display_order: 1,
  }],
  featured_video: {
    source_id: '6kB55gnGGHo',
    source_type: 'YouTubeKnowledge',
    title: 'Growth Systems vs. Campaigns',
    url: 'https://www.youtube.com/watch?v=6kB55gnGGHo',
    duration: '',
    description: 'A practical companion to this week’s Journal: why steady growth systems create more lasting value than disconnected campaigns.',
    cta_text: 'Watch Growth Systems vs. Campaigns',
  },
  related_video_ids: ['6kB55gnGGHo'],
  related_video_url: 'https://www.youtube.com/watch?v=6kB55gnGGHo',
  related_video_title: 'Growth Systems vs. Campaigns',
  cta_text: 'Read Growth Systems vs. Campaigns',
  cta_url: 'https://newtechadvertising.com/growth-systems-vs-campaigns',
  closing_message: `A modest budget is not a reason to wait for the perfect plan. It is a reason to start with the next useful piece and let it grow.

That is what we are building at New Tech Advertising: not a long list of tools, but a connected Digital Growth Office that helps business owners benefit without spending unnecessary time learning every technology or system.

Read [“Growth Systems vs. Campaigns”](https://newtechadvertising.com/growth-systems-vs-campaigns) and watch [“Growth Systems vs. Campaigns”](https://www.youtube.com/watch?v=6kB55gnGGHo).`,
}, {
  id: 'seed-journal-issue-1',
  issue_number: 1,
  volume: 1,
  title: 'The System Behind the Work',
  slug: 'issue-1-the-system-behind-the-work',
  summary: 'The first NTA Journal explains why New Tech Advertising is being built as a connected business system, what changed this week, and why dependable follow-up matters more than adding another tool.',
  date: '2026-07-28',
  status: 'Published',
  category: 'Building NTA',
  series: 'Launch Edition',
  tags: ['building NTA', 'business systems', 'practical AI', 'digital trust', 'small business'],
  author: 'Rick Hesse',
  featured: true,
  featured_image_url: null,
  views: 0,
  newsletter_sent: false,
  newsletter_subject: 'The NTA Journal #1 — The System Behind the Work',
  from_ricks_desk: `For a long time, I thought the biggest problem in marketing was finding the right tool. I have bought plenty of them. I have also watched business owners buy websites, advertising, software, automation, and now AI—only to discover that having the tool did not mean they had a working system.

That lesson has shaped the way I am building New Tech Advertising.

NTA is not supposed to be another company that sells a business owner one more disconnected piece. I want it to help the whole business work together: the website, the knowledge a business has earned, the way leads are handled, the follow-up, the customer relationship, and the practical use of AI.

This first edition of The NTA Journal is part of that system. It is where I will share what we are building, what I am learning, what did not work as expected, and what those lessons may mean for another small-business owner.

I do not have a large subscriber list waiting for this first issue. That is all right. Every useful business asset has to begin somewhere. The important thing is to build it correctly, publish it, learn from it, and keep going.`,
  what_we_built: `This week we worked on the foundation behind NTA's publishing and follow-up systems.

The NTA Knowledge Library has grown into a substantial collection of practical business and AI education. We have also been preparing two books—The Better Business Building Book and Practical AI for Small Business—so the lessons can be used as complete resources instead of remaining scattered across individual pages.

We built the public Books and Journal sections so those resources have a permanent home. The Journal now has a real first edition and an archive, rather than a page that only says an issue is coming someday.

We also repaired one of the most important parts of the business: what happens when somebody reaches out.

A website form had captured a person's name and email, but it did not preserve enough information to tell me why she contacted NTA. The follow-up also depended too much on outside tools and available AI credits. That is not dependable enough.

The repaired system now preserves the form, page, message, source, contact, opportunity, and follow-up task in the NTA CRM. It sends a direct notification and acknowledgment through Brevo without depending on Victor, Slack, or AI credits. AI can still help research and personalize the next response, but it is no longer responsible for whether a lead is saved or acknowledged in the first place.`,
  what_we_learned: `The biggest lesson was simple: automation is only valuable when the basic process is dependable.

It is easy to become impressed with what AI can do. It can write, research, organize, analyze, and help build software. I use it every day, and it has allowed me to do work that would once have taken weeks or required several different people.

But AI should not be placed in the middle of a basic business promise unless it belongs there.

If someone fills out a form, the business should save the information. If the person expects a response, the business should acknowledge the message. If the owner needs to follow up, the task should be recorded. None of those things should stop because an AI account ran out of credits.

The right order is:

- Build the dependable business process.
- Automate the repeatable parts.
- Use AI where judgment, research, adaptation, or creativity adds value.
- Keep a clear record so a person can see what happened.

That is practical AI. It supports the business instead of becoming another fragile dependency.`,
  what_it_means_for_your_business: `Most small businesses do not need more disconnected tools. They need to know whether the tools they already have form a complete path for the customer.

Take one ordinary customer action—filling out a form, calling for an estimate, requesting information, making an appointment, or buying something—and follow it all the way through.

Ask:

- Is the information saved in one dependable place?
- Can I tell exactly where the person came from and what they wanted?
- Does the customer receive a clear acknowledgment?
- Does somebody have a specific follow-up responsibility?
- Can the process keep working if an AI service, automation service, or employee is temporarily unavailable?
- Can I look back later and understand what happened?

If the answer is no at any point, that gap matters more than buying another marketing tool.

A business grows when it keeps promises consistently. The website makes a promise. The form makes a promise. The response makes a promise. The follow-up either builds trust or weakens it.

That is why NTA begins with the system behind the marketing. Better advertising cannot repair a broken path after the lead arrives.`,
  this_weeks_challenge: `Choose one way a new customer enters your business this week.

It might be your website contact form, Facebook message, phone call, referral, online order, or appointment request.

Walk through the process yourself from beginning to end. Use a test name and email if necessary. Then write down:

1. What information was collected?
2. Where was it saved?
3. What notification did the business receive?
4. What response did the customer receive?
5. Who is responsible for the next step?
6. What could quietly fail?

Do not start by shopping for software. Start by finding the gap.

Once you can see the whole path, you can decide what should be fixed, what should be automated, and where AI can genuinely help.`,
  closing_message: `The NTA Journal will continue each week with a plainspoken look at what we are building and what small-business owners can use from it.

No hype. No pretending every experiment works the first time. Just practical lessons from doing the work.`,
  related_service_slugs: ['growth-conversation', 'operating-system'],
  related_learning_lesson_ids: ['business-foundations', 'ai-foundations', 'what-is-digital-trust'],
  cta_text: 'Start Your Growth Conversation',
  cta_url: '/growth-conversation',
}, {
  id: 'seed-journal-issue-2',
  issue_number: 2,
  volume: 1,
  title: 'What I Learned While Rebuilding NTA',
  slug: 'issue-2-what-i-learned-while-rebuilding-nta',
  summary: 'This week I learned that a modern website is more than a visible page, that NTA needs a clear public front office and private back office, and that the right AI model is the least expensive one that reliably does the job.',
  date: '2026-08-08',
  status: 'Published',
  category: 'Building NTA',
  series: 'Building in Public',
  tags: ['building in public', 'website architecture', 'public and private systems', 'AI model pricing', 'practical AI', 'small business'],
  author: 'Rick Hesse',
  featured: true,
  featured_image_url: null,
  views: 0,
  newsletter_sent: false,
  newsletter_subject: 'The NTA Journal #2 — What I Learned While Rebuilding NTA',
  from_ricks_desk: `This week I spent a lot of time making NTA easier for people—and for search engines—to understand.

I worked on website optimization and indexing. I submitted the site and sitemap to Google, looked more carefully at how the public website is organized, and clarified the difference between the public side of NTA and the private office behind it.

That may sound like technical housekeeping. It is more than that. I am learning that building a business system means making the visible parts and the invisible parts agree about what the business is trying to do.

The public website is the front office. It is where people learn, build trust, read the Journal, explore the Knowledge Library, and decide whether NTA may be useful to them. The private office at app.newtechadvertising.com is the back office. It is where client work, conversations, operations, and the systems behind the business are handled.

Those are different jobs, but they are not unrelated businesses. They are two sides of the larger Digital Growth Office I am building.`,
  what_we_built: `We continued repairing and clarifying the public side of NTA.

The work included website optimization, indexing and sitemap work, and a clearer public/private architecture. The public site is being shaped as the education and trust side of NTA: the front door for practical AI education, the Knowledge Library, the NTA Journal, books, and public explanations of what we do.

The private app is being treated as the operating office behind that front door. It holds client communication, lead and prospect work, follow-up, operations, and the working systems that should not be exposed as public pages.

The important change is not merely moving menu items around. It is giving each environment a clear responsibility while keeping them connected to a shared source of truth.`,
  what_we_learned: `I learned that a modern website is much more than what a visitor sees on the screen.

Pages, domains, indexing, sitemaps, data, workflows, forms, permissions, and the office behind the site all affect whether the whole system works. The visible page is only one layer.

I also learned an important lesson about software and AI pricing. The newest model is not automatically the right model for every job. An older model may still do the work very well and cost less to use.

Free tools can also be useful, but free usually has a tradeoff: limits, usage caps, fewer features, weaker models, ads, or less control. The smart question is not simply, “What is the latest model?” or even, “What is free?” It is, “What level of capability does this job require, what does it cost, and what result will it produce?”

The practical rule I am learning is simple: use the least expensive model that reliably gets the job done, then move up when the work genuinely justifies the additional cost.`,
  what_it_means_for_your_business: `Small-business owners do not need to win a contest for owning the newest software.

They need to know what a tool or model is supposed to accomplish, what its limits are, what it costs when used repeatedly, and whether the result is valuable enough to justify that cost.

Before buying another AI subscription or choosing the most powerful model, identify the job:

- What outcome are we trying to produce?
- Does this task require the strongest available model?
- Would a less expensive model produce a reliable result?
- What are the usage limits and hidden tradeoffs?
- Who will verify the work and use the result?
- Does the tool fit into a dependable business process?

This is not about using cheap tools for everything. It is about matching the tool and the cost to the job. Good judgment is part of the system.`,
  this_weeks_challenge: `Choose one recurring AI or software task in your business.

Write down what the task actually requires, what model or tool you use now, what it costs, and what a successful result looks like. Then compare it with one less expensive option.

Do not judge the cheaper option by its name or by the excitement around the latest release. Test it on the real job. If it works reliably, you may have found a way to reduce cost without reducing the result.

If it does not work, that is useful information too. You will know why the stronger option is justified instead of paying for it simply because it is newer.`,
  closing_message: `Building in public means showing the decisions behind the work—not pretending NTA appeared fully formed.

This week the work looked like indexing, architecture, and model selection. Those details matter because they determine whether the business can be understood, operated, and improved.

I am still learning the system while I build it. That is the point of this Journal.`,
  related_service_slugs: ['growth-conversation', 'operating-system'],
  related_learning_lesson_ids: ['ai-foundations', 'business-foundations', 'what-is-digital-trust'],
  cta_text: 'Read the NTA Journal Archive',
  cta_url: '/journal',
}, {
  "id": "seed-journal-issue-3",
  "issue_number": 3,
  "volume": 1,
  "title": "What I Learned About Making Complicated Things Simple",
  "slug": "issue-3-what-i-learned-about-making-complicated-things-simple",
  "summary": "This week's NTA Journal looks at a lesson Rick learned configuring copiers and is applying again while building NTA: simple results usually depend on thoughtful setup. The work behind a website, form, dashboard, or AI experience matters because a good system absorbs complexity so the owner does not have to.",
  "date": "2026-08-17",
  "status": "Published",
  "category": "Building NTA",
  "series": "Building in Public",
  "tags": [
    "building in public",
    "business systems",
    "simple technology",
    "Digital Growth Office",
    "practical AI",
    "small business"
  ],
  "author": "Rick Hesse",
  "featured": true,
  "featured_image_url": null,
  "views": 0,
  "newsletter_sent": false,
  "newsletter_subject": "The NTA Journal — Issue #3: What I Learned About Making Complicated Things Simple",
  "from_ricks_desk": "Some of the most valuable work I have done in business is work the customer never saw.\n\nI learned that lesson years ago in the copier business.\n\nA copier could be a complicated machine. It had trays, settings, scanning options, finishing equipment, security controls, and more features than most people ever wanted to think about. But the customer did not want to spend unnecessary time learning copier technology. They wanted to make copies, scan a document, print what they needed, and get back to running the business.\n\nMy job was to understand how that customer actually worked, configure the equipment around that work, train the people who would use it, and make the complicated machine simple enough that it felt natural.\n\nWhen the setup was right, somebody could push one or two buttons and everything worked.\n\nThe customer saw the simple result. They did not see all the learning, configuration, testing, and problem-solving that made the result simple.\n\nThat lesson has stayed with me while building New Tech Advertising.\n\nThe tools are different now. I am working with websites, search, forms, text notifications, dashboards, private workspaces, artificial intelligence, and connected systems. But the principle is the same:\n\n**Simple is usually the last step.**",
  "what_we_built": "This week, the related lesson “The Work You Don’t See: Why Setup Matters” became part of the NTA Knowledge Library.\n\nThat lesson is connected to the way I am building the public side of NTA. The website, the Knowledge Library, the Journal, the Growth Show, and the practical AI education are not supposed to be separate piles of content. They are different ways of helping a business owner understand the same larger system.\n\nBehind that public experience, there is still a lot of work that most people will never see:\n\n- organizing the source material\n- deciding what belongs in a public lesson\n- keeping private work separate\n- connecting related ideas\n- checking links and routes\n- testing how the information is presented\n- deciding what the next useful step should be\n\nThat setup matters because the public result is supposed to feel clear and usable.\n\nNTA is being built as a Digital Growth Office and AI education platform. The goal is not to hand a business owner more technology. The goal is to help the owner understand the business more clearly and use connected systems that support the way the work actually happens.",
  "what_we_learned": "The biggest lesson is that a tool is not the same thing as a system.\n\nA tool performs a task. A system understands how that task fits into the larger experience.\n\nA website may look like a few pages, but someone still has to decide how the information is organized, what a visitor needs to know, how search engines should understand it, what happens after a form is submitted, and which parts should remain private.\n\nAn AI experience may look like a conversation, but behind that conversation are instructions, knowledge, boundaries, approvals, and decisions about what the system is allowed to do.\n\nArtificial intelligence can make this work faster. It can help organize information, compare options, write drafts, connect ideas, and reduce the time required to build something useful.\n\nBut AI does not remove the need for understanding. Someone still has to know what the business is trying to accomplish. Someone has to decide what information matters, what needs to be checked, where human judgment belongs, and which tools are enough for the job.\n\nThat is why I keep coming back to the NTA Point of View:\n\n**Tools do not build businesses. Systems do.**\n\nThe best system is not necessarily the one with the most features. It is the one that helps the right people do the right work with less confusion.",
  "what_it_means_for_your_business": "A business owner should be able to get useful help without spending unnecessary time learning every website, search, automation, database, and AI system.\n\nBefore buying another tool, start with the result.\n\nAsk:\n\n- What should this task produce?\n- What should the customer or employee experience?\n- What information is needed?\n- Which decisions require human judgment?\n- Which parts should the system handle so people do not have to?\n- What should happen if a tool, employee, or automation is temporarily unavailable?\n\nThose questions move the conversation away from “What software should I buy?” and toward “What should this part of the business do?”\n\nOnce the outcome is clear, you can choose the simplest tools that reliably support it.\n\nThat is the difference between adding technology and building a system.",
  "this_weeks_challenge": "Choose one recurring task in your business this week.\n\nIt might be a contact form, appointment request, estimate, follow-up message, online order, employee handoff, or reporting process.\n\nWrite down five things:\n\n1. The result the task should produce.\n2. What the customer or employee should experience.\n3. The information the process needs.\n4. The decisions that still require human judgment.\n5. The parts the system should handle so people do not have to.\n\nDo not begin by shopping for software.\n\nBegin by defining what good looks like. Then look at the tools you already have and decide what is missing.\n\nA simple result is easier to build when the outcome is clear.",
  "closing_message": "The work people do not see is often the work that makes the visible experience useful.\n\nThat was true with the copiers I configured years ago. It is true with the Digital Growth Office I am building now.\n\nRead the related Knowledge Library lesson, [“The Work You Don’t See: Why Setup Matters”](/canon/the-work-you-dont-see-why-setup-matters), and keep learning with us as NTA grows.\n\nIf you want to see the idea in action, [watch this week's NTA video](https://www.youtube.com/watch?v=XXeYeJfVtWc).\n\nStart with a question. You should be able to benefit before learning every technology or system behind it.",
  "related_service_slugs": [],
  "related_learning_lesson_ids": [
    "A-019"
  ],
  "related_article_ids": [
    "6a7dda8bf03620556ea6570f"
  ],
  "related_video_ids": [],
  "related_video_url": "https://www.youtube.com/watch?v=XXeYeJfVtWc",
  "related_video_title": "This Week's NTA Video",
  "cta_text": "Read Lesson 3: “The Work You Don’t See: Why Setup Matters”",
  "cta_url": "/canon/the-work-you-dont-see-why-setup-matters"
},
{
  id: 'seed-journal-issue-4',
  issue_number: 4,
  volume: 1,
  title: 'The Free AI Guy Comes to Life',
  slug: 'the-free-ai-guy-comes-to-life',
  subtitle: 'Why New Tech Advertising still begins with advertising.',
  summary: 'Rick Hesse brings the Free AI Guy to life in the NTA Growth Show and explains why New Tech Advertising combines modern technology with the full advertising mix—rather than replacing one with the other.',
  date: '2026-08-24',
  scheduled_date: '2026-08-24',
  scheduled_time: '07:00',
  status: 'Published',
  category: 'Building NTA',
  series: 'Building in Public',
  tags: ['New Tech Advertising', 'advertising', 'television', 'radio', 'video', 'connected system', 'Digital Growth Office'],
  author: 'Rick Hesse',
  editor_signature: 'Rick Hesse',
  featured: true,
  featured_image_url: null,
  estimated_reading_time: '7 min read',
  views: 0,
  newsletter_sent: false,
  newsletter_subject: 'The NTA Journal — Issue #4: The Free AI Guy Comes to Life',
  introduction_headline: 'New Tech Is Changing. Advertising Still Matters.',
  introductory_message: 'The Free AI Guy is a new way to make NTA’s guidance easier to approach. The bigger point is that modern technology should strengthen the full advertising system—not make a business forget the channels and relationships that already work.',
  from_ricks_desk: `One of the most exciting things I built this week was not another website page, form, or dashboard.

I took the Free AI Guy—the friendly guide we have been shaping—and brought him to life. He can now help welcome people into the NTA experience and sit with me in the NTA Growth Show.

That is exciting to me because it feels like a new kind of television production. Years ago, I sold television advertising. Today, with the technology available to us, I can build a show, a character, a visual experience, and a conversation without a traditional studio or production crew.

But this is not just an AI story.

I have been thinking again about the name New Tech Advertising. “New Tech” reflects the technology that keeps changing: websites, digital systems, social media, AI, and whatever comes next. But “Advertising” is equally important. It is the history I come from, and it is still the work of helping a business reach real people.

Years ago, when a business owner told me, “I do radio,” I did not tell him to quit radio and do television instead. I said, “Great. Add TV to it. You get further reach.”

That is still how I think.

Good advertising is not about throwing away a channel simply because something newer arrives. It is about understanding what is already working, then adding the right next piece.`,
  what_we_built: `This week, the Free AI Guy moved from being an idea and a picture into an animated guide. He is part of the NTA website experience and joins me in the Growth Show.

The first finished show is called “You Don’t Need More Marketing—You Need a Connected System.” That title gets to the heart of what I am trying to build.

A business does not usually need another disconnected tool, another random subscription, or another person promising a shortcut. It needs the pieces it already has—and the new pieces it chooses—to work together.

The animated guide is not meant to replace a real conversation. It is a more approachable front door into one. He can help make technology feel less intimidating while pointing people back toward the real questions: What is your business trying to accomplish? How do customers experience it? Where is the confusion? What should work together better?`,
  what_we_learned: `Technology can be exciting. I love what it makes possible.

But technology by itself does not build a business. It has to serve a purpose. It has to fit into a system. And it has to make life clearer for the owner, the employee, and the customer.

That is why I do not want NTA to drift into being known as only an AI company, only a website company, or only a digital company.

**New technology should strengthen advertising—not replace the idea of advertising.**

The same principles that mattered when I sold television still matter now: know who you are trying to reach, understand what they need to hear, show up where they are paying attention, and give them a reason to trust you.`,
  what_it_means_for_your_business: `You do not have to abandon the things that are already helping your business.

If referrals work, protect them. If radio works, keep using it. If television, print, events, social media, Google, video, or email fit your audience, use them wisely.

Then ask a better question than, “What new tool should I buy?”

Ask: **What is one useful piece we could add that would help the whole system work better?**

Maybe it is a better website experience. Maybe it is a simple follow-up process. Maybe it is video that lets people meet you before they call. Maybe it is clearer information in Google. Maybe it is a better connection between the advertising you are already paying for and what happens after someone responds.

The answer will not be the same for every business. That is why discovery comes before recommendations.`,
  this_weeks_challenge: `Pick one part of your advertising that is already working.

Then ask yourself:

- Who is it reaching?
- What happens after someone sees or hears the message?
- What is one additional piece that could help it reach farther or work better?
- Does that new piece connect to the rest of the business—or is it just another disconnected tool?

Do not throw away what works. Build on it.`,
  closing_message: `The NTA Journal will continue with a plainspoken look at what we are building and what small-business owners can use from it.

No hype. No pretending every experiment works the first time. Just practical lessons from doing the work.

Watch the NTA Growth Show: [“You Don’t Need More Marketing—You Need a Connected System”](https://www.youtube.com/watch?v=S-hRkzo6_3M).`,
  related_service_slugs: [],
  related_learning_lesson_ids: [],
  related_article_ids: ['6a7dda8bf03620556ea6570f'],
  related_video_ids: ['S-hRkzo6_3M'],
  related_video_url: 'https://www.youtube.com/watch?v=S-hRkzo6_3M',
  related_video_title: 'You Don’t Need More Marketing—You Need a Connected System | NTA Growth Show',
  featured_video: {
    source_id: 'S-hRkzo6_3M',
    source_type: 'YouTubeKnowledge',
    title: 'You Don’t Need More Marketing—You Need a Connected System | NTA Growth Show',
    url: 'https://www.youtube.com/watch?v=S-hRkzo6_3M',
    duration: '7:56',
    description: 'Rick Hesse and Free AI Guy discuss why more ads, software, or AI will not fix a business without a clear customer journey.',
    cta_text: 'Watch the NTA Growth Show'
  },
  selected_articles: [
    {
      source_type: 'KnowledgeLesson',
      source_id: '6a7dda8bf03620556ea6570f',
      title: 'The Work You Don’t See: Why Setup Matters',
      url: '/canon/the-work-you-dont-see-why-setup-matters',
      excerpt: 'Simple results usually depend on thoughtful setup. The work behind a website, form, dashboard, or AI experience matters because a good system absorbs complexity so the owner does not have to.',
      reading_time: '5 min read',
      featured_image_url: '',
      is_lead: true,
      display_order: 1
    }
  ],
  cta_text: 'Watch the NTA Growth Show',
  cta_url: 'https://www.youtube.com/watch?v=S-hRkzo6_3M'
}];

// ─── Combined seed ────────────────────────────────────────────────────────
export const ALL_SEED_ASSETS = [
  ...SEED_ARTICLES,
  ...SEED_SERVICE_PAGES,
  ...SEED_INDUSTRY_PAGES,
  ...SEED_GEO_PAGES,
];
