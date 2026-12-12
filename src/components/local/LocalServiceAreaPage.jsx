import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, MessageSquareText, Phone } from 'lucide-react';
import MarketingNav from '@/components/nav/MarketingNav';
import SiteFooter from '@/components/marketing/SiteFooter';
import SEOHead from '@/components/shared/SEOHead';
import { getLocalServicePage } from '@/data/localServicePages';
import { serviceAreaSchema } from '@/config/serviceArea';
import PageQuestionLinks from '@/components/shared/PageQuestionLinks';

export default function LocalServiceAreaPage({ path }) {
  const page = getLocalServicePage(path);
  if (!page) return null;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      <SEOHead
        title={page.title}
        description={page.description}
        faqs={page.faqs}
        serviceData={{
          name: page.heading,
          description: page.description,
          serviceType: 'Small-business websites, local marketing and practical AI',
          areaServed: serviceAreaSchema(),
          audience: 'Small-business owners',
        }}
      />
      <MarketingNav />
      <main>
        <section className="relative overflow-hidden border-b border-slate-800">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(14,165,233,0.18),_transparent_42%)]" />
          <div className="relative mx-auto max-w-6xl px-6 py-20 md:py-28">
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-4 py-1.5 text-sm font-semibold text-sky-300">
              <MapPin className="h-4 w-4" aria-hidden="true" /> {page.kicker}
            </p>
            <h1 className="max-w-4xl text-4xl font-black leading-tight text-white sm:text-5xl md:text-6xl">{page.heading}</h1>
            <div className="mt-7 max-w-3xl space-y-4 text-lg leading-relaxed text-slate-300 md:text-xl">
              {page.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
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
            <h2 className="text-3xl font-black md:text-4xl">{page.servicesHeading}</h2>
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {page.services.map((service) => (
                <Link key={service.href} to={service.href} className="rounded-2xl border border-slate-200 bg-slate-50 p-6 transition-colors hover:border-sky-400">
                  <h3 className="text-xl font-bold text-slate-900">{service.name}</h3>
                  <p className="mt-2 text-slate-600">{service.text}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-slate-800 bg-slate-900 py-20">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="text-3xl font-black text-white md:text-4xl">{page.workHeading}</h2>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {page.work.map((item) => {
                const body = (
                  <>
                    <h3 className="text-xl font-bold text-white">{item.name}</h3>
                    <p className="mt-2 text-slate-400">{item.text}</p>
                  </>
                );
                return item.href ? (
                  <Link key={item.name} to={item.href} className="rounded-2xl border border-slate-800 bg-slate-950 p-6 transition-colors hover:border-sky-500">
                    {body}
                  </Link>
                ) : (
                  <div key={item.name} className="rounded-2xl border border-slate-800 bg-slate-950 p-6">
                    {body}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-white py-20 text-slate-900">
          <div className="mx-auto max-w-5xl px-6">
            <h2 className="text-3xl font-black">{page.areaHeading}</h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">{page.areaText}</p>
            <Link to={page.areaLink.href} className="mt-5 inline-flex items-center gap-2 font-bold text-sky-700 hover:text-sky-600">
              {page.areaLink.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            {page.townLinks?.length ? (
              <ul className="mt-6 flex flex-wrap gap-3">
                {page.townLinks.map((town) => (
                  <li key={town.href}>
                    <Link to={town.href} className="inline-block rounded-full border border-slate-300 px-4 py-2 font-semibold text-slate-700 hover:border-sky-500 hover:text-sky-700">
                      {town.label}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </section>

        <section className="bg-slate-950 py-20">
          <div className="mx-auto max-w-4xl px-6">
            <h2 className="text-3xl font-black text-white">Common questions</h2>
            <div className="mt-8 space-y-6">
              {page.faqs.map((faq) => (
                <div key={faq.question} className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
                  <h3 className="text-lg font-bold text-white">{faq.question}</h3>
                  <p className="mt-2 leading-relaxed text-slate-300">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <PageQuestionLinks pagePath={path} />
        <section className="bg-sky-950/30 py-20 text-center">
          <div className="mx-auto max-w-4xl px-6">
            <MessageSquareText className="mx-auto h-8 w-8 text-sky-400" aria-hidden="true" />
            <h2 className="mt-4 text-3xl font-black text-white md:text-4xl">Start with a free written audit.</h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-300">Share your website and email. You’ll get a short written Business Gap Audit: what’s working, three practical opportunities, and quick wins you can act on yourself. No call required. If paid work would help later, the scope and price are agreed before it begins.</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link to="/free-audit" className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-8 py-4 font-bold text-white hover:bg-sky-500">Get my free Business Gap Audit <ArrowRight className="h-5 w-5" aria-hidden="true" /></Link>
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-xl border border-slate-600 px-8 py-4 font-bold text-white hover:border-slate-400">Talk with Rick</Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
