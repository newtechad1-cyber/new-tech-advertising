/**
 * Public-site intake bridge.
 * Runtime refresh: authenticated no-data connection readiness, 2026-09-15.
 *
 * Public forms remain login-free. This endpoint requires server-verified
 * Turnstile visitor proof or a verified administrator/service identity before
 * forwarding bounded, normalized intake data to the NTA Core Admin Hub.
 */

import { createClient, createClientFromRequest } from 'npm:@base44/sdk@0.8.48';

// Turnstile verification is public visitor proof, not account authentication.
// Never use Origin, the public site key, or a client-supplied role as proof.
const NTA_VERIFIED_HOSTS = new Set([
  'newtechadvertising.com', 'www.newtechadvertising.com',
  'app.newtechadvertising.com', 'new-tech-advertising.base44.app',
]);
const SITEVERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';

function verificationSettings() {
  const siteKey = String(Deno.env.get('NTA_TURNSTILE_SITE_KEY') || '').trim();
  const secret = String(Deno.env.get('NTA_TURNSTILE_SECRET_KEY') || '').trim();
  const isTestKey = (value) => /^[123]x0{8,}/.test(value);
  return siteKey.length >= 20 && secret.length >= 20 && !isTestKey(siteKey) && !isTestKey(secret)
    ? { siteKey, secret }
    : null;
}

function publicVerificationConfig(action) {
  const settings = verificationSettings();
  if (!settings) {
    return Response.json({ error: 'Verification is temporarily unavailable. Please call or text 641-420-8816.' }, { status: 503 });
  }
  return Response.json({ site_key: settings.siteKey, action }, {
    headers: { 'Cache-Control': 'no-store' },
  });
}

async function verifyPublicRequest(req, token, action) {
  if (typeof token !== 'string' || !token.trim() || token.length > 2048) {
    return Response.json({ error: 'Please complete the verification and try again.', code: 'VERIFICATION_REQUIRED' }, { status: 403 });
  }
  const settings = verificationSettings();
  if (!settings) {
    return Response.json({ error: 'Verification is temporarily unavailable. Please call or text 641-420-8816.' }, { status: 503 });
  }

  let expectedHostname;
  try {
    const origin = new URL(req.headers.get('origin') || req.headers.get('referer') || '');
    if (origin.protocol !== 'https:' || !NTA_VERIFIED_HOSTS.has(origin.hostname)) throw new Error('Untrusted host');
    expectedHostname = origin.hostname;
  } catch {
    return Response.json({ error: 'Request verification failed.' }, { status: 403 });
  }

  try {
    // The server, not the browser, consumes each provider token exactly once.
    const response = await fetch(SITEVERIFY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ secret: settings.secret, response: token }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error('Verification provider unavailable');
    const result = await response.json();
    const issuedAt = Date.parse(result.challenge_ts);
    const age = Date.now() - issuedAt;
    if (
      result.success !== true || result.action !== action ||
      result.hostname !== expectedHostname ||
      !Number.isFinite(issuedAt) || age < -30_000 || age > 300_000
    ) {
      return Response.json({ error: 'Verification expired or could not be confirmed. Please try again.', code: 'VERIFICATION_FAILED' }, { status: 403 });
    }
    return null;
  } catch {
    // Provider errors and missing configuration never permit privileged work.
    return Response.json({ error: 'Verification could not be completed. Please try again shortly.' }, { status: 503 });
  }
}

const OFFICE_APP_ID = '6a7215451eb90dc843a94546';

function createCoreClient() {
  const secret = String(Deno.env.get('NTA_CORE_BRIDGE_SECRET') || '').trim();
  if (secret.length < 32) throw new Error('The NTA connection is not configured. Please call or text 641-420-8816.');
  return createClient({
    appId: OFFICE_APP_ID,
    headers: { 'x-nta-core-bridge-secret': secret },
  });
}


// Public readiness metadata is deliberately non-mutating: only these fixed
// authenticated Core connection_check responses are requested. Caller data,
// contact details and verification tokens can never enter these probes.
const CORE_CONNECTION_RECEIVERS = ['ntaUnifiedIntake', 'submitRecruitingApplication', 'trackBookEvent'];
let coreConnectionCache = null;
let coreConnectionPending = null;

async function readCoreConnectionStatus() {
  const office = createCoreClient();
  const checks = await Promise.all(CORE_CONNECTION_RECEIVERS.map(async (name) => {
    let timer;
    try {
      const response = await Promise.race([
        office.functions.invoke(name, { connection_check: true }),
        new Promise((_, reject) => { timer = setTimeout(() => reject(new Error('timeout')), 10000); }),
      ]);
      const data = response?.data;
      return [name, data?.connection_ready === true && data?.function === name];
    } catch {
      return [name, false];
    } finally { clearTimeout(timer); }
  }));
  return {
    connection_ready: checks.every(([, ready]) => ready),
    connections: Object.fromEntries(checks),
  };
}

