import { ArrowRight, CircleHelp, ClipboardCheck, Inbox, Link2, Phone, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { trackJourneyEvent } from '@/lib/journeyAnalytics';
import { BOOKING_EXTERNAL_URL } from '@/components/config/bookingConfig';
import { NTA_GOOGLE_BUSINESS_PROFILE_URL, NTA_GOOGLE_REVIEWS } from '@/config/serviceArea';

// December 10, 2026 Copy Chief rewrite, updated December 12, 2026 with Rick's
// approval (Money Maker plan, move 3): lead with getting found, keep "fix that
// first", and make the free written Gap Audit the one primary action. Calling
// or texting Rick is the only other button; booking and the Guide stay as quiet links.
const BUSINESS_PATHS = [
  {
    title: 'Get found by more local customers',
    description: 'Show up when people nearby search Google or ask AI tools like ChatGPT for what you offer.',
    to: '/ai-seo',
    icon: Search,
    step: 'get_found'
  },
  {
    title: 'Stop losing inquiries',
    description: 'Make sure every call, form, and message gets a quick, helpful reply, with AI handling the routine parts.',
    to: '/knowledge/questions/how-can-ai-help-with-customer-follow-up',
    icon: Inbox,
    step: 'follow_up'
  },
  {
    title: 'Get work off your plate',
    description: 'Turn repeated questions, follow-ups, and busywork into a system your team can run without you.',
    to: '/operating-system',
    icon: Link2,
    step: 'get_connected'
  }
];

// Jay Monson's quote as already published on the NTA site (TrialStart) and the
// result he reported in the Monson case study. Do not paraphrase the quote.
const CLIENT_QUOTE = {
  text: 'The brand setup was spot-on from day one. They used what I submitted and the content actually sounded like me.',
  name: 'Jay Monson',
  business: 'Monson Plumbing, Heating & Excavating, Mason City',
  path: '/case-studies/monson-plumbing'
};

export default function HeroSection() {
  const openGrowthGuide = (source = 'homepage_hero', question = '') => {
    trackJourneyEvent('question_growth_guide_opened', {
      route: '/',
      step: source === 'homepage_question_paths' ? 'dont_know_what_to_fix_first' : 'ask_a_question',
      source
    });
    window.dispatchEvent(new CustomEvent('nta:open-growth-guide', {
      detail: { source, ...(question ? { question } : {}) }
    }));
  };

  const trackQuestionPath = (step) => {
    trackJourneyEvent('question_path_opened', {
      route: '/',
      step,
      source: 'homepage_question_paths'
    });
  };

  return (
    <section className="relative overflow-hidden bg-slate-950 pb-20 pt-20 text-white lg:pb-28 lg:pt-28">
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute -left-24 top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-3xl" />
        <div className="absolute right-0 top-0 h-[34rem] w-[34rem] rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent" />
      </div>

      <div className="container relative z-10 mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">Practical AI, websites and local marketing for small businesses in Mason City, North Iowa and Southern Minnesota</h1>
          <p className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">Get found on Google and in AI answers. One fix at a time.</p>
          <div className="mx-auto mt-7 max-w-3xl space-y-4 text-lg leading-relaxed text-slate-300 md:text-xl">
            <p className="speakable font-semibold text-white">Find the one thing holding your business back, and fix that first.</p>
            <p>Customers can’t find you. Inquiries slip through the cracks. Too much of the work depends on you. A free written Business Gap Audit shows where you stand and which fix matters most, with no call required and no obligation.</p>
          </div>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/free-audit" id="homepage-free-audit" onClick={() => trackJourneyEvent('free_audit_opened', { route: '/', step: 'free_audit', source: 'homepage_hero' })} className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-4 font-bold text-white transition-colors hover:bg-blue-500"><ClipboardCheck className="h-5 w-5" aria-hidden="true" /> Get my free Business Gap Audit</Link>
            <a href="tel:+16414208816" id="homepage-call-rick" onClick={() => trackJourneyEvent('call_opened', { route: '/', step: 'call_or_text', source: 'homepage_hero' })} className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-600 bg-slate-900/60 px-7 py-4 font-bold text-white transition-colors hover:border-slate-400 hover:bg-slate-800"><Phone className="h-5 w-5" aria-hidden="true" /> Call or text Rick: 641-420-8816</a>
          </div>
          <p className="mt-5 text-sm font-semibold text-slate-200">
            <a href={NTA_GOOGLE_BUSINESS_PROFILE_URL} target="_blank" rel="noopener noreferrer" id="homepage-google-reviews" className="inline-flex min-h-11 items-center gap-2 hover:text-white">
              <span className="text-amber-300" aria-hidden="true">★★★★★</span>
              <span>{NTA_GOOGLE_REVIEWS.rating} from {NTA_GOOGLE_REVIEWS.count} Google reviews</span>
            </a>
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-400">
            <a href={BOOKING_EXTERNAL_URL} target="_blank" rel="noopener noreferrer" id="homepage-book-conversation" onClick={() => trackJourneyEvent('booking_opened', { route: '/', step: 'book_conversation', source: 'homepage_hero' })} className="inline-flex min-h-11 items-center font-semibold text-cyan-300 hover:text-white">Book a free 30-minute conversation with Rick</a>
            {' · '}
            <Link to="/growth-guide" id="homepage-growth-guide-launcher" aria-haspopup="dialog" onClick={(event) => { event.preventDefault(); openGrowthGuide(); }} className="inline-flex min-h-11 items-center font-semibold text-cyan-300 hover:text-white">Not ready to talk? Ask Your Digital Growth Guide™</Link>
            {' · '}
            <Link to="/contact" className="inline-flex min-h-11 items-center font-semibold text-cyan-300 hover:text-white">Other ways to reach Rick</Link>
          </p>
          <p className="mx-auto mt-1 max-w-2xl text-sm leading-relaxed text-slate-400">We’ll confirm what we heard before recommending a next step. You stay in control of important decisions. <Link to="/knowledge/questions" className="inline-flex min-h-11 items-center font-semibold text-cyan-300 hover:text-white">Prefer to learn first? Understand practical AI and business growth in plain language</Link></p>

          <figure className="mx-auto mt-8 max-w-2xl rounded-2xl border border-slate-800 bg-slate-900/60 px-6 py-5 text-left">
            <blockquote className="text-base leading-7 text-white md:text-lg">&ldquo;{CLIENT_QUOTE.text}&rdquo;</blockquote>
            <figcaption className="mt-3 text-sm text-slate-300"><span className="font-semibold text-cyan-200">{CLIENT_QUOTE.name}</span>, {CLIENT_QUOTE.business}</figcaption>
            <p className="mt-3 text-sm leading-6 text-slate-400">Jay also says the new website is already bringing him business. <Link to={CLIENT_QUOTE.path} className="font-semibold text-cyan-300 hover:text-white">Read the Monson story <ArrowRight className="inline h-4 w-4" aria-hidden="true" /></Link></p>
          </figure>
        </div>

        <div className="mx-auto mt-10 max-w-2xl text-center md:mt-12">
          <h2 className="text-2xl font-bold tracking-tight text-white md:text-3xl">Or start with what’s slowing you down.</h2>
        </div>

        <div className="mx-auto mt-6 grid max-w-5xl gap-4 md:mt-8 md:grid-cols-2">
          {BUSINESS_PATHS.map(({ title, description, to, icon: Icon, step }) => (
            <Link
              key={step}
              to={to}
              onClick={() => trackQuestionPath(step)}
              className="group rounded-2xl border border-slate-800 bg-slate-900/60 p-6 text-left transition-colors hover:border-blue-500/60 hover:bg-slate-900"
            >
              <div className="mb-5 flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-300">
                  <Icon className="h-5 w-5" />
                </div>
                <ArrowRight className="h-5 w-5 text-slate-600 transition-transform group-hover:translate-x-1 group-hover:text-blue-300" />
              </div>
              <h3 className="text-xl font-bold text-white">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">{description}</p>
            </Link>
          ))}

          <button
            type="button"
            onClick={() => openGrowthGuide('homepage_question_paths', 'I do not know what to fix first.')}
            className="group rounded-2xl border border-cyan-400/25 bg-gradient-to-br from-blue-950/65 to-slate-900 p-6 text-left transition-colors hover:border-cyan-300/60"
          >
            <div className="mb-5 flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-200">
                <CircleHelp className="h-5 w-5" />
              </div>
              <ArrowRight className="h-5 w-5 text-cyan-300 transition-transform group-hover:translate-x-1" />
            </div>
            <h3 className="text-xl font-bold text-white">I don&apos;t know what to fix first</h3>
            <p className="mt-3 text-sm leading-6 text-slate-300">Tell Your Digital Growth Guide™ what is going on. Start with the question you have, even if you are not sure how to name it.</p>
          </button>
        </div>

      </div>
    </section>
  );
}