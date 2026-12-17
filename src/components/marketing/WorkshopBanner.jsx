import { Link } from 'react-router-dom';
import { CalendarDays } from 'lucide-react';
import { WORKSHOP as w } from '@/data/getFoundWorkshop';

// Small home-page notice for the free January workshop. It hides itself
// once the workshop has ended, so it never needs to be removed by hand.
export default function WorkshopBanner() {
  if (Date.now() >= Date.parse(w.endIso)) return null;

  return (
    <aside aria-label="Free workshop" className="border-b border-emerald-500/30 bg-emerald-950/40 px-6 py-3">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-start gap-3 text-sm leading-snug text-slate-200 sm:items-center sm:text-base">
          <CalendarDays className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400 sm:mt-0" aria-hidden="true" />
          <span>
            <strong className="text-white">Free workshop: {w.title}.</strong>{' '}
            Thursday, January 14, noon Central, online. Half the hour is for your questions.
          </span>
        </p>
        <Link
          to={`/${w.slug}`}
          className="shrink-0 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-bold text-white hover:bg-emerald-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
        >
          Save a free seat
        </Link>
      </div>
    </aside>
  );
}
