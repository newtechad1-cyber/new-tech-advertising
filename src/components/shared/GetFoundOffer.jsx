import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MapPin, Phone } from 'lucide-react';
import { GET_FOUND_OFFER as offer } from '@/data/getFoundOffer';
import { FOUNDING_CLIENT_RATE as founding } from '@/data/foundingClientRate';

// The concrete first engagement for local search: scope, price and proof.
export default function GetFoundOffer() {
  return (
    <section id={offer.id} className="scroll-mt-24 border-b border-slate-800 bg-slate-900 py-20" aria-labelledby="get-found-heading">
      <div className="mx-auto max-w-5xl px-6">
        <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-400"><MapPin className="h-4 w-4" aria-hidden="true" /> {offer.kicker}</p>
        <h2 id="get-found-heading" className="text-3xl font-black text-white md:text-4xl">{offer.name}</h2>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-300">{offer.summary}</p>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h3 className="text-xl font-bold text-white">{offer.scopeHeading}</h3>
            <ul className="mt-5 space-y-4">
              {offer.scope.map((item) => (
                <li key={item} className="flex gap-3 leading-relaxed text-slate-300">
                  <CheckCircle2 className="mt-1 h-5 w-5 flex-shrink-0 text-emerald-400" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <h3 className="mt-10 text-xl font-bold text-white">{offer.afterHeading}</h3>
            <p className="mt-3 leading-relaxed text-slate-300">{offer.after}</p>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/30 p-6">
              <p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">Price</p>
              <p className="mt-2 text-3xl font-black text-white">{offer.price}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">{offer.priceNote}</p>
              <p className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-sm leading-relaxed text-emerald-100"><strong className="text-white">{founding.label}:</strong> {founding.text}</p>
              <div className="mt-6 flex flex-col gap-3">
                <Link to={offer.cta.href} className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 font-bold text-white hover:bg-emerald-500">{offer.cta.label} <ArrowRight className="h-5 w-5" aria-hidden="true" /></Link>
                <a href={offer.phone.href} className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-600 px-6 py-3 font-bold text-white hover:border-slate-400"><Phone className="h-5 w-5" aria-hidden="true" /> {offer.phone.label}</a>
              </div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6">
              <h3 className="text-lg font-bold text-white">{offer.proofHeading}</h3>
              {offer.proof.map((item) => <p key={item} className="mt-3 text-sm leading-relaxed text-slate-300">{item}</p>)}
              <div className="mt-4 flex flex-col gap-2 text-sm">
                <Link to={offer.proofLink.href} className="font-semibold text-emerald-400 hover:text-emerald-300">{offer.proofLink.label} →</Link>
                <Link to={offer.guideLink.href} className="font-semibold text-emerald-400 hover:text-emerald-300">{offer.guideLink.label} →</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
