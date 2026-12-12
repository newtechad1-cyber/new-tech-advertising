import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, MessageSquareText, Phone, Users, Wrench } from 'lucide-react';
import MarketingNav from '@/components/nav/MarketingNav';
import SiteFooter from '@/components/marketing/SiteFooter';
import SEOHead from '@/components/shared/SEOHead';
import { CONTRACTOR_MARKETING_PAGE as page } from '@/data/contractorMarketingPage';
import PageQuestionLinks from '@/components/shared/PageQuestionLinks';

const TEACH_ICONS = [Users, MessageSquareText, CalendarDays];

export default function HVACMarketingNorthIowa() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      <SEOHead title={page.title} description={page.description} />
      <MarketingNav />
      <main>
        <section className="relative overflow-hidden border-b border-slate-800">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(14,165,233,0.18),_transparent_42%)]" />
          <div className="relative mx-auto max-w-6xl px-6 py-20 md:py-28">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-4 py-1.5 text-sm font-semibold text-sky-300">
              <Wrench className="h-4 w-4" aria-hidden="true" /> {page.kicker}
            </div>
            <h1 className="max-w-4xl text-4xl font-black leading-tight text-white sm:text-5xl md:text-6xl">{page.heading}</h1>
            <p className="mt-6 max-w-3xl text-xl font-semibold text-sky-300">“{page.question}”</p>
            {page.intro.map((paragraph) => (
              <p key={paragraph} className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-300">{paragraph}</p>
            ))}
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link to="/free-audit" className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-600 px-7 py-4 font-bold text-white hover:bg-sky-500">
                Get my free Business Gap Audit <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
              <a href="tel:6414208816" className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-600 bg-slate-900/60 px-7 py-4 font-bold text-white hover:border-slate-400">
                <Phone className="h-5 w-5" aria-hidden="true" /> Call or text 641-420-8816
              </a>
            </div>
          </div>
        </section>

        <section className="bg-white py-20 text-slate-900">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="text-3xl font-black md:text-4xl">{page.proofHeading}</h2>
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {page.proof.map((item) => (
                <Link key={item.href} to={item.href} className="rounded-2xl border border-slate-200 bg-slate-50 p-6 transition-colors hover:border-sky-400">
                  <h3 className="text-xl font-bold">{item.name}</h3>
                  <p className="mt-2 leading-relaxed text-slate-600">{item.text}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-sky-700">Read the case study <ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-slate-800 bg-slate-900 py-20">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="text-3xl font-black text-white md:text-4xl">{page.checksHeading}</h2>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {page.checks.map((check) => (
                <div key={check} className="rounded-2xl border border-slate-800 bg-slate-950 p-5 font-semibold text-slate-200">{check}</div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-20 text-slate-900">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="text-3xl font-black md:text-4xl">{page.servicesHeading}</h2>
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {page.services.map((service) => (
                <Link key={service.href} to={service.href} className="rounded-2xl border border-slate-200 bg-slate-50 p-6 transition-colors hover:border-sky-400">
                  <h3 className="text-xl font-bold">{service.name}</h3>
                  <p className="mt-2 text-slate-600">{service.text}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-slate-800 bg-slate-900 py-20">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="text-3xl font-black text-white md:text-4xl">{page.teachHeading}</h2>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {page.teach.map((item, index) => {
                const Icon = TEACH_ICONS[index];
                return (
                  <div key={item.title} className="rounded-2xl border border-slate-800 bg-slate-950 p-6">
                    <Icon className="h-7 w-7 text-sky-400" aria-hidden="true" />
                    <h3 className="mt-4 text-xl font-bold text-white">{item.title}</h3>
                    <p className="mt-2 text-slate-400">{item.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-slate-950 py-20">
          <div className="mx-auto max-w-4xl px-6">
            <h2 className="text-3xl font-black text-white">Common questions</h2>
            <div className="mt-8 space-y-6">
              {page.faqs.map((faq) => (
                <div key={faq.question}>
                  <h3 className="text-lg font-bold text-white">{faq.question}</h3>
                  <p className="mt-2 text-slate-300">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-sky-950/30 py-20 text-center">
          <div className="mx-auto max-w-4xl px-6">
            <h2 className="text-3xl font-black text-white md:text-4xl">Bring us the contracting business you have now.</h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-300">Start with a free written Business Gap Audit: what’s working, what is getting lost, and quick wins you can act on yourself. No call required. Or talk with Rick about what homeowners are telling you, and set the next practical step together.</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link to="/free-audit" className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-8 py-4 font-bold text-white hover:bg-sky-500">
                Get my free Business Gap Audit <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-xl border border-slate-600 px-8 py-4 font-bold text-white hover:border-slate-400">Talk with Rick</Link>
            </div>
          </div>
        </section>
      </main>
      <PageQuestionLinks pagePath="/hvac-marketing-north-iowa" />
      <SiteFooter />
    </div>
  );
}
