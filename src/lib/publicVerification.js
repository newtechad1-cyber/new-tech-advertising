import { base44 } from '@/api/base44Client';
import { isPublicMeasurementEnabled, publicMeasurementContext, withVisitorAttribution } from '@/lib/visitorAttribution';
import { followUpFunnel } from '@/lib/contentJourney';

const ACTIONS = {
  growthGuideChat: 'growth_guide_chat',
  publicationSignup: 'publication_signup',
  ntaUnifiedIntake: 'nta_unified_intake',
  startDiscoverySession: 'start_discovery_session',
  submitPublicTrialSignup: 'trial_signup',
  submitRecruitingApplication: 'recruiting_application',
  speakGrowthGuideAnswer: 'speak_guide_answer',
  transcribeGrowthGuideVoice: 'transcribe_guide_voice',
};
let scriptPromise;
let verificationQueue = Promise.resolve();
const configCache = new Map();

const INQUIRY_TYPES = new Set([
  'contact', 'growth_conversation_request', 'growth_conversation',
  'free_audit_request', 'website_rebuild_intake', 'trial_signup',
  'hvac_funnel_lead', 'service_location_inquiry', 'case_study_inquiry',
  'community_partner_inquiry', 'lead_magnet_download', 'ada_intake_form',
  'webinar_registration',
]);
const trackedInquiryIds = new Set();

function trackConfirmedInquiry(name, payload, result) {
  // Count saved inquiries only, never verification probes or rejected requests.
  // Keep customer details and submission IDs out of analytics.
  if (name !== 'ntaUnifiedIntake' || result?.success !== true ||
      result?.accepted === false || typeof result?.submission_id !== 'string' ||
      !result.submission_id.trim() ||
      !isPublicMeasurementEnabled()) return;
  if (trackedInquiryIds.has(result.submission_id)) return;
  trackedInquiryIds.add(result.submission_id);
  const properties = {
    form_type: INQUIRY_TYPES.has(payload?.submission_type) ? payload.submission_type : 'other_inquiry',
    site_surface: 'public',
  };
  // Each destination is independent; tracking must never fail a saved request.
  try {
    Promise.resolve(base44.analytics.track({ eventName: 'inquiry_saved', properties })).catch(() => {});
  } catch { /* Analytics is optional. */ }
  try {
    if (typeof globalThis.gtag === 'function') {
      Promise.resolve(globalThis.gtag('event', 'inquiry_saved', { ...publicMeasurementContext(), ...properties })).catch(() => {});
    }
  } catch { /* Analytics is optional. */ }
  // This supplemental stage is not registered as a key event. The overall
  // inquiry_saved event above remains the single inquiry conversion signal.
  const funnel = payload?.submission_type === 'contact'
    ? followUpFunnel(payload?.raw_payload?.content_context) : null;
  const diagnosticEvents = payload?.submission_type === 'contact' ? ['contact_form_saved'] : [];
  if (funnel) diagnosticEvents.push(funnel.savedEvent);
  for (const eventName of diagnosticEvents) {
    try {
      Promise.resolve(base44.analytics.track({ eventName, properties })).catch(() => {});
    } catch { /* The request is already saved. */ }
    try {
      if (typeof globalThis.gtag === 'function') {
        Promise.resolve(globalThis.gtag('event', eventName, { ...publicMeasurementContext(), ...properties })).catch(() => {});
      }
    } catch { /* The request is already saved. */ }
  }
}


const trackedJournalSubscriberIds = new Set();

function trackConfirmedJournalSubscription(name, payload, result) {
  if (name !== 'publicationSignup' || payload?.publication_tag !== 'nta-journal' ||
      result?.success !== true || result?.accepted === false ||
      typeof result?.subscriber_id !== 'string' || !result.subscriber_id.trim() ||
      !isPublicMeasurementEnabled()) return;
  if (trackedJournalSubscriberIds.has(result.subscriber_id)) return;
  if (trackedJournalSubscriberIds.size >= 500) trackedJournalSubscriberIds.clear();
  trackedJournalSubscriberIds.add(result.subscriber_id);
  const properties = { publication: 'nta-journal', site_surface: 'public' };
  try {
    Promise.resolve(base44.analytics.track({ eventName: 'journal_subscription_saved', properties })).catch(() => {});
  } catch { /* The subscription is already saved. */ }
  try {
    if (typeof globalThis.gtag === 'function') {
      Promise.resolve(globalThis.gtag('event', 'journal_subscription_saved', { ...publicMeasurementContext(), ...properties })).catch(() => {});
    }
  } catch { /* Keep analytics independent of the saved subscription. */ }
}

