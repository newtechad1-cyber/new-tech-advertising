import { useState, useEffect } from 'react';
import { invokeVerifiedPublicFunction } from '@/lib/publicVerification';
import { readBrowserStorage, writeBrowserStorage } from '@/lib/browserStorage';

// One Journal signup used in the site footer and at the end of every lesson,
// question and Journal page. It records Journal permission through
// publicationSignup (publication_tag 'nta-journal'), which syncs to Brevo.
export const JOURNAL_PROMISE = {
  heading: 'Get the NTA Journal every Tuesday',
  text: "One real lesson a week from Rick's own business and client work: what he tried, what happened, and what he would do next. Free, and written to teach, not to sell.",
};

function getFunctionError(error, fallback) {
  return error?.response?.data?.error || error?.data?.error || error?.message || fallback;
}

export default function JournalSignupForm({
  idPrefix = 'journal',
  source = 'website_newsletter_footer',
  consentContext = 'Subscribed to The NTA Journal from the website footer.',
  tags = ['nta-newsletter', 'website-footer'],
  className = '',
}) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle, loading, success, error
  const [errorMessage, setErrorMessage] = useState('');
  const [consent, setConsent] = useState(false);
  // Anti-spam: honeypot + page-load timestamp
  const [_hp, setHp] = useState('');
  const [pageLoadTs] = useState(() => Date.now());

  useEffect(() => {
    if (readBrowserStorage('localStorage', 'nta_newsletter_subscribed')) {
      setStatus('success');
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!email.includes('@') || !email.includes('.')) {
      setErrorMessage('Please enter a valid email address.');
      setStatus('error');
      return;
    }

    if (!consent) {
      setErrorMessage('Please confirm that you want to receive The NTA Journal and related updates.');
      setStatus('error');
      return;
    }

    setStatus('loading');
    try {
      const registration = await invokeVerifiedPublicFunction('publicationSignup', {
        name: '',
        email: email.trim().toLowerCase(),
        business_name: '',
        source,
        source_page: window.location.pathname,
        source_url: window.location.href,
        publication_title: 'The NTA Journal',
        publication_tag: 'nta-journal',
        consent,
        consent_context: consentContext,
        tags,
        create_delivery_request: false,
        delivery_url: '',
        anti_spam: { honeypot: _hp, form_started_at: pageLoadTs },
      });

      if (registration?.data?.success === false) {
        throw new Error(registration.data.error || 'We could not save your subscription.');
      }

      setStatus('success');
      writeBrowserStorage('localStorage', 'nta_newsletter_subscribed', 'true');
    } catch (error) {
      setErrorMessage(getFunctionError(error, 'Something went wrong — please try again.'));
      setStatus('error');
    }
  };

  return (
    <div className={className}>
      {status === 'success' ? (
        <div role="status" className="flex min-h-12 items-center gap-2 text-lg font-semibold text-[#10B981]">
          ✅ You're subscribed! The NTA Journal arrives by email every Tuesday morning.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="flex flex-col gap-3 sm:flex-row">
            {/* Anti-spam honeypot — hidden from real users */}
            <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', top: '-9999px', opacity: 0, height: 0, overflow: 'hidden' }}>
              <label htmlFor={`${idPrefix}_company_url`}>Company URL</label>
              <input id={`${idPrefix}_company_url`} name="company_url" type="text" tabIndex={-1} autoComplete="off" value={_hp} onChange={e => setHp(e.target.value)} />
            </div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-label="Email for The NTA Journal"
              placeholder="you@yourbusiness.com"
              required
              className="h-12 w-full flex-1 rounded-lg border border-slate-700 bg-slate-800/50 px-4 text-white placeholder:text-slate-400 focus:border-[#10B981] focus:outline-none focus:ring-1 focus:ring-[#10B981]"
            />
            <button
              type="submit"
              disabled={status === 'loading'}
              className="flex h-12 w-full min-w-[140px] items-center justify-center rounded-lg bg-[#10B981] px-6 font-semibold text-white transition-colors hover:bg-emerald-600 disabled:opacity-70 sm:w-auto"
            >
              {status === 'loading' ? (
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
              ) : (
                'Subscribe'
              )}
            </button>
          </div>
          <label className="flex items-start gap-2 text-xs leading-5 text-slate-400">
            <input
              type="checkbox"
              required
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-1 h-3.5 w-3.5 rounded border-slate-600"
            />
            <span>
              I want to receive The NTA Journal and related NTA publication updates by email. We never sell your information, and you can unsubscribe at any time.
            </span>
          </label>
        </form>
      )}
      {status === 'error' && (
        <p role="alert" className="mt-2 text-sm text-red-400">
          {errorMessage || 'Something went wrong — please try again.'}
        </p>
      )}
    </div>
  );
}
