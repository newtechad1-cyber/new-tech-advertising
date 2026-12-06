import { Link } from 'react-router-dom';
import { ArrowRight, Calendar } from 'lucide-react';
import { BOOKING_EXTERNAL_URL } from '@/components/config/bookingConfig';

export default function FirstConversation({ showContactLink = true }) {
  return (
    <section aria-labelledby="first-conversation-heading" className="border-y border-slate-800 bg-slate-950 px-6 py-12 text-white">
      <div className="mx-auto max-w-5xl">
        <p className="text-sm font-bold uppercase tracking-widest text-blue-300">Start with one business problem</p>
        <h2 id="first-conversation-heading" className="mt-3 text-3xl font-bold">A free, 30-minute conversation with Rick.</h2>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-300">Tell me what is happening: customers cannot find you, inquiries need better follow-up, or too much work depends on you. We will focus on what deserves attention first and a useful next step.</p>
        <p className="mt-4 max-w-3xl leading-7 text-slate-300">If paid work would help, we agree on the scope, responsibilities and price before it begins. You can start with one improvement and build from there.</p>
        <h3 className="mt-6 font-bold">A first project might help you:</h3>
        <ul className="mt-3 grid gap-3 text-slate-300 md:grid-cols-3">
          {['Make one website inquiry path easier to use.', 'Turn a recurring customer question into a clear answer.', 'Try AI on one task your team already does.'].map(example => (
            <li key={example} className="rounded-xl border border-slate-700 bg-slate-900 p-4 leading-7">{example}</li>
          ))}
        </ul>
        <p className="mt-3 text-sm leading-6 text-slate-400">These are examples. We choose the work around your business, available time and budget.</p>
        <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
          <a href={BOOKING_EXTERNAL_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-bold text-white hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300"><Calendar className="h-5 w-5" aria-hidden="true" /> Choose a time with Rick</a>
          {showContactLink && <Link to="/contact" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-600 px-6 py-3 font-semibold text-white hover:border-slate-300">Call, text, or send a question <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>}
        </div>
        <p className="mt-3 text-sm text-slate-400">Booking opens Google Calendar. The first conversation is free.</p>
      </div>
    </section>
  );
}
