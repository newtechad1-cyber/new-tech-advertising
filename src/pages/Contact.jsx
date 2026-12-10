import { invokeVerifiedPublicFunction } from '@/lib/publicVerification';
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { contextFromSearch, followUpDetails, followUpFunnel } from '@/lib/contentJourney';
import { trackJourneyEvent } from '@/lib/journeyAnalytics';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import { Mail, Phone, CheckCircle2, Loader2, MapPin } from 'lucide-react';
import MarketingNav from '../components/nav/MarketingNav';
import SiteFooter from '../components/marketing/SiteFooter';
import SEOHead from '@/components/shared/SEOHead';
import FirstConversation from '@/components/marketing/FirstConversation';

function createIntakeRequestId() {
  const secureCrypto = globalThis.crypto;
  if (typeof secureCrypto?.randomUUID === 'function') return secureCrypto.randomUUID();
  if (typeof secureCrypto?.getRandomValues !== 'function') {
    throw new Error('Secure request identity is unavailable.');
  }
  const bytes = secureCrypto.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, value => value.toString(16).padStart(2, '0')).join('');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

export default function Contact() {
  const location = useLocation();
  const context = contextFromSearch(location.search);
  const [preference, setPreference] = useState('email');
  const [errorMessage, setErrorMessage] = useState('');
  const submissionLock = useRef(false);
  const intakeRequestId = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    business_name: '',
    email: '',
    phone: '',
    message: typeof location.state?.nta_follow_up_question === 'string' ? location.state.nta_follow_up_question.slice(0, 2500) : '',
    company_fax: '',
  });
  const formStartedAt = useRef(Date.now());
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const followUpHeading = useRef(null);
  const followUpStarted = useRef(false);
  const contactProblemStages = useRef(new Set());
  const confirmationHeading = useRef(null);
  const focusFormAfterReset = useRef(false);

  useEffect(() => {
    if (location.hash !== '#follow-up-request') return;
    followUpHeading.current?.focus({ preventScroll: true });
    followUpHeading.current?.scrollIntoView({ block: 'start' });
  }, [location.key, location.hash]);

  useEffect(() => {
    if (submitted) {
      confirmationHeading.current?.focus({ preventScroll: true });
      confirmationHeading.current?.scrollIntoView({ block: 'nearest' });
    } else if (focusFormAfterReset.current) {
      focusFormAfterReset.current = false;
      followUpHeading.current?.focus({ preventScroll: true });
      followUpHeading.current?.scrollIntoView({ block: 'nearest' });
    }
  }, [submitted]);

  const markFollowUpStarted = (event) => {
    if (event?.target?.name === 'company_fax' || followUpStarted.current) return;
    followUpStarted.current = true;
    // Fixed diagnostic stages carry no form values, topic text or receipt IDs.
    trackJourneyEvent('contact_form_started', { route: '/contact', source: 'contact_form' });
    const funnel = followUpFunnel(context);
    if (funnel) trackJourneyEvent(funnel.startedEvent, { route: context.path, source: 'contact_form' });
  };

  const markContactProblem = (eventName) => {
    if (contactProblemStages.current.has(eventName)) return;
    contactProblemStages.current.add(eventName);
    trackJourneyEvent(eventName, { route: '/contact', source: 'contact_form' });
  };

  const startAnotherMessage = () => {
    intakeRequestId.current = null;
    followUpStarted.current = false;
    contactProblemStages.current.clear();
    focusFormAfterReset.current = true;
    setErrorMessage('');
    setSubmitted(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submissionLock.current) return;
    submissionLock.current = true;
    markFollowUpStarted();
    setLoading(true);
    setErrorMessage('');

    try {
      // Keep the same identity after cancellation, uncertainty, or edits. Core
      // binds it to the saved content; only an explicit new message resets it.
      if (!intakeRequestId.current) intakeRequestId.current = createIntakeRequestId();
      const params = new URLSearchParams(window.location.search);
      const sourceCampaign = params.get('utm_campaign') || params.get('campaign') || '';
      const followUp = followUpDetails({ message: formData.message, context, preference });

      // Single authoritative path: Submission → CRM contact/opportunity/deal/task.
      // The server also creates the compatibility Lead record that powers the
      // existing direct email alert, with complete source details.
      const response = await invokeVerifiedPublicFunction('ntaUnifiedIntake', {
        intake_request_id: intakeRequestId.current,
        submission_type: 'contact',
        offer_type: 'consultation',
        mapping_confidence: 'hardcoded',
        mapping_notes: 'Contact.jsx /contact',
        detected_route: window.location.pathname,
        detected_component: 'Contact',
        source_system: 'website',
        source_page: window.location.pathname,
        source_url: window.location.href,
        source_campaign: sourceCampaign,
        name: formData.name,
        business_name: formData.business_name,
        email: formData.email,
        phone: formData.phone,
        notes: followUp.notes,
        priority: 'high',
        is_high_intent: true,
        skip_webhook: true,
        anti_spam: {
          honeypot: formData.company_fax,
          form_started_at: formStartedAt.current,
        },
        raw_payload: {
          ...followUp.metadata,
          referrer: document.referrer || '',
          utm_source: params.get('utm_source') || '',
          utm_medium: params.get('utm_medium') || '',
          utm_campaign: params.get('utm_campaign') || '',
          utm_content: params.get('utm_content') || '',
          utm_term: params.get('utm_term') || '',
        },
      });

      const result = response?.data ?? response;
      if (result?.success !== true || result?.accepted === false || !result?.submission_id) {
        throw new Error(result?.error || 'We could not confirm that your request was saved. Please call or text Rick at 641-420-8816.');
      }
      setSubmitted(true);
      setFormData({ name: '', business_name: '', email: '', phone: '', message: '', company_fax: '' });
      formStartedAt.current = Date.now();
    } catch (error) {
      markContactProblem('contact_form_submit_unconfirmed');
      // A lost response can follow a saved request. Retain the visitor's text
      // and avoid implying that an immediate duplicate submission is safe.
      setErrorMessage('We could not confirm that your request was saved. Your message is still here. Please call or text Rick at 641-420-8816 before trying again.');
    } finally {
      submissionLock.current = false;
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <SEOHead 
        title="Contact NTA | Practical AI Education for Small Business"
        description="Contact New Tech Advertising in Mason City, Iowa for practical AI education, business growth guidance, and connected systems for small-business owners."
      />
      <MarketingNav />
      
      <main className="pt-32 pb-20 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
              Talk with Rick: call, text, email, or book 30 minutes.
            </h1>
            <p className="text-xl text-slate-600">
              Tell Rick what you are trying to improve. Choose whichever way is easiest for you; every option reaches Rick’s office (Talk to My Office™).
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card className="p-6 bg-white border-2 border-slate-200">
              <div className="flex items-start gap-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <Phone className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-slate-900 mb-2">Call or text Rick</h3>
                  <a href="tel:641-420-8816" className="text-blue-600 hover:text-blue-700 text-lg">
                    641-420-8816
                  </a>
                  <p className="text-sm text-slate-600 mt-2">
                    <a href="sms:16414208816" className="font-semibold text-blue-600 hover:text-blue-700">Open a text to this number</a>
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-white border-2 border-slate-200">
              <div className="flex items-start gap-4">
                <div className="bg-purple-100 p-3 rounded-lg">
                  <Mail className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-slate-900 mb-2">Email</h3>
                  <a href="mailto:info@newtechadvertising.com" className="text-blue-600 hover:text-blue-700 text-lg break-all">
                    info@newtechadvertising.com
                  </a>
                  <p className="text-sm text-slate-600 mt-2">
                    Ask a question or tell us where you need help.
                  </p>
                </div>
              </div>
            </Card>
          </div>

          <div className="mb-12 overflow-hidden rounded-2xl"><FirstConversation showContactLink={false} /></div>

          <Card className="p-6 bg-white border-2 border-slate-200 mb-12">
            <div className="flex items-start gap-4">
              <div className="bg-blue-100 p-3 rounded-lg">
                <MapPin className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-slate-900 mb-2">Location & Service Areas</h3>
                <p className="text-sm text-slate-600">
                  Based in Mason City, Iowa
                </p>
                <p className="text-sm text-slate-600 mt-1">
                  Working with businesses across the country, with roots in North Iowa and Southern Minnesota.
                </p>
              </div>
            </div>
          </Card>

          <div className="mb-6 flex flex-col items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-700">Not sure where to begin? Your Digital Growth Guide™ can help you talk through your question.</p>
            <button
              id="contact-growth-guide-launcher"
              type="button"
              aria-haspopup="dialog"
              aria-label="Ask the Guide: open Your Digital Growth Guide"
              onClick={() => window.dispatchEvent(new CustomEvent('nta:open-growth-guide', { detail: { source: 'contact_page' } }))}
              className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              Ask the Guide
            </button>
          </div>

          <Card className="p-8 bg-white shadow-xl">
            {submitted ? (
              <div className="text-center py-12">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                  <CheckCircle2 className="w-8 h-8 text-green-600" />
                </div>
                <h2 ref={confirmationHeading} tabIndex={-1} aria-describedby="contact-confirmation-details" className="scroll-mt-28 text-2xl font-bold text-slate-900 mb-2">Your request is saved</h2>
                <p id="contact-confirmation-details" className="text-slate-600 mb-6">
                  Rick will review your message and your preferred reply method: {preference === 'call' ? 'a phone call' : preference === 'text' ? 'a text message' : 'email'}. {context ? 'The article or video topic is included with your request.' : 'You can keep exploring while you wait.'}
                </p>
                <p className="mb-6"><Link to={context?.path || '/knowledge'} className="font-semibold text-blue-600 hover:text-blue-700">{context ? 'Return to the article or video' : 'Keep exploring the Knowledge Library'} →</Link></p>
                <Button
                  onClick={startAnotherMessage}
                  variant="outline"
                >
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                onChangeCapture={markFollowUpStarted}
                onInvalidCapture={() => {
                  markFollowUpStarted();
                  markContactProblem('contact_form_validation_failed');
                }}
                aria-busy={loading}
                className="space-y-6"
              >
                <h2 id="follow-up-request" ref={followUpHeading} tabIndex={-1} className="scroll-mt-28 text-2xl font-bold text-slate-900 mb-3">Ask Rick to follow up</h2>
                <p className="text-slate-600">Share the question you want help with. Rick will use the information you provide to reply to this request.</p>
                {location.state?.nta_follow_up_question && <p className="text-sm leading-6 text-slate-600">Your question from the Guide is filled in below. Review or edit it before sending.</p>}
                {context && (
                  <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
                    <p className="text-sm font-semibold text-slate-700">You were reading or watching:</p>
                    <Link to={context.path} className="mt-1 block font-semibold text-blue-700 hover:underline">{context.title}</Link>
                    <p className="mt-2 text-sm text-slate-600">This topic will be included with your message.</p>
                  </div>
                )}
                <fieldset>
                  <legend className="mb-3 font-medium text-slate-700">How would you like Rick to reply?</legend>
                  <div className="flex flex-wrap gap-4">
                    {[['email', 'Email'], ['call', 'Phone call'], ['text', 'Text message']].map(([value, label]) => (
                      <label key={value} className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 px-4 py-3 text-slate-800">
                        <input type="radio" name="preferred_contact" value={value} checked={preference === value} onChange={() => setPreference(value)} className="accent-blue-600" />
                        {label}
                      </label>
                    ))}
                  </div>
                </fieldset>
                {errorMessage && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-800">{errorMessage}</p>}

                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-slate-700 mb-2">Name <span className="text-red-600">*</span>
                  </label>
                  <Input
                    type="text"
                    required
                    id="contact-name" name="name" autoComplete="name" value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="contact-business_name" className="block text-sm font-medium text-slate-700 mb-2">Business or Organization <span className="text-slate-400">(optional)</span>
                  </label>
                  <Input
                    type="text"
                    id="contact-business_name" value={formData.business_name}
                    onChange={(e) => setFormData({ ...formData, business_name: e.target.value })}
                    placeholder="Your business name"
                    autoComplete="organization"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-medium text-slate-700 mb-2">Email {preference === 'email' ? <span className="text-red-600">*</span> : <span className="text-slate-400">(optional)</span>}
                    </label>
                    <Input
                      type="email"
                      required={preference === 'email'}
                      id="contact-email" name="email" autoComplete="email" value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="block text-sm font-medium text-slate-700 mb-2">Phone {preference !== 'email' ? <span className="text-red-600">*</span> : <span className="text-slate-400">(optional)</span>}
                    </label>
                    <Input
                      type="tel"
                      required={preference !== 'email'}
                      id="contact-phone" name="tel" autoComplete="tel" value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="(555) 123-4567"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-sm font-medium text-slate-700 mb-2">What would you like help with? <span className="text-red-600">*</span>
                  </label>
                  <Textarea
                    required
                    id="contact-message" value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={6}
                    maxLength={2500}
                    placeholder="What would you like to improve, and what question is on your mind?"
                  />
                </div>

                <div
                  aria-hidden="true"
                  className="absolute -left-[10000px] h-px w-px overflow-hidden"
                >
                  <label htmlFor="contact-company-fax">Company fax (leave blank)</label>
                  <input
                    id="contact-company-fax"
                    type="text"
                    name="company_fax"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.company_fax}
                    onChange={(e) => setFormData({ ...formData, company_fax: e.target.value })}
                  />
                </div>

                <p className="text-sm leading-6 text-slate-600">By sending, you ask Rick to follow up about this request. To receive the weekly NTA Journal, you can <Link to="/nta-journal#subscribe" className="font-semibold text-blue-700 hover:underline">subscribe separately</Link>.</p>
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-6 text-lg"
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 w-5 h-5 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    'Send my follow-up request'
                  )}
                </Button>
              </form>
            )}
          </Card>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
