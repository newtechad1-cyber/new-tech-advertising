import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';

const LOGO_URL = 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/691f41a18de4a7f498c8f884/45ced7207_nta_logo_header_1600x320.png';
const OPPORTUNITY_HREF = '/digital-growth-advisor';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  {
    label: 'How It Works',
    href: '/start',
    children: [
      { label: 'Start Here', href: '/start', desc: 'Your first step to working with NTA' },
      { label: 'How It Works', href: '/growth-system', desc: 'The connected growth system' },
      { label: 'Work With NTA', href: '/work-with-nta', desc: 'A Working Brain shaped around your business' },
      { label: 'Growth Roadmap', href: '/growth-roadmap-generator', desc: 'Map your path to growth' },
      { label: 'Digital Growth Office', href: '/operating-system', desc: 'The connected system behind your growth' },
      { label: 'Your Digital Growth Guide', href: '/growth-guide', desc: 'Talk through your business, your way' },
      { label: 'Gap Audit', href: '/free-audit', desc: 'A practical look at your business' },
    ],
  },
  {
    label: 'Learn',
    href: '/knowledge',
    children: [
      { label: 'Find an Answer', href: '/knowledge/questions', desc: 'Search questions and lessons in your own words' },
      { label: 'The NTA Point of View', href: '/point-of-view', desc: 'Our philosophy and experience' },
      { label: 'Knowledge Library', href: '/knowledge', desc: 'Read practical lessons and ideas' },
      { label: 'Free Business Planning Guide', href: '/business-planning-guide', desc: 'Explore an idea or build a plan through conversation' },
      { label: 'Video Library', href: '/learning-center/videos', desc: 'Watch NTA videos by topic' },
      { label: 'Podcast Library — Listen', href: '/podcasts', desc: 'Listen to complete Growth Show episodes' },
      { label: 'Books', href: '/books', desc: 'Explore free practical business books' },
      { label: 'Practical AI', href: '/practical-ai-for-small-business', desc: 'Practical AI for small businesses' },
      { label: 'Better Business Building Book', href: '/better-business-book', desc: 'A free, practical book for owners' },
      { label: 'Growth Show — Watch or Listen', href: '/growth-show', desc: 'Full videos, podcast audio and related lessons' },
      { label: 'NTA Journal', href: '/journal', desc: 'Weekly practical ideas for business growth, marketing, and AI' },
      { label: 'Case Studies', href: '/case-studies', desc: 'See how the work comes together' },
    ],
  },
  {
    label: 'Solutions',
    href: '/services',
    children: [
      { label: 'AI for Small Business', href: '/ai-marketing-platform', desc: 'Practical ways AI can support your business' },
      { label: 'Websites', href: '/ai-websites', desc: 'Understand what your website should accomplish' },
      { label: 'Retail & Online Stores', href: '/ai-websites#retail-and-online-stores', desc: 'Connect shopping, purchases, and repeat customers' },
      { label: 'Marketing', href: '/ai-social-media', desc: 'Turn business knowledge into useful communication' },
      { label: 'AI Search Visibility', href: '/ai-seo', desc: 'Help Google and AI systems understand and cite useful answers from your business' },
      { label: 'Industry Solutions', href: '/industries', desc: 'See how the Growth Roadmap fits your industry' },
      { label: 'Restaurant Solutions', href: '/restaurants', desc: 'Build a stronger restaurant with your whole team' },
      { label: 'HVAC', href: '/hvac-marketing-north-iowa', desc: 'Practical growth ideas for HVAC businesses' },
      { label: 'Local Lead Systems', href: '/local-lead-systems', desc: 'Connect visibility, response and follow-up' },
      { label: 'Streaming TV', href: '/streaming-tv-advertising', desc: 'Understand where streaming TV may fit' },
      { label: 'Back Office', href: '/back-office-solutions', desc: 'Connect the work happening behind the scenes' },
    ],
  },
  { label: 'Advertising Support', href: '/video-advertising-management' },
  {
    label: 'Opportunity',
    href: OPPORTUNITY_HREF,
    children: [
      { label: 'Digital Growth Advisor', href: OPPORTUNITY_HREF, desc: 'Learn AI. Learn Business. Help Businesses Grow.' },
      { label: 'Account Manager', href: '/account-manager', desc: 'Manage ongoing client and partner relationships' },
      { label: 'Community Partner', href: '/community-partner', desc: 'Help businesses and organizations learn and connect' },
    ],
  },
  {
    label: 'About',
    href: '/why-nta',
    children: [
      { label: 'About Rick', href: '/our-story', desc: 'The story behind NTA' },
      { label: 'Why NTA', href: '/why-nta', desc: 'Why this work matters' },
      { label: 'Contact', href: '/contact', desc: 'Call, text, email, or a conversation' },
    ],
  },
];