async function publicCoreConnectionStatus() {
  if (!coreConnectionCache || Date.now() >= coreConnectionCache.until) {
    if (!coreConnectionPending) {
      coreConnectionPending = readCoreConnectionStatus()
        .catch(() => ({ connection_ready: false }))
        .then(result => {
          coreConnectionCache = {
            result, until: Date.now() + (result.connection_ready ? 30000 : 5000),
          };
        }).finally(() => { coreConnectionPending = null; });
    }
    await coreConnectionPending;
  }
  const result = coreConnectionCache.result;
  return Response.json(result, {
    status: result.connection_ready ? 200 : 503,
    headers: { 'Cache-Control': 'no-store' },
  });
}

const TRUSTED_PUBLIC_ORIGINS = new Set([
  'https://newtechadvertising.com',
  'https://www.newtechadvertising.com',
  'https://app.newtechadvertising.com',
  'https://new-tech-advertising.base44.app',
]);
// Only fixed, visitor-safe Core errors may cross the public intake boundary.
// Never forward upstream response.data, error.message, diagnostic IDs or headers.
// Fixed public wording, matched by status so no Core text is echoed verbatim.
const FREE_AUDIT_DUPLICATE_MESSAGES: Record<string, string> = {
  already_in_progress: 'A Free Business Gap Audit is already being prepared for this email. Please check your inbox in a few minutes.',
  already_submitted: 'We already sent a Free Business Gap Audit to this email. Please check your inbox (and spam folder) for the report, or call or text Rick at 641-420-8816 if you need help.',
};

const PUBLIC_CORE_REJECTIONS: Record<number, { code: string; error: string }> = {
  400: { code: 'NTA_INPUT_INVALID', error: 'Please check your information and try again.' },
  409: { code: 'NTA_REQUEST_CONFLICT', error: 'This request could not be completed. Please review your details or contact us for help.' },
  413: { code: 'NTA_REQUEST_TOO_LARGE', error: 'Your message is too long. Please shorten it and try again.' },
  422: { code: 'NTA_INPUT_INVALID', error: 'Please check your information and try again.' },
  429: { code: 'NTA_REQUEST_LIMITED', error: 'Too many requests right now. Please try again later.' },
};
const INTAKE_REQUEST_ID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

const REQUEST_WINDOW_MS = 15 * 60 * 1000;
const REQUEST_LIMIT = 12;
const requestBuckets = new Map();
// A separate, generous budget protects public no-data Core health checks
// without consuming the visitor's actual form-submission allowance.
const CONNECTION_CHECK_LIMIT = 60;
const connectionCheckBuckets = new Map();

function cleanText(value, maxLength = 500) {
  return String(value || '').trim().slice(0, maxLength);
}

function isTrustedPublicOrigin(req) {
  const rawOrigin = req.headers.get('origin') || req.headers.get('referer');
  if (!rawOrigin) return false;

  try {
    return TRUSTED_PUBLIC_ORIGINS.has(new URL(rawOrigin).origin);
  } catch {
    return false;
  }
}

function requestClientIdentity(req) {
  const forwarded = req.headers.get('cf-connecting-ip')
    || req.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
    || req.headers.get('x-real-ip')
    || 'unknown';

  return String(forwarded).slice(0, 128);
}

function isRateLimited(req) {
  const now = Date.now();
  const key = requestClientIdentity(req);
  let bucket = requestBuckets.get(key);

  if (!bucket || now >= bucket.resetAt) {
    bucket = { count: 0, resetAt: now + REQUEST_WINDOW_MS };
    requestBuckets.set(key, bucket);
  }

  if (bucket.count >= REQUEST_LIMIT) {
    return Math.max(1, Math.ceil((bucket.resetAt - now) / 1000));
  }

  bucket.count += 1;

  if (requestBuckets.size > 3000) {
    for (const [bucketKey, entry] of requestBuckets) {
      if (entry.resetAt <= now) requestBuckets.delete(bucketKey);
    }
  }

  return 0;
}

function isConnectionCheckRateLimited(req) {
  const now = Date.now();
  const key = requestClientIdentity(req);
  let bucket = connectionCheckBuckets.get(key);

  if (!bucket || now >= bucket.resetAt) {
    bucket = { count: 0, resetAt: now + REQUEST_WINDOW_MS };
    connectionCheckBuckets.set(key, bucket);
  }

  if (bucket.count >= CONNECTION_CHECK_LIMIT) {
    return Math.max(1, Math.ceil((bucket.resetAt - now) / 1000));
  }

  bucket.count += 1;
  if (connectionCheckBuckets.size > 3000) {
    for (const [bucketKey, entry] of connectionCheckBuckets) {
      if (entry.resetAt <= now) connectionCheckBuckets.delete(bucketKey);
    }
  }
  return 0;
}

function isPlausibleEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function sanitizeMetadata(value, depth = 0) {
  if (depth > 3 || value === null || value === undefined) return undefined;

  if (typeof value === 'string') return cleanText(value, 2000);
  if (typeof value === 'number') return Number.isFinite(value) ? value : undefined;
  if (typeof value === 'boolean') return value;

  if (Array.isArray(value)) {
    return value
      .slice(0, 50)
      .map((item) => sanitizeMetadata(item, depth + 1))
      .filter((item) => item !== undefined);
  }

  if (typeof value === 'object') {
    const safe = {};
    for (const [key, item] of Object.entries(value).slice(0, 50)) {
      if (!/^[A-Za-z0-9_-]{1,64}$/.test(key)) continue;
      const sanitized = sanitizeMetadata(item, depth + 1);
      if (sanitized !== undefined) safe[key] = sanitized;
    }
    return safe;
  }

  return undefined;
}

function trustedSourceUrl(value, fallbackPath) {
  const raw = cleanText(value, 1500);
  if (!raw) return fallbackPath;

  try {
    const url = new URL(raw);
    return TRUSTED_PUBLIC_ORIGINS.has(url.origin) ? url.toString() : fallbackPath;
  } catch {
    return fallbackPath;
  }
}

function normalizePublicPayload(payload) {
  const submissionType = cleanText(payload.submission_type, 100) || 'lead';
  const highIntentTypes = new Set([
    'contact',
    'free_audit_request',
    'website_rebuild_intake',
    'ada_intake_form',
    'growth_conversation',
    'trial_signup',
    'hvac_funnel_lead',
    'service_location_inquiry',
    'case_study_inquiry',
    'community_partner_inquiry',
  ]);
  const highIntent = highIntentTypes.has(submissionType);
  const sourcePage = cleanText(payload.source_page || payload.detected_route, 500) || '/';
  const antiSpam = payload.anti_spam && typeof payload.anti_spam === 'object'
    ? payload.anti_spam
    : {};

  return {
    ...(payload.intake_request_id !== undefined ? { intake_request_id: payload.intake_request_id } : {}),
    submission_type: submissionType,
    offer_type: cleanText(payload.offer_type, 100),
    mapping_confidence: cleanText(payload.mapping_confidence, 50),
    mapping_notes: cleanText(payload.mapping_notes, 1000),
    source_system: 'website',
    source_page: sourcePage,
    source_url: trustedSourceUrl(payload.source_url, sourcePage),
    source_campaign: cleanText(payload.source_campaign, 300),
    name: cleanText(payload.name || payload.full_name, 200),
    business_name: cleanText(payload.business_name || payload.business, 300),
    email: cleanText(payload.email, 320).toLowerCase(),
    phone: cleanText(payload.phone, 100),
    website: cleanText(payload.website || payload.website_url, 1000),
    city: cleanText(payload.city, 200),
    state: cleanText(payload.state, 100),
    industry: cleanText(payload.industry, 200),
    notes: cleanText(payload.notes || payload.message, 4000),
    service_interest: cleanText(payload.service_interest, 100),
    service_used: cleanText(payload.service_used, 100),
    service_slug: cleanText(payload.service_slug, 100),
    selected_service: cleanText(payload.selected_service, 100),
    selected_package: cleanText(payload.selected_package, 100),
    package: cleanText(payload.package, 100),
    detected_route: cleanText(payload.detected_route, 500),
    detected_component: cleanText(payload.detected_component, 200),
    priority: highIntent ? 'high' : 'medium',
    is_high_intent: highIntent,
    skip_webhook: true,
    anti_spam: {
      honeypot: cleanText(antiSpam.honeypot || payload.honeypot, 200),
      form_started_at: Number(antiSpam.form_started_at || 0) || undefined,
    },
    raw_payload: sanitizeMetadata(payload.raw_payload) || {},
  };
}

