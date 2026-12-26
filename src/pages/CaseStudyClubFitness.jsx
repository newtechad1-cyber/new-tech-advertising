import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock3, Globe, MessageSquareText, Monitor } from 'lucide-react';
import MarketingNav from '@/components/nav/MarketingNav';
import SiteFooter from '@/components/marketing/SiteFooter';
import SEOHead from '@/components/shared/SEOHead';
import PageQuestionLinks from '@/components/shared/PageQuestionLinks';

export default function CaseStudyClubFitness() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 font-sans flex flex-col">
      <SEOHead
        title="Club Fitness, Fort Dodge | Website Rebuild Case Study | NTA"
        description="How New Tech Advertising rebuilt the website for Club Fitness in Fort Dodge, Iowa, and the honest lesson about keeping busy owners moving forward."
        canonical="https://newtechadvertising.com/case-studies/club-fitness"
        articleData={{
          title: 'Club Fitness, Fort Dodge — A Live Website Rebuild and an Honest Lesson on Follow-Through',
          description: 'How New Tech Advertising rebuilt the website for Club Fitness in Fort Dodge, Iowa, and the honest lesson about keeping busy owners moving forward.',
          author: 'Rick Hesse',
          datePublished: '2026-12-26',
          dateModified: '2026-12-26',
          slug: '/case-studies/club-fitness',
        }}
      />
      <MarketingNav />

      <div className="flex-grow pt-24 pb-12">
        <main className="max-w-4xl mx-auto px-6">
          <div className="flex items-center gap-2 text-sm text-slate-500 mb-8">
            <Link to="/" className="hover:text-white">Home</Link>
            <span>›</span>
            <Link to="/case-studies" className="hover:text-white">Case Studies</Link>
            <span>›</span>
            <span className="text-slate-300">Club Fitness, Fort Dodge</span>
          </div>

          <header className="mb-12">
            <span className="text-sky-400 font-bold uppercase tracking-wider text-sm">Fort Dodge, Iowa · Live Website Rebuild</span>
            <h1 className="text-4xl md:text-5xl font-black text-white mt-3 mb-5 leading-tight">
              Club Fitness, Fort Dodge — Clear Service Pages, a Live Website, and an Honest Lesson on Follow-Through
            </h1>
            <p className="text-xl text-slate-400 leading-relaxed">
              Club Fitness is an 18+ fitness and recovery center in Fort Dodge, Iowa. New Tech Advertising rebuilt the website at <a href="https://clubfitnessfd.com/" target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:text-sky-300 underline">clubfitnessfd.com</a> so prospective members can understand what the club offers, see 24/7 access clearly, and take an easy next step to join.
            </p>
          </header>

          <div className="grid sm:grid-cols-2 gap-4 mb-12">
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
              <div className="flex items-center gap-2 text-sky-400 font-semibold text-sm mb-2">
                <Globe className="w-4 h-4" aria-hidden="true" /> Live public site
              </div>
              <a href="https://clubfitnessfd.com/" target="_blank" rel="noopener noreferrer" className="text-white font-bold text-lg hover:text-sky-300 underline">
                clubfitnessfd.com ↗
              </a>
              <p className="text-slate-400 text-sm mt-2">Approved client work you can inspect directly on your phone or computer.</p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
              <div className="flex items-center gap-2 text-sky-400 font-semibold text-sm mb-2">
                <Monitor className="w-4 h-4" aria-hidden="true" /> Focus of the rebuild
              </div>
              <p className="text-white font-bold text-lg">Clear pages &amp; an easy join path</p>
              <p className="text-slate-400 text-sm mt-2">Built around 18+ fitness and recovery offerings, 24/7 access, and simple mobile browsing.</p>
            </div>
          </div>

          <article className="prose prose-invert prose-lg max-w-none">
            <h2>What NTA built</h2>
            <p>
              A gym website has a simple job: show people who the space is for, answer the practical questions they have before walking in, and make joining or asking a question straightforward. NTA rebuilt the Club Fitness site with clear service pages, straightforward 24/7 access messaging, and a cleaner path for prospective members to take action.
            </p>
            <p>
              NTA also built appointment-handling support around the club’s workflow so inquiries and follow-up could live in one organized place instead of getting lost in busy days.
            </p>
          </article>

          <div className="space-y-3 my-8">
            {[
              'Rebuilt the public website on the live custom domain clubfitnessfd.com.',
              'Organized pages around the club’s 18+ fitness and recovery positioning and 24/7 access.',
              'Designed a simpler mobile path for prospective members to learn more and join.',
              'Built supporting appointment tooling to help reduce manual back-and-forth.',
            ].map(item => (
              <div key={item} className="flex items-start gap-3 bg-slate-900/60 border border-slate-800 p-4 rounded-lg">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" aria-hidden="true" />
                <span className="text-sm leading-relaxed">{item}</span>
              </div>
            ))}
          </div>

          <div className="bg-amber-500/10 border border-amber-400/30 rounded-xl p-6 my-10">
            <div className="flex items-center gap-2 text-amber-300 font-semibold mb-2">
              <Clock3 className="w-5 h-5" aria-hidden="true" /> What this case study proves — and what it doesn’t
            </div>
            <p className="text-slate-300 leading-relaxed">
              This page documents delivered, live website work on <span className="text-white font-medium">clubfitnessfd.com</span>. It does not claim a specific increase in memberships or revenue, because getting ongoing photos, updates, and follow-through from a busy owner has been slow. Sharing that honestly matters: a great website only reaches its full potential when both sides stay connected.
            </p>
          </div>

          <article className="prose prose-invert prose-lg max-w-none">
            <h2>The lesson that changed how NTA works</h2>
            <p>
              Over the years, the single biggest bottleneck on client websites wasn’t technology — it was making it easy for busy owners to hand over the small details, photos, and approvals needed to finish the job. When owners don’t have a simple way to participate (or don’t clearly see why a piece of info matters), projects stall.
            </p>
            <p>
              That experience shaped NTA’s entire process today: explain every request in plain English, let owners reply by phone, text, or voice note, show a working draft early, and agree on the next simple step before anything gets complicated.
            </p>
          </article>

          <div className="mt-12 bg-gradient-to-r from-sky-900/30 to-slate-900 border border-sky-500/30 rounded-2xl p-8 text-center">
            <MessageSquareText className="w-8 h-8 text-sky-400 mx-auto mb-3" aria-hidden="true" />
            <h2 className="text-2xl font-bold text-white mb-3">Want a clear, low-friction website rebuild?</h2>
            <p className="text-slate-400 mb-6 max-w-xl mx-auto">Start with a free written Business Gap Audit. You’ll see what’s working, what’s missing, and the simplest next step.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/free-audit" className="inline-flex items-center justify-center gap-2 bg-sky-600 hover:bg-sky-500 text-white font-semibold px-6 py-3 rounded-xl">
                Get my free Business Gap Audit <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </Link>
              <Link to="/fort-dodge-iowa" className="inline-flex items-center justify-center gap-2 border border-slate-600 hover:border-slate-400 text-white font-semibold px-6 py-3 rounded-xl">
                More about NTA in Fort Dodge
              </Link>
            </div>
          </div>

          <div className="mt-16 pt-8 border-t border-slate-800 flex flex-col sm:flex-row justify-between gap-4">
            <Link to="/case-studies/monson-plumbing" className="text-slate-400 hover:text-white font-medium flex items-center gap-1">
              <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Previous: Monson Plumbing
            </Link>
            <Link to="/case-studies/cattlemans-dining" className="text-sky-400 hover:text-sky-300 font-medium flex items-center gap-1">
              Next: Cattleman’s Dining <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </main>
      </div>

      <PageQuestionLinks pagePath="/case-studies/club-fitness" />
      <SiteFooter />
    </div>
  );
}