function DropdownMenu({ items, onClose, id }) {
  return (
    <div id={id} className="absolute left-0 top-full z-50 mt-1 max-h-[calc(100vh-5rem)] w-72 overflow-y-auto overscroll-contain rounded-xl border border-slate-100 bg-white py-2 shadow-xl">
      {items.map((item) => (
        <Link
          key={item.label}
          to={item.href}
          onClick={onClose}
          className="flex flex-col px-4 py-3 transition-colors hover:bg-slate-50"
        >
          <span className="text-sm font-semibold text-slate-900">{item.label}</span>
          {item.desc && <span className="mt-1 text-[13px] leading-snug text-slate-600">{item.desc}</span>}
        </Link>
      ))}
    </div>
  );
}

export default function MarketingNav() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const mobileToggleRef = useRef(null);
  const mobileCloseRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const homeLinkRef = useRef(null);
  const desktopDropdownTriggerRef = useRef(null);

  useEffect(() => {
    const closeDropdown = () => setActiveDropdown(null);
    document.addEventListener('click', closeDropdown);
    return () => document.removeEventListener('click', closeDropdown);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.body.classList.add('mobile-nav-open');
    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.classList.remove('mobile-nav-open');
    };
  }, [mobileOpen]);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1280px)');
    const synchronizeMenu = () => {
      if (desktop.matches) {
        const menu = mobileMenuRef.current;
        // Hiding the drawer at this breakpoint can move focus to body before
        // the media-query callback runs. Keep that keyboard path visible too.
        const focusWasInMenu = menu && (menu.contains(document.activeElement) || document.activeElement === document.body);
        setMobileOpen(false);
        setMobileExpanded(null);
        if (focusWasInMenu) homeLinkRef.current?.focus({ preventScroll: true });
      } else {
        setActiveDropdown(null);
      }
    };
    synchronizeMenu();
    desktop.addEventListener('change', synchronizeMenu);
    return () => desktop.removeEventListener('change', synchronizeMenu);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    mobileCloseRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        setMobileExpanded(null);
        mobileToggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    if (!activeDropdown) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveDropdown(null);
        desktopDropdownTriggerRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [activeDropdown]);

  const closeMobile = () => {
    setMobileOpen(false);
    setMobileExpanded(null);
    mobileToggleRef.current?.focus();
  };

  const keepFocusInMobileMenu = (event) => {
    if (event.key !== 'Tab') return;
    const focusable = [...event.currentTarget.querySelectorAll('a[href], button:not([disabled])')];
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (!first || !last) return;
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const openGrowthGuide = (source) => {
    window.dispatchEvent(new CustomEvent('nta:open-growth-guide', { detail: { source } }));
  };

  return (
    <>
      <nav
        aria-label="Main website navigation"
        className="fixed inset-x-0 top-0 z-[100] h-16 isolate border-b border-slate-800 bg-slate-950/[0.98] shadow-lg backdrop-blur"
      >
        <div className="mx-auto flex h-16 w-full max-w-[1600px] items-center justify-between gap-2 px-4 sm:px-6">
          <Link ref={homeLinkRef} to="/" className="inline-flex min-w-0 shrink-0" aria-label="New Tech Advertising home">
            <img src={LOGO_URL} alt="New Tech Advertising" className="h-8 max-w-[155px] object-contain sm:h-10 sm:max-w-none" />
          </Link>

          <div className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 xl:flex">
            {NAV_LINKS.map((link) => (
              <div key={link.label} className="relative" onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setActiveDropdown(null);
              }}>
                {link.children ? (
                  <button
                    type="button"
                    aria-expanded={activeDropdown === link.label}
                    aria-controls={"desktop-nav-" + link.label.toLowerCase().replace(/\s+/g, "-")}
                    aria-haspopup="true"
                    onClick={(event) => {
                      desktopDropdownTriggerRef.current = event.currentTarget;
                      event.stopPropagation();
                      setActiveDropdown(activeDropdown === link.label ? null : link.label);
                    }}
                    className="flex items-center gap-1 whitespace-nowrap rounded-lg px-2 py-2 text-[13px] font-medium text-slate-300 transition-colors hover:text-white xl:px-3 xl:text-sm"
                  >
                    {link.label}
                    <ChevronDown className={'h-3.5 w-3.5 transition-transform ' + (activeDropdown === link.label ? 'rotate-180' : '')} />
                  </button>
                ) : (
                  <Link
                    to={link.href}
                    className="block whitespace-nowrap rounded-lg px-2 py-2 text-[13px] font-medium text-slate-300 transition-colors hover:text-white xl:px-3 xl:text-sm"
                  >
                    {link.label}
                  </Link>
                )}
                {link.children && activeDropdown === link.label && (
                  <DropdownMenu id={"desktop-nav-" + link.label.toLowerCase().replace(/\s+/g, "-")} items={link.children} onClose={() => setActiveDropdown(null)} />
                )}
              </div>
            ))}
          </div>

          <div className="hidden shrink-0 items-center gap-2 xl:flex">
            <a href="tel:6414208816" className="hidden text-xs font-medium text-slate-400 transition-colors hover:text-white 2xl:inline">
              641-420-8816
            </a>
            <Link
              to="/free-audit"
              className="whitespace-nowrap rounded-lg border border-blue-500/50 px-3 py-2 text-sm font-semibold text-blue-200 transition-colors hover:border-blue-300 hover:bg-blue-500/10 hover:text-white"
            >
              Free Audit
            </Link>
            <button
              type="button"
              onClick={() => openGrowthGuide('main_navigation')}
              aria-label="Ask the Guide: open Your Digital Growth Guide"
              title="Open Your Digital Growth Guide"
              className="whitespace-nowrap rounded-lg bg-blue-600 px-3 py-2 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-colors hover:bg-blue-500"
            >
              Ask the Guide
            </button>
          </div>

          <button
            ref={mobileToggleRef}
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-main-menu"
            aria-label={mobileOpen ? 'Close website menu' : 'Open website menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 text-slate-200 transition-colors hover:bg-slate-900 hover:text-white xl:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div ref={mobileMenuRef} id="mobile-main-menu" role="dialog" aria-label="Website menu" aria-modal="true" onKeyDown={keepFocusInMobileMenu} className="absolute inset-x-0 top-16 z-40 h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain bg-slate-950 xl:hidden">
            <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2">
              <span className="font-semibold text-white">Website menu</span>
              <button
                ref={mobileCloseRef}
                type="button"
                onClick={closeMobile}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-semibold text-slate-200 hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300"
              >
                <X className="h-5 w-5" aria-hidden="true" /> Close menu
              </button>
            </div>
            <div className="space-y-1 px-4 py-4">
              {NAV_LINKS.map((link) => (
                <div key={link.label}>
                  {link.children ? (
                    <>
                      <button
                        type="button"
                        aria-expanded={mobileExpanded === link.label}
                        onClick={() => setMobileExpanded(mobileExpanded === link.label ? null : link.label)}
                        className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-base font-semibold text-white hover:bg-slate-800"
                      >
                        {link.label}
                        <ChevronDown className={'h-4 w-4 text-slate-400 transition-transform ' + (mobileExpanded === link.label ? 'rotate-180' : '')} />
                      </button>
                      {mobileExpanded === link.label && (
                        <div className="mb-1 ml-4 space-y-0.5 border-l border-slate-800 pl-3">
                          {link.children.map((child) => (
                            <Link key={child.label} to={child.href} onClick={closeMobile} className="block rounded-lg px-3 py-2.5 hover:bg-slate-800">
                              <div className="text-sm font-medium text-white">{child.label}</div>
                              {child.desc && <div className="mt-1 text-[13px] leading-snug text-slate-300">{child.desc}</div>}
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link to={link.href} onClick={closeMobile} className="block rounded-lg px-4 py-3 text-base font-semibold text-white hover:bg-slate-800">
                      {link.label}
                    </Link>
                  )}
                </div>
              ))}
            </div>

            <div className="space-y-3 border-t border-slate-800 px-4 py-6">
              <Link to="/free-audit" onClick={closeMobile} className="flex w-full items-center justify-center rounded-xl border border-blue-500/50 py-3 font-bold text-blue-200 transition-colors hover:border-blue-300 hover:bg-blue-500/10 hover:text-white">
                Free Business Gap Audit
              </Link>
              <button
                type="button"
                onClick={() => {
                  closeMobile();
                  openGrowthGuide('mobile_navigation');
                }}
                aria-label="Ask the Guide: open Your Digital Growth Guide"
                className="flex w-full items-center justify-center rounded-xl bg-blue-600 py-3 font-bold text-white transition-colors hover:bg-blue-500"
              >
                Ask the Guide
              </button>
              <div className="flex justify-center gap-6 border-t border-slate-800 pt-4 text-sm text-slate-400">
                <a href="tel:6414208816" className="transition-colors hover:text-slate-300">641-420-8816</a>
                <Link to="/contact" className="transition-colors hover:text-slate-300" onClick={closeMobile}>Support</Link>
              </div>
            </div>
          </div>
        )}
      </nav>

      <div className="h-16" aria-hidden="true" />
    </>
  );
}