Deno.serve(async (req) => {
  if (req.method !== 'POST') {
    return Response.json({ error: 'POST required' }, { status: 405 });
  }

  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me().catch(() => null);
    const trustedService = user?.role === 'admin' || user?.is_service === true;

    if (!trustedService && !isTrustedPublicOrigin(req)) {
      return Response.json({ error: 'Untrusted request origin' }, { status: 403 });
    }

    const contentLength = Number(req.headers.get('content-length') || 0);
    if (contentLength > 48000) {
      return Response.json({ error: 'Request is too large' }, { status: 413 });
    }

    const rawBody = await req.text();
    if (rawBody.length > 48000) {
      return Response.json({ error: 'Request is too large' }, { status: 413 });
    }

    let incoming;
    try {
      incoming = JSON.parse(rawBody || '{}');
    } catch {
      return Response.json({ error: 'Invalid request body' }, { status: 400 });
    }

    if (!incoming || Array.isArray(incoming) || typeof incoming !== 'object') {
      return Response.json({ error: 'Invalid request body' }, { status: 400 });
    }

    // Only the public site key is returned; the provider secret stays server-side.
    if (incoming.verification_config === true && Object.keys(incoming).length === 1) {
      return publicVerificationConfig('nta_unified_intake');
    }

    // Public status-only check: rate limit before any remote Core probes.
    // This has its own budget; checking readiness must not exhaust form submissions.
    if (incoming.connection_check === true && Object.keys(incoming).length === 1) {
      if (!trustedService) {
        const retryAfterSeconds = isConnectionCheckRateLimited(req);
        if (retryAfterSeconds) {
          return Response.json(
            { error: 'Connection status has been checked too often. Please try again shortly.', code: 'NTA_STATUS_RATE_LIMITED' },
            { status: 429, headers: { 'Retry-After': String(retryAfterSeconds), 'Cache-Control': 'no-store' } },
          );
        }
      }
      return publicCoreConnectionStatus();
    }

    if (!trustedService) {
      const retryAfterSeconds = isRateLimited(req);
      if (retryAfterSeconds) {
        return Response.json(
          { error: 'Too many requests. Please try again shortly.' },
          { status: 429, headers: { 'Retry-After': String(retryAfterSeconds) } },
        );
      }
    }

    if (!trustedService) {
      const verificationError = await verifyPublicRequest(req, incoming.verification_token, 'nta_unified_intake');
      if (verificationError) return verificationError;
    }

    // Legacy callers may omit the key. A supplied key must remain exact so a
    // malformed identity cannot silently become a new, unprotected request.
    if (Object.prototype.hasOwnProperty.call(incoming, 'intake_request_id') && (
      typeof incoming.intake_request_id !== 'string'
      || incoming.intake_request_id.length !== 36
      || !INTAKE_REQUEST_ID_PATTERN.test(incoming.intake_request_id)
    )) {
      return Response.json(PUBLIC_CORE_REJECTIONS[400], { status: 400 });
    }

    const payload = normalizePublicPayload(incoming);
    const elapsedMs = payload.anti_spam.form_started_at
      ? Date.now() - payload.anti_spam.form_started_at
      : null;

    if (
      payload.anti_spam.honeypot
      || (elapsedMs !== null && (elapsedMs < 1500 || elapsedMs > 24 * 60 * 60 * 1000))
    ) {
      return Response.json({ success: true, accepted: false });
    }

    if (!payload.email && !payload.phone) {
      return Response.json({ error: 'An email address or phone number is required.' }, { status: 400 });
    }
    if (payload.email && !isPlausibleEmail(payload.email)) {
      return Response.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }

    const office = createCoreClient();
    const response = await office.functions.invoke('ntaUnifiedIntake', payload);
    const data = response?.data ?? response;

    return Response.json(data);
  } catch (error) {
    const upstreamStatus = Number(error?.response?.status || 0);
    if (upstreamStatus === 401 || upstreamStatus === 403) {
      console.error('[NTA intake] Core connection rejected:', upstreamStatus);
      return Response.json({
        error: 'We could not save your request because our website connection is temporarily unavailable. Please call or text 641-420-8816.',
        code: 'NTA_CONNECTION_UNAVAILABLE',
      }, { status: 503 });
    }
    // Preserve only known, intentional visitor actions. Unknown Core errors
    // are connection failures, not public diagnostic or resource details.
    // Core's duplicate free-audit answers are written for visitors: pass the
    // exact, known messages through instead of the generic conflict text.
    const upstreamData = error?.response?.data;
    if (upstreamStatus === 409 && FREE_AUDIT_DUPLICATE_MESSAGES[upstreamData?.status]) {
      return Response.json({
        success: false,
        status: upstreamData.status,
        error: FREE_AUDIT_DUPLICATE_MESSAGES[upstreamData.status],
      }, { status: 409 });
    }
    if (upstreamStatus === 409 && error?.response?.data?.code === 'NTA_INTAKE_REQUEST_CONFLICT') {
      return Response.json({
        code: 'NTA_INTAKE_REQUEST_CONFLICT',
        error: PUBLIC_CORE_REJECTIONS[409].error,
      }, { status: 409 });
    }
    const safeRejection = PUBLIC_CORE_REJECTIONS[upstreamStatus];
    console.error('[public ntaUnifiedIntake] Office intake failed; upstream status:', upstreamStatus || 'unknown');
    if (safeRejection) {
      return Response.json(safeRejection, { status: upstreamStatus });
    }

    return Response.json({
      error: 'Unable to submit your request right now.',
      code: 'NTA_INTAKE_UNAVAILABLE',
    }, { status: 502 });
  }
});
