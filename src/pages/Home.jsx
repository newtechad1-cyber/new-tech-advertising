import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import MarketingNav from '../components/nav/MarketingNav';
import SiteFooter from '../components/marketing/SiteFooter';
import SEOHead from '@/components/shared/SEOHead';
import QuestionDiscovery from '@/components/knowledge/QuestionDiscovery';
import FirstConversation from '@/components/marketing/FirstConversation';
import WorkshopBanner from '@/components/marketing/WorkshopBanner';
import HeroSection from '../components/home-conversion/HeroSection';
import RickMissionStatement from '../components/home-conversion/RickMissionStatement';
import FAQSection, { HOMEPAGE_FAQS } from '../components/home-conversion/FAQSection';
import { trackJourneyEvent } from '@/lib/journeyAnalytics';
import { APPLIANCE_OUTLET_CASE } from '@/data/applianceOutletCase';
import { BOOKING_EXTERNAL_URL } from '@/components/config/bookingConfig';

export default function Home() {
  useEffect(() => {
    trackJourneyEvent('page_view', { route: '/', step: 'homepage' });
  }, []);

  return (
    <div className="bg-slate-950 min-h-screen">
      <SEOHead
        title="Practical AI, Websites & Marketing in Mason City, IA | NTA"
        description="New Tech Advertising helps small businesses in Mason City, North Iowa and Southern Minnesota with websites, local search, social media, video and practical AI."
        faqs={HOMEPAGE_FAQS}
        learningData={{
          name: 'Practical AI and Digital Growth for Small Business',
          description: 'A public starting point for small-business owners who want to understand AI, identify what their business needs, and connect useful digital growth work without unnecessary complexity.',
          educationalLevel: 'Beginner',
          learningResourceType: 'Business education hub'
        }}
      />
      <MarketingNav />

      <main>
        <WorkshopBanner />
        <HeroSection />
        <FirstConversation />

        <section className="border-y border-slate-800 bg-slate-900/45 px-6 py-16">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-400">Why NTA works this way</p>
              <h2 className="mt-3 text-3xl font-black text-white md:text-4xl">Start with the business. Teach before selling. Keep people in control.</h2>
              <p className="mt-5 text-lg leading-8 text-slate-300">AI, websites, search, content, automation, and marketing are useful only when they help solve the right problem. NTA starts by understanding what is happening, then connects the right knowledge and tools in the order the business actually needs them.</p>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-6"><h3 className="text-xl font-bold text-white">Understand first</h3><p className="mt-3 leading-7 text-slate-400">Begin with the question, the people involved, and the result the business needs.</p></div>
              <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-6"><h3 className="text-xl font-bold text-white">Connect what matters</h3><p className="mt-3 leading-7 text-slate-400">Use the Knowledge Library, AI Search Visibility, and the Digital Growth Office as connected parts of one system.</p></div>
              <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-6"><h3 className="text-xl font-bold text-white">Keep judgment human</h3><p className="mt-3 leading-7 text-slate-400">AI can prepare, organize, and assist. Owners and responsible people still approve important decisions and promises.</p></div>
            </div>
          </div>
        </section>

        <section className="px-6 py-16" aria-labelledby="client-work-heading">
          <div className="mx-auto max-w-6xl rounded-3xl border border-slate-800 bg-slate-900/60 p-6 sm:p-8 md:p-10">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-300">See the work, not just the claims</p>
            <h2 id="client-work-heading" className="mt-3 text-3xl font-black text-white">Real businesses. Real questions. Work you can examine.</h2>
            <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-300">These examples show what is finished, what is still being built, and what has actually been learned.</p>
            <article className="mt-7 rounded-2xl border border-cyan-500/30 bg-slate-950/70 p-6 sm:p-8" aria-labelledby="appliance-work-heading">
              <p className="text-sm font-semibold text-cyan-300">{APPLIANCE_OUTLET_CASE.clientName} · {APPLIANCE_OUTLET_CASE.location}</p>
              <h3 id="appliance-work-heading" className="mt-3 text-2xl font-bold text-white">Keep the website in step with the campaign.</h3>
              <dl className="mt-6 grid gap-5 md:grid-cols-3">
                <div><dt className="font-bold text-white">The need</dt><dd className="mt-2 leading-7 text-slate-300">{APPLIANCE_OUTLET_CASE.need}</dd></div>
                <div><dt className="font-bold text-white">The work</dt><dd className="mt-2 leading-7 text-slate-300">{APPLIANCE_OUTLET_CASE.work}</dd></div>
                <div><dt className="font-bold text-white">What you can see</dt><dd className="mt-2 leading-7 text-slate-300">{APPLIANCE_OUTLET_CASE.observed}</dd></div>
              </dl>
              <p className="mt-5 text-sm leading-6 text-slate-400">Website update published {APPLIANCE_OUTLET_CASE.workDateLabel}. {APPLIANCE_OUTLET_CASE.resultLimit}</p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link to={APPLIANCE_OUTLET_CASE.path} className="inline-flex min-h-11 items-center justify-center rounded-xl bg-blue-600 px-6 py-3 font-bold text-white hover:bg-blue-500">See the client example</Link>
                <a href={APPLIANCE_OUTLET_CASE.videoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-600 px-6 py-3 text-center font-bold text-white hover:border-slate-400">{APPLIANCE_OUTLET_CASE.videoLabel} ↗</a>
              </div>
              <p className="mt-3 text-xs leading-5 text-slate-400">{APPLIANCE_OUTLET_CASE.videoContext}</p>
            </article>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link to="/case-studies" className="inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-600 px-6 py-3 font-bold text-white hover:border-slate-400">Explore case studies</Link>
              <Link to="/work-with-nta" className="inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-600 px-6 py-3 font-bold text-white hover:border-slate-400">See how NTA works</Link>
            </div>
          </div>
        </section>

        <section className="border-y border-slate-800 bg-slate-900/30 px-6 py-14">
          <div className="mx-auto max-w-5xl">
            <RickMissionStatement />
          </div>
        </section>

        <section className="px-6 py-16 text-center">
          <div className="mx-auto max-w-4xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-400">A simple place to begin</p>
            <h2 className="mt-3 text-3xl font-black text-white md:text-4xl">Find out what to fix first, with a free written audit.</h2>
            <p className="mx-auto mt-4 max-w-3xl text-lg leading-8 text-slate-300">Free AI education from a fellow small-business owner — I&apos;ve been working with software since 1980 and running businesses for over 45 years. Share your website and email for a short written Business Gap Audit: what&apos;s working, three practical opportunities, and quick wins you can act on yourself. No call required, and no obligation.</p>
            <div className="mx-auto mt-7 grid max-w-3xl gap-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-6 text-left text-sm sm:grid-cols-2">
              <div>
                <p className="font-bold text-white">My part (Rick / NTA)</p>
                <p className="mt-1 leading-6 text-slate-300">Keep every ask plain-English and easy (call, text, or voice note). Show you a working draft early, and agree on scope and price before any paid work starts.</p>
              </div>
              <div>
                <p className="font-bold text-white">Your part</p>
                <p className="mt-1 leading-6 text-slate-300">Quick replies when I ask a simple question, real facts and photos from your business, and honest feedback on what looks right or wrong.</p>
              </div>
            </div>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Link to="/free-audit" onClick={() => trackJourneyEvent('free_audit_opened', { route: '/', step: 'free_audit', source: 'homepage_closing' })} className="rounded-xl bg-blue-600 px-6 py-3.5 font-bold text-white hover:bg-blue-500">Get my free Business Gap Audit</Link>
              <a href="tel:+16414208816" className="rounded-xl border border-slate-600 px-6 py-3.5 font-bold text-white hover:border-slate-400">Call or text Rick: 641-420-8816</a>
            </div>
            <p className="mt-4 text-sm text-slate-400"><a href={BOOKING_EXTERNAL_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-cyan-300 hover:text-white">Book a free 30-minute conversation with Rick</a> · <Link to="/growth-guide" className="font-semibold text-cyan-300 hover:text-white">Ask Your Digital Growth Guide™</Link></p>
          </div>
        </section>

        <FAQSection />
        <QuestionDiscovery page="/" />
      </main>

      <SiteFooter />
    </div>
  );
}