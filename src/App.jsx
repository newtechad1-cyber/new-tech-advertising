// Public production entry point: the private app remains at app.newtechadvertising.com.
import React, { useEffect, useRef } from 'react';
import { Toaster } from '@/components/ui/toaster';
import { Toaster as SonnerToaster } from '@/components/ui/sonner';
import { QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter as Router, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { queryClientInstance } from '@/lib/query-client';
import { pagesConfig } from './pages.config';
import { PUBLIC_ROUTE_ALIASES } from '@/config/publicRoutes';
import PageNotFound from './lib/PageNotFound';
import { getSeoMetadata } from '@/config/seoMetadata';
import { AuthProvider } from '@/lib/AuthContext';
import { NTADataProvider } from '@/lib/NTADataContext';
import { ExperienceProvider } from '@/lib/ExperienceLayer';
import RouteMeta from '@/components/shared/RouteMeta';

const { Pages, Layout, mainPage } = pagesConfig;
// pages.config.js is intentionally public-only. Keeping this as a direct
// reference makes the public/private boundary fail closed if a private page
// is accidentally added to the registry later.
const PublicPages = Pages;
const mainPageKey = mainPage ?? Object.keys(PublicPages)[0];
const MainPage = mainPageKey ? PublicPages[mainPageKey] : null;

const LayoutWrapper = ({ children, currentPageName }) =>
  Layout ? <Layout currentPageName={currentPageName}>{children}</Layout> : <>{children}</>;

function CoreHubRedirect({ destination = '/Login' }) {
  useEffect(() => {
    const existingRobotsMeta = document.querySelector('meta[name="robots"]');
    const previousRobotsContent = existingRobotsMeta?.getAttribute('content');
    const previousTitle = document.title;
    const robotsMeta = existingRobotsMeta || document.createElement('meta');

    if (!existingRobotsMeta) {
      robotsMeta.setAttribute('name', 'robots');
      document.head.appendChild(robotsMeta);
    }

    robotsMeta.setAttribute('content', 'noindex, nofollow');
    document.title = 'Redirecting to NTA';
    window.location.replace('https://app.newtechadvertising.com' + destination);

    return () => {
      if (previousRobotsContent === null || previousRobotsContent === undefined) {
        robotsMeta.remove();
      } else {
        robotsMeta.setAttribute('content', previousRobotsContent);
      }
      document.title = previousTitle;
    };
  }, [destination]);

  return null;
}

// Legacy private pages used PascalCase URLs before the public/private split.
// They are not registered here and must never fall through to a public 404 or
// a public page. Send only these known private families to the private app.
const LEGACY_PRIVATE_PAGE_PREFIXES = [
  'admin', 'agency', 'client', 'portal', 'ops', 'sales', 'reseller',
  'dashboard', 'crm', 'lead', 'content', 'publishing', 'proposal', 'sitemap',
  'setting', 'businessintel', 'businessprofile', 'inteladmin',
  'industryintel', 'localmarketintel', 'locationpage', 'opportunitysignal',
  'performancesignal', 'programmatic', 'scheduledqueue', 'socialaccounts',
  'weeklyplan', 'websitevideo', 'workflowmap', 'youtube', 'founderscorecard',
  'aiworkforce', 'aioperations', 'agentarchitecture', 'marketingplan',
  'chatwidget', 'operationshub', 'ntacommand', 'ntaoperator', 'ntasales',
  'ntadashboard', 'ntadeal', 'ntaonboarding', 'ntachannel', 'ntareseller',
  'ntaaiforce', 'ntaacquisition', 'ntasubmissions', 'ntacompany',
  'ntaopportunit', 'ntaclient', 'ntaproject', 'ntacampaign', 'ntatask',
  'ntaactivity', 'ntasystem', 'ntamigration', 'schoolstudentdashboard',
  'schoolstudentprofile', 'schoolstudentupload',
];

function isLegacyPrivatePageKey(value) {
  const normalized = String(value || '').toLowerCase();
  return LEGACY_PRIVATE_PAGE_PREFIXES.some(prefix => normalized.startsWith(prefix));
}

function LegacyPrivateRouteRedirect() {
  const { pathname, search, hash } = useLocation();
  // Explicit static HTML files have the same canonical visitor route. Keep
  // their React handoff usable instead of replacing correct initial content
  // with a client 404 after loading the app.
  const cleanPath = pathname.endsWith('/index.html')
    ? pathname.slice(0, -11) || '/'
    : pathname.endsWith('.html') ? pathname.slice(0, -5) || '/' : null;
  if (cleanPath && !getSeoMetadata(cleanPath).noIndex) {
    return <Navigate to={{ pathname: cleanPath, search, hash }} replace />;
  }
  const firstSegment = pathname.split('/').filter(Boolean)[0] || '';
  return isLegacyPrivatePageKey(firstSegment) ? <CoreHubRedirect /> : <PageNotFound />;
}

const LEGACY_PUBLIC_REDIRECTS = {
  // Retired client proposal; the document is retained in the private client record.
  '/appliance-outlet-campaign-proposal': '/contact',
  '/home': '/',
  '/Home': '/',
  '/HomePage': '/',
  '/index.html': '/',
  '/About': '/about',
  '/Services': '/services',
  '/Contact': '/contact',
  '/Pricing': '/pricing',
  '/PrivacyPolicy': '/privacy-policy',
  '/privacypolicy': '/privacy-policy',
  '/TermsOfService': '/terms-of-service',
  '/termsofservice': '/terms-of-service',
  '/Free-Audit': '/free-audit',
  // The former blog is retired. Keep old visitors on the current lesson library.
  '/Blog': '/knowledge',
  '/blog': '/knowledge',
  '/BlogPost': '/knowledge',
  '/blogpost': '/knowledge',
  '/insights': '/knowledge',
  '/Insights': '/knowledge',
  '/blog/*': '/knowledge',
  '/Blog/*': '/knowledge',
  '/blogpost/*': '/knowledge',
  '/BlogPost/*': '/knowledge',
  '/insights/*': '/knowledge',
  '/Insights/*': '/knowledge',
  '/Book-Call': '/book-call',
  '/BookCall': '/book-call',
  '/AiSeo': '/ai-seo',
  '/AiSocialMedia': '/ai-social-media',
  '/AiWebsites': '/ai-websites',
  '/AiAdvertising': '/ai-advertising',
  '/aiadvertising': '/ai-advertising',
  '/AiVideos': '/ai-videos',
  '/LocalLeadSystems': '/local-lead-systems',
  '/LocalVisibility': '/local-visibility',
  '/NtaJournal': '/journal',
  '/JournalLanding': '/journal',
  '/GrowthShow': '/growth-show',
  '/HelpAndSupport': '/help-and-support',
  '/MarketingPlanGenerator': '/marketing-plan-generator',
  '/SocialMediaManagement': '/services/social-media-management',
  '/socialmediamanagement': '/services/social-media-management',
  '/LearningCenter': '/learning-center',
  '/KnowledgeLibrary': '/knowledge',
  '/KnowledgePrompts': '/knowledge/prompts',
  '/AIHumanityCollection': '/knowledge/ai-humanity',
  '/OurStory': '/our-story',
  '/OurWork': '/our-work',
  '/PracticalAI': '/practical-ai-for-small-business',
  '/WhyNTA': '/why-nta',
  '/IWasEarlyAgain': '/i-was-early-again',
  '/aipolicy': '/ai-policy',
  '/CaseStudies': '/case-studies',
  // Five overlapping AI model and cost questions were merged into one guide (Dec 7, 2026).
  '/knowledge/questions/do-i-need-the-newest-ai-model-for-my-business': '/knowledge/questions/how-do-i-compare-ai-cost-with-business-value',
  '/knowledge/questions/when-is-a-cheaper-ai-model-good-enough': '/knowledge/questions/how-do-i-compare-ai-cost-with-business-value',
  '/knowledge/questions/when-should-i-pay-for-a-stronger-ai-model': '/knowledge/questions/how-do-i-compare-ai-cost-with-business-value',
  '/knowledge/questions/am-i-paying-for-too-many-ai-tools': '/knowledge/questions/how-do-i-compare-ai-cost-with-business-value',
  '/knowledge/questions/how-do-i-test-an-ai-model-on-real-work': '/knowledge/questions/how-do-i-compare-ai-cost-with-business-value',
  // Former local landing pages that earned search impressions now continue to
  // the current service-area pages (Search Console review, Dec 7, 2026).
  '/ContractorMarketingNorthIowa': '/hvac-marketing-north-iowa',
  '/SmallBusinessMarketingNorthIowa': '/north-iowa-southern-minnesota',
  '/contractor-marketing-north-iowa': '/hvac-marketing-north-iowa',
  '/small-business-marketing-north-iowa': '/north-iowa-southern-minnesota',
  '/website-rebuilds/mason-city-ia': '/mason-city-iowa',
  '/website-rebuilds/rochester-mn': '/rochester-minnesota',
  '/website-rebuilds/austin-mn': '/north-iowa-southern-minnesota',
  '/website-rebuilds/albert-lea-mn': '/north-iowa-southern-minnesota',
  '/social-media/mason-city-ia': '/mason-city-iowa',
  '/social-media/rochester-mn': '/rochester-minnesota',
  '/social-media/austin-mn': '/north-iowa-southern-minnesota',
  '/social-media/albert-lea-mn': '/north-iowa-southern-minnesota',
  // Consolidate the former public duplicate under the canonical service URL.
  // The accessibility service pages were merged into one (Dec 14, 2026).
  '/accessible-websites': '/ada-website-compliance',
  '/website-rebuilds': '/services/website-rebuilds',
  // The former Business Journey is now part of the canonical client process.
  '/business-journey': '/work-with-nta',
  '/BusinessJourney': '/work-with-nta',
  '/restaurant-social-media': '/restaurants',
  // Retired public addresses still appearing in Search Console.
  '/services/ai-managed-marketing': '/ai-marketing-platform',
  '/services/ai-marketing-systems': '/ai-marketing-platform',
  '/SocialMediaContentSystem': '/ai-social-media',
  '/social-media': '/ai-social-media',
  '/CommunityPartnerProgram': '/community-partner',
  '/getStarted': '/start',
  '/TheHiddenCostOfOutdatedMarketing': '/hidden-cost-of-outdated-marketing',
  '/SocialMediaRochesterMN': '/ai-social-media',
  '/book-a-call': '/book-call',
  // Retired industry cards now continue to relevant reviewed questions.
  '/industries/small-local': '/knowledge/questions/how-do-i-market-a-local-service-business',
  '/industries/service-trades': '/knowledge/questions/how-can-ai-help-with-customer-follow-up',
  '/industries/professionals': '/knowledge/questions/how-can-ai-use-knowledge-already-inside-my-company',
  '/industries/nonprofits': '/knowledge/questions/how-can-ai-help-me-keep-track-of-several-projects',
};

function LegacyBookingRedirect() {
  const { search, hash } = useLocation();
  return <Navigate to={{ pathname: '/book-call', search, hash }} replace />;
}

function ScrollToTopOnRouteChange() {
  const { pathname, hash } = useLocation();
  const initialRoute = useRef(true);

  useEffect(() => {
    // Keep anchor navigation intact. On client-side page changes, move keyboard
    // and screen-reader focus into the new page instead of leaving it on an old link.
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      if (!initialRoute.current) {
        requestAnimationFrame(() => {
          const target = document.querySelector('main, [role="main"], h1');
          if (!target) return;
          target.setAttribute('tabindex', '-1');
          target.focus({ preventScroll: true });
        });
      }
    }
    initialRoute.current = false;
  }, [pathname, hash]);

  return null;
}

