import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, LayoutTemplate, Search, ShieldCheck } from 'lucide-react';
import MarketingNav from '@/components/nav/MarketingNav';
import SiteFooter from '@/components/marketing/SiteFooter';
import SEOHead from '@/components/shared/SEOHead';
import { ADA_PAGE as page } from '@/data/adaPageContent';

const BENEFIT_ICONS = [ShieldCheck, Search, LayoutTemplate];

const ADA_SERVICE = {
  name: 'Website Accessibility Review and Improvements',
  serviceType: 'Website accessibility (ADA / WCAG) review, repair, and retesting for small business',
  description: 'NTA helps small businesses find and fix website accessibility barriers through hands-on testing, repairs, and retesting, using WCAG 2.2 AA as a practical benchmark.',
  areaServed: 'United States',
  audience: 'Small-business owners and organizations with public websites',
};

export default function AdaWebsiteCompliance() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      <SEOHead
        title="Website Accessibility (ADA) Reviews for Small Business | NTA"
        description="Find and fix website accessibility barriers with hands-on testing, repairs, and retesting. WCAG 2.2 AA as a practical benchmark, no overlays."
        faqs={page.faqs}
        serviceData={ADA_SERVICE}
      />
      <MarketingNav />
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <section className="border-b border-slate-800 px-6 py-20">
          <div className="mx-auto max-w-4xl">
            <p className="mb-4 font-semibold text-amber-300">{page.kicker}</p>
            <h1 className="mb-6 text-4xl font-bold text-white sm:text-5xl">{page.heading}</h1>
            <h2 className="text-2xl font-bold text-white">{page.question}</h2>
            <p className="speakable mt-3 max-w-3xl text-xl leading-relaxed text-slate-300">{page.answer}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/contact" className="rounded-lg bg-blue-600 px-6 py-3 font-bold text-white hover:bg-blue-500">Discuss an accessibility review</Link>
              <Link to="/web-accessibility-trust" className="rounded-lg border border-slate-500 px-6 py-3 font-semibold text-white hover:bg-slate-800">Why accessibility builds trust</Link>
            </div>
          </div>
        </section>

        <section className="border-b border-slate-800 bg-slate-900 px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <h2 className="mb-10 text-center text-3xl font-bold text-white">{page.benefitsHeading}</h2>
            <div className="grid gap-8 md:grid-cols-3">
              {page.benefits.map(({ title, body }, index) => {
                const Icon = BENEFIT_ICONS[index] || ShieldCheck;
                return (
                  <div key={title} className="rounded-2xl border border-slate-800 bg-slate-950 p-8">
                    <Icon className="mb-6 h-10 w-10 text-blue-400" aria-hidden="true" />
                    <h3 className="mb-3 text-xl font-bold text-white">{title}</h3>
                    <p className="leading-relaxed text-slate-400">{body}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="px-6 py-20">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-white">{page.stepsHeading}</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {page.steps.map(({ title, body }, index) => (
                <div key={title} className="rounded-xl border border-slate-700 bg-slate-900 p-6">
                  <p className="mb-3 font-bold text-amber-300">Step {index + 1}</p>
                  <h3 className="mb-3 text-xl font-semibold text-white">{title}</h3>
                  <p className="leading-relaxed text-slate-300">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 pb-20">
          <div className="mx-auto max-w-5xl">
            <h2 className="mb-10 text-3xl font-bold text-white">{page.checklistHeading}</h2>
            <ul className="grid gap-4 sm:grid-cols-2">
              {page.checklist.map((item) => (
                <li key={item} className="flex items-start gap-4 rounded-xl border border-slate-800 bg-slate-900 p-5">
                  <CheckCircle2 className="h-6 w-6 shrink-0 text-blue-400" aria-hidden="true" />
                  <span className="mt-0.5 font-medium text-slate-300">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="px-6 pb-20">
          <div className="mx-auto max-w-4xl rounded-xl border border-slate-700 bg-slate-900 p-8">
            <h2 className="text-2xl font-bold text-white">{page.legalHeading}</h2>
            {page.legal.map((paragraph) => (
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

        <section className="border-t border-slate-800 bg-gradient-to-br from-blue-900/40 to-slate-900 px-6 py-20">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-6 text-3xl font-black text-white md:text-4xl">{page.ctaHeading}</h2>
            <p className="mb-10 text-xl text-slate-300">{page.ctaBody}</p>
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-8 py-4 font-bold text-white hover:bg-blue-500">
              Contact NTA <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
            <p className="mt-10 text-sm leading-relaxed text-slate-400">
              {page.ownSiteNote} <Link to="/accessibility" className="font-semibold text-blue-300 underline hover:text-white">Accessibility at NTA</Link>
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
