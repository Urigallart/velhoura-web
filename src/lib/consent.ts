import { CONSENT_KEY, CONSENT_MONTHS, LEGACY_NOTICE_KEY } from "@/data/legal";

/**
 * The visitor's cookie choice, kept in localStorage.
 *
 * Only one optional category exists: visit measurement (Vercel Web
 * Analytics). It stays off until the visitor accepts it. The choice expires
 * after CONSENT_MONTHS, so the banner asks again instead of relying on an
 * old answer forever.
 */
export type Consent = {
  analytics: boolean;
  /** ISO date of the decision. */
  date: string;
  v: 1;
};

const CHANGE_EVENT = "velhoura:consent";
const OPEN_EVENT = "velhoura:cookie-settings";

export function readConsent(): Consent | null {
  try {
    window.localStorage.removeItem(LEGACY_NOTICE_KEY);
    const raw = window.localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<Consent>;
    if (parsed.v !== 1 || typeof parsed.analytics !== "boolean" || !parsed.date) return null;
    const expires = new Date(parsed.date);
    expires.setMonth(expires.getMonth() + CONSENT_MONTHS);
    if (Number.isNaN(expires.getTime()) || expires < new Date()) return null;
    return parsed as Consent;
  } catch {
    // Storage blocked or corrupt value: treat as "not decided yet".
    return null;
  }
}

export function saveConsent(analytics: boolean): Consent {
  const consent: Consent = { analytics, date: new Date().toISOString(), v: 1 };
  try {
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify(consent));
  } catch {
    // Blocked storage: the choice still applies for this visit.
  }
  window.dispatchEvent(new CustomEvent<Consent>(CHANGE_EVENT, { detail: consent }));
  return consent;
}

export function onConsentChange(fn: (c: Consent) => void) {
  const handler = (e: Event) => fn((e as CustomEvent<Consent>).detail);
  window.addEventListener(CHANGE_EVENT, handler);
  return () => window.removeEventListener(CHANGE_EVENT, handler);
}

/** Reopens the cookie settings panel from anywhere (footer, cookie policy). */
export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function onOpenCookieSettings(fn: () => void) {
  window.addEventListener(OPEN_EVENT, fn);
  return () => window.removeEventListener(OPEN_EVENT, fn);
}
