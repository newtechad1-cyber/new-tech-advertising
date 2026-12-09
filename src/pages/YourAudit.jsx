import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, FileText, MessageCircle, Phone } from 'lucide-react';
import MarketingNav from '@/components/nav/MarketingNav';
import SiteFooter from '@/components/marketing/SiteFooter';
import SEOHead from '@/components/shared/SEOHead';
import { followUpPath } from '@/lib/contentJourney';

// Personal landing page linked from Rick's Business Gap Audit emails.
// Not indexed. The email link carries campaign tags (never a name or email
// address); the site keeps them for this visit so a question sent from here
// reaches Rick with the prospect's context.
export const AUDIT_PAGE_CONTEXT = { path: '/your-audit', title: 'Your Business Gap Audit' };

const LESSONS = [
  { title: 'What do customers check before they contact a business?', path: '/knowledge/questions/what-do-customers-check-before-contacting-a-business' },
  { title: 'Why isn’t my website generating leads?', path: '/knowledge/questions/why-isnt-my-website-generating-leads' },
  { title: 'How do I avoid being oversold on marketing or technology?', path: '/knowledge/questions/how-do-i-avoid-being-oversold-on-marketing-or-technology' },
];

export default function YourAudit() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <SEOHead
        title="Your Business Gap Audit | New Tech Advertising"
        description="Questions about the Business Gap Audit Rick Hesse sent you? Ask Rick directly, pick a time to talk, or read the lessons behind it."
        noIndex
      />
      <MarketingNav />
      <main className="px-6 pb-20 pt-24">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-widest text-blue-300">Your Business Gap Audit</p>
          <h1 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">Thanks for taking a look.</h1>
          <p className="mt-5 text-lg leading-8 text-slate-300">
            I put the audit together from what a customer can see about your business online. It is yours to keep, with no charge or obligation.
            If something in it raised a question, or you would like to talk it through, here is the easiest way to reach me.
          </p>
          <p className="mt-3 text-slate-400">— Rick Hesse, New Tech Advertising, Mason City, Iowa</p>

          <div className="mt-10 grid gap-4">
            <Link
              to={followUpPath(AUDIT_PAGE_CONTEXT)}
              className="flex items-start gap-4 rounded-2xl border border-blue-500/60 bg-blue-600/15 p-6 transition hover:border-blue-400 hover:bg-blue-600/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400"
            >
              <MessageCircle className="mt-1 h-6 w-6 flex-shrink-0 text-blue-300" aria-hidden="true" />
              <span className="flex-1">
                <span className="block text-xl font-bold">Ask me a question</span>
                <span className="mt-1 block leading-7 text-slate-300">Send a short note about anything in the audit. I read every one and reply personally.</span>
              </span>
              <ArrowRight className="mt-1 h-5 w-5 flex-shrink-0 text-blue-300" aria-hidden="true" />
            </Link>

            <Link
              to="/book-call"
              className="flex items-start gap-4 rounded-2xl border border-slate-700 bg-slate-900/60 p-6 transition hover:border-blue-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400"
            >
              <CalendarDays className="mt-1 h-6 w-6 flex-shrink-0 text-blue-300" aria-hidden="true" />
              <span className="flex-1">
                <span className="block text-xl font-bold">Pick a time to talk</span>
                <span className="mt-1 block leading-7 text-slate-300">A relaxed conversation about what you are seeing in your business. No pitch, and you decide what comes next.</span>
              </span>
              <ArrowRight className="mt-1 h-5 w-5 flex-shrink-0 text-blue-300" aria-hidden="true" />
            </Link>

            <a
              href="tel:+16414208816"
              className="flex items-start gap-4 rounded-2xl border border-slate-700 bg-slate-900/60 p-6 transition hover:border-blue-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400"
            >
              <Phone className="mt-1 h-6 w-6 flex-shrink-0 text-blue-300" aria-hidden="true" />
              <span className="flex-1">
                <span className="block text-xl font-bold">Call or text 641-420-8816</span>
                <span className="mt-1 block leading-7 text-slate-300">If you would rather just talk, that works too.</span>
              </span>
            </a>
          </div>

          <section className="mt-14 border-t border-slate-800 pt-10" aria-labelledby="audit-lessons-heading">
            <div className="flex items-center gap-3">
              <FileText className="h-5 w-5 text-cyan-300" aria-hidden="true" />
              <h2 id="audit-lessons-heading" className="text-2xl font-bold">The thinking behind the audit</h2>
            </div>
            <p className="mt-3 leading-7 text-slate-300">If you prefer to read first, these short answers explain what I looked for and why it matters.</p>
            <ul className="mt-6 grid gap-3">
              {LESSONS.map((lesson) => (
                <li key={lesson.path}>
                  <Link to={lesson.path} className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900/50 p-4 font-semibold text-cyan-300 hover:border-cyan-400 hover:text-white">
                    {lesson.title}<ArrowRight className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <p className="mt-12 text-sm leading-6 text-slate-500">
            Prefer not to hear from me again? Reply “stop” to my email and I will not contact you further.
          </p>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
