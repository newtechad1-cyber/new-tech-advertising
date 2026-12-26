import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock3, MapPin, MessageSquareText, UtensilsCrossed } from 'lucide-react';
import MarketingNav from '@/components/nav/MarketingNav';
import SiteFooter from '@/components/marketing/SiteFooter';
import SEOHead from '@/components/shared/SEOHead';
import PageQuestionLinks from '@/components/shared/PageQuestionLinks';

export default function CaseStudyCattlemansDining() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 font-sans flex flex-col">
      <SEOHead
        title="Cattleman’s Dining, Belmond | Restaurant Case Study | NTA"
        description="Over a year of ongoing work with Cattleman’s Dining in Belmond, Iowa: website, menu, events, reservations, and a practical Restaurant Growth Roadmap."
        canonical="https://newtechadvertising.com/case-studies/cattlemans-dining"
        articleData={{
          title: 'Cattleman’s Dining, Belmond — Over a Year Building a Restaurant Website & Growth Roadmap',
          description: 'Over a year of ongoing work with Cattleman’s Dining in Belmond, Iowa: website, menu, events, reservations, and a practical Restaurant Growth Roadmap.',
          author: 'Rick Hesse',
          datePublished: '2026-12-26',
          dateModified: '2026-12-26',
          slug: '/case-studies/cattlemans-dining',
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
            <span className="text-slate-300">Cattleman’s Dining</span>
          </div>

          <header className="mb-12">
            <span className="text-orange-400 font-bold uppercase tracking-wider text-sm">Belmond, Iowa · Ongoing Client (1+ Year)</span>
            <h1 className="text-4xl md:text-5xl font-black text-white mt-3 mb-5 leading-tight">
              Cattleman’s Dining — Over a Year Building a Connected Restaurant Presence
            </h1>
            <p className="text-xl text-slate-400 leading-relaxed">
              Cattleman’s Dining at Belmond Country Club is a North Iowa steakhouse destination. New Tech Advertising has worked with Pete and the Cattleman’s team for over a year — building the website, showcasing the menu, specials, private events, and gallery, and shaping a practical Restaurant Growth Roadmap around the real strengths of the business.
            </p>
          </header>

          <div className="grid sm:grid-cols-3 gap-4 mb-12">
            {[
              { value: '1+ Year', label: 'Ongoing client relationship with NTA' },
              { value: 'Belmond, IA', label: 'Belmond Country Club steakhouse' },
              { value: 'In Progress', label: 'Custom domain rollout (cattlemansdining.com)' },
            ].map(item => (
              <div key={item.label} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-center">
                <div className="text-xl font-bold text-white">{item.value}</div>
                <div className="text-slate-400 text-sm mt-1">{item.label}</div>
              </div>
            ))}
          </div>

          <article className="prose prose-invert prose-lg max-w-none">
            <h2>What a destination restaurant needs online</h2>
            <p>
              When guests consider driving to a steakhouse, they want answers fast before they ever get in the car: What’s on the menu? Are there weekly specials? Can we host a private event? How do we reserve a table?
            </p>
            <p>
              NTA built Cattleman’s web presence around making those answers easy to find on a phone, paired with photography and clear next steps so visitors can feel confident making the drive.
            </p>
          </article>

          <div className="space-y-3 my-8">
            {[
              'Built a dedicated website featuring the menu, specials, private events, gallery, and a reserve-a-table path.',
              'Over a year of ongoing collaboration turning real restaurant strengths and team knowledge into a Restaurant Growth Roadmap.',
              'Preview site available now while moving to its custom domain (cattlemansdining.com).',
              'Honest pacing: built step by step around the owner’s actual schedule and priorities instead of a rigid agency script.',
            ].map(item => (
              <div key={item} className="flex items-start gap-3 bg-slate-900/60 border border-slate-800 p-4 rounded-lg">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" aria-hidden="true" />
                <span className="text-sm leading-relaxed">{item}</span>
              </div>
            ))}
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 my-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-orange-400 text-sm font-semibold mb-1">
                <MapPin className="w-4 h-4" aria-hidden="true" /> Preview the live work
              </div>
              <p className="text-slate-300 text-sm">See the current Cattleman’s Dining site while its custom domain finishes rolling out.</p>
            </div>
            <a
              href="https://cattleman-dining-green.base44.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-orange-500/40 bg-orange-500/10 px-5 py-3 font-semibold text-orange-200 hover:bg-orange-500/20"
            >
              <UtensilsCrossed className="w-4 h-4" aria-hidden="true" /> View Preview Site ↗
            </a>
          </div>

          <div className="bg-amber-500/10 border border-amber-400/30 rounded-xl p-6 my-10">
            <div className="flex items-center gap-2 text-amber-300 font-semibold mb-2">
              <Clock3 className="w-5 h-5" aria-hidden="true" /> Documenting work honestly
            </div>
            <p className="text-slate-300 leading-relaxed">
              This case study documents over a year of active relationship and delivered website/roadmap work. NTA does not claim unmeasured dining revenue increases or guaranteed search rankings here — the goal is steady, real progress that fits how a local restaurant actually runs.
            </p>
          </div>

          <div className="mt-12 bg-gradient-to-r from-orange-900/30 to-slate-900 border border-orange-500/30 rounded-2xl p-8 text-center">
            <MessageSquareText className="w-8 h-8 text-orange-400 mx-auto mb-3" aria-hidden="true" />
            <h2 className="text-2xl font-bold text-white mb-3">Run a restaurant in North Iowa or Southern Minnesota?</h2>
            <p className="text-slate-400 mb-6 max-w-xl mx-auto">Explore how NTA’s Restaurant Growth Roadmap helps connect your menu, local visibility, events, and team.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/restaurants" className="inline-flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-500 text-white font-semibold px-6 py-3 rounded-xl">
                Explore Restaurant Solutions <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </Link>
              <Link to="/free-audit" className="inline-flex items-center justify-center gap-2 border border-slate-600 hover:border-slate-400 text-white font-semibold px-6 py-3 rounded-xl">
                Get my free Business Gap Audit
              </Link>
            </div>
          </div>

          <div className="mt-16 pt-8 border-t border-slate-800 flex flex-col sm:flex-row justify-between gap-4">
            <Link to="/case-studies/club-fitness" className="text-slate-400 hover:text-white font-medium flex items-center gap-1">
              <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Previous: Club Fitness, Fort Dodge
            </Link>
            <Link to="/case-studies/how-nta-became-a-digital-growth-office" className="text-orange-400 hover:text-orange-300 font-medium flex items-center gap-1">
              Next: How NTA Became a Digital Growth Office <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </main>
      </div>

      <PageQuestionLinks pagePath="/case-studies/cattlemans-dining" />
      <SiteFooter />
    </div>
  );
}