function PublicRoutes() {
  return (
    <>
      <ScrollToTopOnRouteChange />
      <Routes>
      {Object.entries(LEGACY_PUBLIC_REDIRECTS).map(([from, to]) => (
        <Route key={`legacy-public:${from}`} path={from} caseSensitive element={to === '/book-call' ? <LegacyBookingRedirect /> : <Navigate to={to} replace />} />
      ))}
      <Route
        path="/"
        element={
          <LayoutWrapper currentPageName={mainPageKey}>
            {MainPage ? <MainPage /> : <PageNotFound />}
          </LayoutWrapper>
        }
      />
      {Object.entries(PublicPages)
        .filter(([pageKey]) => pageKey !== mainPageKey)
        .map(([pageKey, Page]) => (
          <Route
            key={pageKey}
            path={`/${pageKey}`}
            element={
              <LayoutWrapper currentPageName={pageKey}>
                <Page />
              </LayoutWrapper>
            }
          />
        ))}
      {PUBLIC_ROUTE_ALIASES.map(({ path, Page }) => (
        <Route
          key={`public-alias:${path}`}
          path={path}
          element={
            <LayoutWrapper currentPageName={path}>
              <Page />
            </LayoutWrapper>
          }
        />
      ))}
      <Route path="/admin/meshy" element={<CoreHubRedirect destination="/admin/meshy" />} />
      <Route path="/Login" element={<CoreHubRedirect />} />
      <Route path="/login" element={<CoreHubRedirect />} />
      <Route path="/partner-portal/*" element={<CoreHubRedirect />} />
      <Route path="/partner-quick-start/*" element={<CoreHubRedirect />} />
      <Route path="/progress" element={<CoreHubRedirect />} />
      <Route path="/my-growth-journey" element={<CoreHubRedirect />} />
      <Route path="/my-growth-workspace" element={<CoreHubRedirect />} />
      <Route path="/business-profile" element={<CoreHubRedirect />} />
      <Route path="/support" element={<CoreHubRedirect />} />
      <Route path="/admin-center/*" element={<CoreHubRedirect />} />
      <Route path="/admin-dashboard/*" element={<CoreHubRedirect />} />
      <Route path="/client-dashboard/*" element={<CoreHubRedirect />} />
      <Route path="/nta/data-hub/*" element={<CoreHubRedirect />} />
      <Route path="/portal/*" element={<CoreHubRedirect />} />
      <Route path="/agency/*" element={<CoreHubRedirect />} />
      <Route path="/admin/*" element={<CoreHubRedirect />} />
      <Route path="/client/*" element={<CoreHubRedirect />} />
      <Route path="/ops/*" element={<CoreHubRedirect />} />
      <Route path="/sales/*" element={<CoreHubRedirect />} />
      <Route path="/reseller/*" element={<CoreHubRedirect />} />
      <Route path="/dashboard/*" element={<CoreHubRedirect />} />
      <Route path="/crm/*" element={<CoreHubRedirect />} />
      <Route path="/leads/*" element={<CoreHubRedirect />} />
      <Route path="/content-command/*" element={<CoreHubRedirect />} />
      <Route path="/content-center/*" element={<CoreHubRedirect />} />
      <Route path="/billing/*" element={<CoreHubRedirect />} />
      <Route path="/settings/*" element={<CoreHubRedirect />} />
      <Route path="/workspace/*" element={<CoreHubRedirect />} />
      <Route path="/executive-dashboard/*" element={<CoreHubRedirect />} />
      <Route path="/nta/*" element={<CoreHubRedirect />} />
      <Route path="*" element={<LegacyPrivateRouteRedirect />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <NTADataProvider>
          <Router>
            <RouteMeta />
            <ExperienceProvider>
              <PublicRoutes />
            </ExperienceProvider>
          </Router>
          <Toaster />
          <SonnerToaster position="top-center" richColors closeButton />
        </NTADataProvider>
      </QueryClientProvider>
    </AuthProvider>
  );
}
