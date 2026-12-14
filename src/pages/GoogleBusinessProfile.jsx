import { Link } from 'react-router-dom';
import { AlertCircle, ArrowRight, CheckCircle2, MapPin } from 'lucide-react';
import MarketingNav from '@/components/nav/MarketingNav';
import SiteFooter from '@/components/marketing/SiteFooter';
import SEOHead from '@/components/shared/SEOHead';
import GetFoundOffer from '@/components/shared/GetFoundOffer';
import { GBP_PAGE as page } from '@/data/googleBusinessProfilePage';

const GBP_SERVICE = {
  name: 'Google Business Profile Setup and Cleanup',
  serviceType: 'Google Business Profile setup, verification help, cleanup, and local listing consistency for small business',
  description: 'NTA helps local businesses set up, correct, and maintain their Google Business Profile so nearby customers can find accurate information on Google Search and Maps.',
  areaServed: 'North Iowa and Southern Minnesota',
  audience: 'Small-business owners and local service businesses',
};

export default function GoogleBusinessProfile() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      <SEOHead
        title="Google Business Profile Setup in North Iowa | NTA"
        description="Get your Google Business Profile claimed, corrected and complete so nearby customers find the right hours, phone, service area and reviews on Google and Maps."
        faqs={page.faqs}
        serviceData={GBP_SERVICE}
      />
      <MarketingNav />
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <section className="border-b border-slate-800 px-6 py-20 md:py-28">
          <div className="mx-auto max-w-4xl">
            <p className="mb-4 inline-flex items-center gap-2 font-semibold text-emerald-300"><MapPin className="h-4 w-4" aria-hidden="true" /> {page.kicker}</p>
            <h1 className="mb-6 text-4xl font-black leading-tight text-white sm:text-5xl">{page.heading}</h1>
            <h2 className="text-2xl font-bold text-white">{page.question}</h2>
            <p className="speakable mt-3 max-w-3xl text-lg leading-relaxed text-slate-300 md:text-xl">{page.answer}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#get-found-setup" className="rounded-lg bg-emerald-600 px-6 py-3 font-bold text-white hover:bg-emerald-500">See the setup and price</a>
              <Link to="/contact" className="rounded-lg border border-slate-500 px-6 py-3 font-semibold text-white hover:bg-slate-800">Ask Rick a question</Link>
            </div>
          </div>
        </section>

        <section className="px-6 py-20">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold text-white">{page.setupHeading}</h2>
              <ul className="mt-8 space-y-4">
                {page.setup.map((item) => (
                  <li key={item} className="flex gap-3 leading-relaxed text-slate-300">
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-white">{page.problemsHeading}</h2>
              <ul className="mt-8 space-y-4">
                {page.problems.map((item) => (
                  <li key={item} className="flex gap-3 leading-relaxed text-slate-300">
                    <AlertCircle className="mt-1 h-5 w-5 shrink-0 text-amber-300" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <GetFoundOffer />

        <section className="px-6 py-20">
          <div className="mx-auto max-w-4xl rounded-xl border border-slate-700 bg-slate-900 p-8">
            <h2 className="text-2xl font-bold text-white">{page.expectHeading}</h2>
            {page.expect.map((paragraph) => (
              <p key={paragraph} className="mt-4 leading-relaxed text-slate-300">{paragraph}</p>
            ))}
          </div>
        </section>

        <section className="border-t border-slate-800 px-6 py-20">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-white">{page.faqHeading}</h2>
            <div className="mt-8 space-y-6">
              {page.faqs.map(({ question, answer }) => (
                <div key={question} className="rounded-xl border border-slate-800 bg-slate-900 p-6">
                  <h3 className="text-lg font-semibold text-white">{question}</h3>
                  <p className="mt-2 leading-relaxed text-slate-300">{answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-slate-800 px-6 py-16">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-2xl font-bold text-white">{page.relatedHeading}</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {page.related.map(({ label, href }) => (
                <li key={href}>
                  <Link to={href} className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900 p-4 font-semibold text-emerald-300 hover:border-slate-600 hover:text-white">
                    {label} <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