function loadVerificationScript() {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  if (!scriptPromise) {
    scriptPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.async = true;
      script.defer = true;
      const timeout = window.setTimeout(() => {
        script.remove();
        reject(new Error('Verification could not load. Please try again.'));
      }, 15_000);
      script.onload = () => {
        window.clearTimeout(timeout);
        if (window.turnstile) resolve(window.turnstile);
        else reject(new Error('Verification could not load. Please try again.'));
      };
      script.onerror = () => {
        window.clearTimeout(timeout);
        script.remove();
        reject(new Error('Verification could not load. Please try again.'));
      };
      document.head.appendChild(script);
    }).catch(error => { scriptPromise = null; throw error; });
  }
  return scriptPromise;
}

async function getVerificationConfig(name) {
  const cached = configCache.get(name);
  if (cached && Date.now() < cached.expiresAt) return cached;
  const response = await base44.functions.invoke(name, { verification_config: true });
  const { site_key: siteKey, action } = response.data || {};
  if (typeof siteKey !== 'string' || siteKey.length < 20 || action !== ACTIONS[name]) {
    throw new Error('Verification is temporarily unavailable. Please call or text 641-420-8816.');
  }
  const value = { siteKey, action, expiresAt: Date.now() + 300_000 };
  configCache.set(name, value);
  return value;
}

async function requestVisitorToken(config) {
  const turnstile = await loadVerificationScript();
  return new Promise((resolve, reject) => {
    const dialog = document.createElement('dialog');
    const previousFocus = document.activeElement;
    dialog.setAttribute('aria-label', 'Verify your request');
    Object.assign(dialog.style, {
      padding: '24px', border: '1px solid #cbd5e1', borderRadius: '16px',
      maxWidth: 'calc(100vw - 32px)', width: '350px', color: '#0f172a',
      background: '#fff', boxShadow: '0 20px 60px #0004', zIndex: '2147483647',
    });
    const message = document.createElement('p');
    message.textContent = 'Checking your request…';
    message.setAttribute('role', 'status');
    Object.assign(message.style, { margin: '0 0 16px', fontSize: '16px' });
    const holder = document.createElement('div');
    const cancel = document.createElement('button');
    cancel.type = 'button';
    cancel.textContent = 'Cancel';
    Object.assign(cancel.style, {
      display: 'block', margin: '16px 0 0 auto', padding: '8px 16px',
      border: '1px solid #94a3b8', borderRadius: '8px', cursor: 'pointer',
    });
    dialog.append(message, holder, cancel);
    document.body.appendChild(dialog);
    let widgetId;
    let settled = false;
    const timeout = window.setTimeout(() => finish(new Error('Verification timed out. Please try again.')), 120_000);

    function finish(error, token) {
      if (settled) return;
      settled = true;
      window.clearTimeout(timeout);
      if (widgetId !== undefined) {
        try { turnstile.remove(widgetId); } catch { /* already removed */ }
      }
      if (dialog.open) dialog.close();
      dialog.remove();
      if (previousFocus?.isConnected && typeof previousFocus.focus === 'function') previousFocus.focus();
      if (error) reject(error);
      else resolve(token);
    }

    cancel.addEventListener('click', () => finish(new Error('Verification cancelled. Your request was not submitted.')));
    dialog.addEventListener('cancel', event => {
      event.preventDefault();
      finish(new Error('Verification cancelled. Your request was not submitted.'));
    });

    try {
      dialog.showModal();
      widgetId = turnstile.render(holder, {
        sitekey: config.siteKey,
        action: config.action,
        theme: 'light',
        execution: 'execute',
        appearance: 'interaction-only',
        callback: token => finish(null, token),
        'error-callback': () => finish(new Error('Verification failed. Please try again.')),
        'expired-callback': () => finish(new Error('Verification expired. Please try again.')),
        'timeout-callback': () => finish(new Error('Verification timed out. Please try again.')),
      });
      turnstile.execute(widgetId);
    } catch {
      finish(new Error('Verification could not start. Please try again.'));
    }
  });
}

// Get a fresh, single-use provider token for every submission. Never store it
// in localStorage or retry a mutation automatically after an uncertain result.
export async function getVisitorVerificationToken(name) {
  if (!ACTIONS[name]) throw new Error('Unsupported public function');
  const config = await getVerificationConfig(name);
  const pending = verificationQueue.then(() => requestVisitorToken(config));
  verificationQueue = pending.catch(() => {});
  return pending;
}

export async function invokeVerifiedPublicFunction(name, payload) {
  const preparedPayload = ['ntaUnifiedIntake', 'publicationSignup'].includes(name)
    ? withVisitorAttribution(payload) : payload;
  const token = await getVisitorVerificationToken(name);
  const response = await base44.functions.invoke(name, { ...preparedPayload, verification_token: token });
  const result = response?.data ?? response;
  if (result?.success === false || result?.accepted === false) {
    throw new Error(result.error || 'Your request was not accepted. Please try again or call or text 641-420-8816.');
  }
  trackConfirmedInquiry(name, preparedPayload, result);
  trackConfirmedJournalSubscription(name, preparedPayload, result);
  return response;
}