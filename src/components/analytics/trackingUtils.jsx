import { base44 } from '@/api/base44Client';
import { captureVisitorAttribution, isPublicMeasurementEnabled, publicMeasurementContext } from '@/lib/visitorAttribution';

const EVENTS = new Set(['cta_click', 'lead_submit', 'onboarding_step_complete', 'onboarding_complete']);
const CTA_LABELS = new Set(['Header - Start Free Trial', 'Final CTA - Start Free Trial']);
const SERVICES = new Set(['complete-marketing', 'dfy-social', 'diy-social']);

// Legacy landing-page events use the same public/test/opt-out boundary as the
// rest of the site. Only fixed categories enter analytics, never inquiry data.
export const trackEvent = async (eventName, properties = {}) => {
  if (!EVENTS.has(eventName) || !isPublicMeasurementEnabled()) return;
  const categories = {};
  if (CTA_LABELS.has(properties.button_label)) categories.button_label = properties.button_label;
  if (SERVICES.has(properties.selected_service)) categories.selected_service = properties.selected_service;
  if (Number.isInteger(properties.step_id) && properties.step_id >= 1 && properties.step_id <= 10) categories.step_id = properties.step_id;
  if (Number.isInteger(properties.goals_count) && properties.goals_count >= 0 && properties.goals_count <= 100) categories.goals_count = properties.goals_count;
  const eventData = { ...getUTMParams(), ...categories, ...publicMeasurementContext() };
  try { Promise.resolve(base44.analytics.track({ eventName, properties: eventData })).catch(() => {}); }
  catch { /* Measurement must not interrupt a confirmed request. */ }
  try { if (typeof window.gtag === 'function') window.gtag('event', eventName, eventData); }
  catch { /* Provider failures are independent and optional. */ }
};

// Reuse the reviewed session attribution and its safe campaign-label filter.
export const getUTMParams = () => {
  const attribution = captureVisitorAttribution();
  return Object.fromEntries(['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']
    .filter(key => attribution[key]).map(key => [key, attribution[key]]));
};

// Save safe attribution to an existing record when its caller requests it.
export const saveUTMsToRecord = async (entityName, recordId) => {
  try {
    const utmParams = getUTMParams();
    if (Object.keys(utmParams).length > 0) {
      await base44.entities[entityName].update(recordId, { utm_data: JSON.stringify(utmParams) });
    }
  } catch { /* Optional attribution cannot change the record-save outcome. */ }
};

export const trackCTAClick = (buttonLabel) =>
  trackEvent('cta_click', { button_label: buttonLabel });

export const trackLeadSubmit = (leadData) =>
  trackEvent('lead_submit', { selected_service: leadData.selectedService });

export const trackOnboardingStep = (stepId) =>
  trackEvent('onboarding_step_complete', { step_id: stepId });

export const trackOnboardingComplete = (profileData) =>
  trackEvent('onboarding_complete', { goals_count: profileData.marketing_goals?.length || 0 });