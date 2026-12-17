import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarDays, CheckCircle2, Clock, Loader2, MapPin, Video } from 'lucide-react';
import MarketingNav from '@/components/nav/MarketingNav';
import SiteFooter from '@/components/marketing/SiteFooter';
import SEOHead from '@/components/shared/SEOHead';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { invokeVerifiedPublicFunction } from '@/lib/publicVerification';
import { WORKSHOP as w } from '@/data/getFoundWorkshop';

function createIntakeRequestId() {
  const secureCrypto = globalThis.crypto;
  if (typeof secureCrypto?.randomUUID === 'function') return secureCrypto.randomUUID();
  if (typeof secureCrypto?.getRandomValues !== 'function') throw new Error('Secure request identity is unavailable.');
  const bytes = secureCrypto.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

const calendarLink = () => {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${w.title} (free NTA workshop)`,
    dates: w.calendarUtc,
    details: `Join with Google Meet: ${w.meetUrl}\nHosted by ${w.host}.`,
    location: w.meetUrl,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
};

const INVITE_VIDEO = {
  src: 'https://media.base44.com/videos/public/691f41a18de4a7f498c8f884/7f336f29a50256f86a9e77e00f26c054_get-found-workshop-invite.mp4',
  poster: 'https://media.base44.com/images/public/691f41a18de4a7f498c8f884/636c7ed0701f746b999badd7626e4fba_get-found-workshop-thumbnail.png',
  captions: '/captions/get-found-workshop.vtt',
};

const EMPTY = { name: '', business_name: '', email: '', city: '', question: '', company_fax: '' };

export default function GetFoundWorkshop() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const startedAt = useRef(Date.now());
  const requestId = useRef('');
  const lock = useRef(false);

  const update = (field) => (event) => setForm({ ...form, [field]: event.target.value });

  const submit = async (event) => {
    event.preventDefault();
    if (lock.current) return;
    lock.current = true;
    setStatus('saving');
    setError('');
    try {
      if (!requestId.current) requestId.current = createIntakeRequestId();
      const params = new URLSearchParams(window.location.search);
      const response = await invokeVerifiedPublicFunction('ntaUnifiedIntake', {
        intake_request_id: requestId.current,
        submission_type: 'webinar_registration',
        offer_type: 'webinar_registration',
        mapping_confidence: 'hardcoded',
        mapping_notes: 'GetFoundWorkshop.jsx /get-found-workshop — Jan 14, 2027 webinar registration',
        detected_route: window.location.pathname,
        detected_component: 'GetFoundWorkshop',
        source_system: 'website',
        source_page: window.location.pathname,
        source_url: window.location.href,
        source_campaign: params.get('utm_campaign') || 'get_found_workshop_2027_01',
        name: form.name,
        business_name: form.business_name,
        email: form.email,
        city: form.city,
        notes: `Registered for the free "${w.title}" workshop on ${w.dateLabel}, ${w.timeLabel}.${form.question.trim() ? `\nQuestion for Q&A: ${form.question.trim()}` : ''}`,
        anti_spam: { honeypot: form.company_fax, form_started_at: startedAt.current },
        raw_payload: {
          event: 'get_found_workshop_2027_01_14',
          qa_question: form.question.trim(),
          referrer: document.referrer || '',
          utm_source: params.get('utm_source') || '',
          utm_medium: params.get('utm_medium') || '',
          utm_campaign: params.get('utm_campaign') || '',
          utm_content: params.get('utm_content') || '',
        },
      });
      const result = response?.data ?? response;
      if (result?.success !== true || result?.accepted === false || !result?.submission_id) {
        throw new Error('unconfirmed');
      }
      setStatus('done');
    } catch {
      setStatus('idle');
      setError('We could not confirm your registration. Your details are still here. Please call or text Rick at 641-420-8816 before trying again.');
    } finally {
      lock.current = false;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      <SEOHead
        title="Free Workshop: Get Found on Google, Maps & AI | NTA"
        description="Free one-hour online workshop for North Iowa small businesses, Thursday, January 14, 2027 at noon Central: the Google Business Profile checklist plus 30 minutes of Q&A."
        faqs={w.faqs}
        videoData={{
          name: 'Free Workshop: Get Found on Google, Maps & AI',
          description: 'Rick Hesse invites North Iowa and Southern Minnesota business owners to a free one-hour online workshop on Thursday, January 14, 2027 at noon Central.',
          thumbnailUrl: INVITE_VIDEO.poster,
          contentUrl: INVITE_VIDEO.src,
          uploadDate: '2026-12-17T08:10:00-06:00',
          duration: 'PT57S',
        }}
      />
      <MarketingNav />
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <section className="border-b border-slate-800 px-6 py-20 md:py-24">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <p className="mb-4 font-semibold text-emerald-300">{w.kicker}</p>
              <h1 className="text-4xl font-black leading-tight text-white sm:text-5xl">{w.title}</h1>
              <p className="mt-3 text-xl text-slate-300">{w.subtitle}</p>
              <ul className="mt-8 space-y-3 text-lg text-slate-200">
                <li className="flex items-center gap-3"><CalendarDays className="h-5 w-5 text-emerald-400" aria-hidden="true" /> {w.dateLabel}</li>
                <li className="flex items-center gap-3"><Clock className="h-5 w-5 text-emerald-400" aria-hidden="true" /> {w.timeLabel}</li>
                <li className="flex items-center gap-3"><Video className="h-5 w-5 text-emerald-400" aria-hidden="true" /> {w.place}</li>
                <li className="flex items-center gap-3"><MapPin className="h-5 w-5 text-emerald-400" aria-hidden="true" /> For North Iowa and Southern Minnesota businesses</li>
              </ul>
              <figure className="mt-8">
                <video
                  controls
                  playsInline
                  preload="none"
                  poster={INVITE_VIDEO.poster}
                  className="aspect-video w-full rounded-2xl border border-slate-800 bg-black"
                  aria-label="One-minute invitation from Rick Hesse to the free Get Found workshop"
                >
                  <source src={INVITE_VIDEO.src} type="video/mp4" />
                  <track kind="captions" src={INVITE_VIDEO.captions} srcLang="en" label="English" default />
                  Your browser cannot play this video. The workshop is {w.dateLabel}, {w.timeLabel}.
                </video>
                <figcaption className="mt-2 text-sm text-slate-400">A one-minute invitation from Rick. Captions are on; turn on sound to hear it.</figcaption>
              </figure>
              <h2 className="mt-10 text-2xl font-bold text-white">{w.question}</h2>
              <p className="speakable mt-3 text-lg leading-relaxed text-slate-300">{w.answer}</p>
            </div>

            <div className="rounded-2xl border border-emerald-500/30 bg-slate-900 p-6 md:p-8" id="register">
              {status === 'done' ? (
                <div role="status" aria-live="polite">
                  <CheckCircle2 className="h-10 w-10 text-emerald-400" aria-hidden="true" />
                  <h2 className="mt-4 text-2xl font-bold text-white">{w.thanksHeading}</h2>
                  <p className="mt-3 leading-relaxed text-slate-300">See you on {w.dateLabel}, {w.timeLabel}. Save this link to join:</p>
                  <p className="mt-3 break-all"><a href={w.meetUrl} className="font-semibold text-emerald-300 underline hover:text-white">{w.meetUrl}</a></p>
                  <a href={calendarLink()} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-3 font-bold text-white hover:bg-emerald-500">
                    <CalendarDays className="h-5 w-5" aria-hidden="true" /> Add to Google Calendar
                  </a>
                  <p className="mt-6 text-sm text-slate-400">Questions before then? Call or text Rick at <a href="tel:6414208816" className="underline">641-420-8816</a>.</p>
                </div>
              ) : (
                <form onSubmit={submit} noValidate={false}>
                  <h2 className="text-2xl font-bold text-white">{w.formHeading}</h2>
                  <div className="mt-6 space-y-4">
                    <div>
                      <label htmlFor="ws-name" className="mb-1 block text-sm font-semibold text-slate-200">Your name</label>
                      <Input id="ws-name" required autoComplete="name" value={form.name} onChange={update('name')} className="bg-white text-slate-900" />
                    </div>
                    <div>
                      <label htmlFor="ws-business" className="mb-1 block text-sm font-semibold text-slate-200">Business name</label>
                      <Input id="ws-business" autoComplete="organization" value={form.business_name} onChange={update('business_name')} className="bg-white text-slate-900" />
                    </div>
                    <div>
                      <label htmlFor="ws-email" className="mb-1 block text-sm font-semibold text-slate-200">Email</label>
                      <Input id="ws-email" type="email" required autoComplete="email" value={form.email} onChange={update('email')} className="bg-white text-slate-900" />
                    </div>
                    <div>
                      <label htmlFor="ws-city" className="mb-1 block text-sm font-semibold text-slate-200">Town</label>
                      <Input id="ws-city" autoComplete="address-level2" value={form.city} onChange={update('city')} className="bg-white text-slate-900" />
                    </div>
                    <div>
                      <label htmlFor="ws-question" className="mb-1 block text-sm font-semibold text-slate-200">A question you would like answered (optional)</label>
                      <Textarea id="ws-question" rows={3} maxLength={1000} value={form.question} onChange={update('question')} className="bg-white text-slate-900" />
                    </div>
                    <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
                      <label htmlFor="ws-company-fax">Company fax (leave blank)</label>
                      <input id="ws-company-fax" type="text" name="company_fax" tabIndex={-1} autoComplete="off" value={form.company_fax} onChange={update('company_fax')} />
                    </div>
                  </div>
                  {error && <p role="alert" className="mt-4 rounded-lg border border-amber-400/40 bg-amber-400/10 p-3 text-sm text-amber-100">{error}</p>}
                  <Button type="submit" disabled={status === 'saving'} className="mt-6 h-auto w-full bg-emerald-600 py-3 text-base font-bold text-white hover:bg-emerald-500">
                    {status === 'saving' ? <><Loader2 className="mr-2 h-5 w-5 animate-spin" aria-hidden="true" /> Saving your seat…</> : 'Register free'}
                  </Button>
                  <p className="mt-4 text-sm leading-relaxed text-slate-400">{w.formNote}</p>
                </form>
              )}
            </div>
          </div>
        </section>

        <section className="px-6 py-20">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold text-white">{w.learnHeading}</h2>
              <ul className="mt-8 space-y-4">
                {w.learn.map((item) => (
                  <li key={item} className="flex gap-3 leading-relaxed text-slate-300">
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" /><span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-10">
              <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/30 p-6">
                <h2 className="text-2xl font-bold text-white">{w.qaHeading}</h2>
                <p className="mt-3 leading-relaxed text-slate-300">{w.qaText}</p>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">{w.forHeading}</h2>
                <p className="mt-3 leading-relaxed text-slate-300">{w.forText}</p>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">{w.hostHeading}</h2>
                <p className="mt-3 leading-relaxed text-slate-300">{w.hostText}</p>
                <p className="mt-3"><Link to="/google-business-profile" className="font-semibold text-emerald-300 underline hover:text-white">Read about Google Business Profile setup</Link></p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-slate-800 px-6 py-20">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-white">{w.faqHeading}</h2>
            <div className="mt-8 space-y-6">
              {w.faqs.map(({ question, answer }) => (
                <div key={question} className="rounded-xl border border-slate-800 bg-slate-900 p-6">
                  <h3 className="text-lg font-semibold text-white">{question}</h3>
                  <p className="mt-2 leading-relaxed text-slate-300">{answer}</p>
                </div>
              ))}
            </div>
            <p className="mt-10 text-center"><a href="#register" className="inline-flex rounded-lg bg-emerald-600 px-6 py-3 font-bold text-white hover:bg-emerald-500">Save your free seat</a></p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
