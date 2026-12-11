"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Analytics } from "@vercel/analytics/next";
import { useLocale } from "@/i18n/useLocale";
import { onConsentChange, onOpenCookieSettings, openCookieSettings, readConsent, saveConsent } from "@/lib/consent";

const copy = {
  es: {
    title: "Cookies",
    body: "No usamos cookies de publicidad ni de redes sociales. Con tu permiso, contamos las visitas de forma anónima para saber qué páginas funcionan mejor.",
    accept: "Aceptar",
    reject: "Rechazar",
    configure: "Configurar",
    policy: "Política de cookies",
    settingsTitle: "Configurar cookies",
    settingsBody: "Elige qué permites. Puedes cambiarlo cuando quieras desde «Configurar cookies», al pie de la web.",
    necessary: "Necesarias",
    necessaryNote: "Siempre activas",
    necessaryBody: "Guardan tu elección sobre las cookies. Sin ellas la web no podría recordar lo que has decidido.",
    analytics: "Medición de visitas",
    analyticsBody: "Vercel Web Analytics cuenta las páginas vistas de forma agregada. No instala cookies ni te sigue por otras webs.",
    save: "Guardar mi elección",
    rejectAll: "Rechazar todo",
    acceptAll: "Aceptar todo",
  },
  en: {
    title: "Cookies",
    body: "We use no advertising or social media cookies. With your permission, we count visits anonymously to see which pages work best.",
    accept: "Accept",
    reject: "Reject",
    configure: "Settings",
    policy: "Cookie policy",
    settingsTitle: "Cookie settings",
    settingsBody: "Choose what you allow. You can change it anytime from “Cookie settings” at the bottom of the site.",
    necessary: "Necessary",
    necessaryNote: "Always on",
    necessaryBody: "They store your cookie choice. Without them the site couldn't remember what you decided.",
    analytics: "Visit measurement",
    analyticsBody: "Vercel Web Analytics counts page views in aggregate. It sets no cookies and doesn't follow you across other sites.",
    save: "Save my choice",
    rejectAll: "Reject all",
    acceptAll: "Accept all",
  },
};

/**
 * Cookie consent banner (LSSI-CE art. 22.2, AEPD cookie guide).
 *
 * The only optional technology is visit measurement, and it is blocked until
 * the visitor accepts it: <Analytics /> is not even mounted before that.
 * "Reject" sits next to "Accept" with the same weight, the settings panel
 * starts with the optional toggle off, and the choice can be changed later
 * from the footer or the cookie policy. Withdrawing consent reloads the page
 * so the analytics script already running is dropped.
 */
export function CookieConsent() {
  const locale = useLocale();
  const t = copy[locale];
  const reduced = useReducedMotion();
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);

  const [analytics, setAnalytics] = useState(false);
  const analyticsOn = useRef(false);
  const [visible, setVisible] = useState(false);
  const [settings, setSettings] = useState(false);
  const [draft, setDraft] = useState(false);

  useEffect(() => {
    const stored = readConsent();
    if (stored) {
      analyticsOn.current = stored.analytics;
      // Reading storage after hydration is the point: the server can't know.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setAnalytics(stored.analytics);
      return;
    }
    // A beat after load, so it doesn't compete with the page's first frame.
    const id = window.setTimeout(() => setVisible(true), 1200);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(
    () =>
      onOpenCookieSettings(() => {
        setDraft(readConsent()?.analytics ?? false);
        setSettings(true);
        setVisible(true);
      }),
    [],
  );

  useEffect(
    () =>
      onConsentChange((c) => {
        if (analyticsOn.current && !c.analytics) window.location.reload();
        analyticsOn.current = c.analytics;
        setAnalytics(c.analytics);
      }),
    [],
  );

  // Lets the chat launcher step above the banner on narrow screens.
  useEffect(() => {
    const root = document.documentElement;
    if (visible) root.setAttribute("data-cookie-notice", "");
    else root.removeAttribute("data-cookie-notice");
    return () => root.removeAttribute("data-cookie-notice");
  }, [visible]);

  useEffect(() => {
    if (visible && settings) panelRef.current?.focus();
  }, [visible, settings]);

  // Its height, so the chat launcher can sit just above it on phones.
  useEffect(() => {
    const el = panelRef.current;
    if (!visible || !el) return;
    const root = document.documentElement;
    const ro = new ResizeObserver(() => root.style.setProperty("--cookie-notice-h", `${el.offsetHeight}px`));
    ro.observe(el);
    return () => {
      ro.disconnect();
      root.style.removeProperty("--cookie-notice-h");
    };
  }, [visible, settings]);

  function decide(value: boolean) {
    saveConsent(value);
    setVisible(false);
    setSettings(false);
  }

  const btn =
    "flex-1 rounded-full border border-line-strong bg-paper-raise px-4 py-2 text-[0.8125rem] font-medium text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-paper-raise";

  return (
    <>
      {analytics && <Analytics />}
      <AnimatePresence>
        {visible && (
          <motion.div
            ref={panelRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="false"
            aria-labelledby={titleId}
            onKeyDown={(e) => {
              if (e.key === "Escape" && settings && readConsent()) setVisible(false);
            }}
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="cookie-notice fixed inset-x-4 bottom-4 z-[90] mx-auto max-h-[calc(100dvh-2rem)] max-w-[440px] overflow-y-auto rounded-2xl border border-line bg-paper-raise p-5 shadow-[0_30px_70px_-30px_rgba(8,9,10,0.35)] outline-none sm:inset-x-auto sm:left-6 sm:bottom-6"
          >
            {!settings ? (
              <>
                <p id={titleId} className="text-[0.9375rem] font-medium text-ink">
                  {t.title}
                </p>
                <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-ink-soft">{t.body}</p>
                <div className="mt-4 flex gap-2">
                  <button type="button" onClick={() => decide(false)} className={btn}>
                    {t.reject}
                  </button>
                  <button type="button" onClick={() => decide(true)} className={btn}>
                    {t.accept}
                  </button>
                </div>
                <div className="mt-3 flex items-center justify-between gap-4 text-[0.8125rem]">
                  <button
                    type="button"
                    onClick={() => {
                      setDraft(false);
                      setSettings(true);
                    }}
                    className="text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:text-ember hover:decoration-ember"
                  >
                    {t.configure}
                  </button>
                  <Link
                    href="/legal/cookies"
                    className="text-ink-soft underline decoration-line-strong underline-offset-4 transition-colors hover:text-ember hover:decoration-ember"
                  >
                    {t.policy}
                  </Link>
                </div>
              </>
            ) : (
              <>
                <p id={titleId} className="text-[0.9375rem] font-medium text-ink">
                  {t.settingsTitle}
                </p>
                <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-ink-soft">{t.settingsBody}</p>

                <div className="mt-4 divide-y divide-line rounded-xl border border-line">
                  <div className="p-3.5">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-[0.8125rem] font-medium text-ink">{t.necessary}</p>
                      <span className="text-xs text-ink-mute">{t.necessaryNote}</span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-ink-soft">{t.necessaryBody}</p>
                  </div>
                  <label className="block cursor-pointer p-3.5">
                    <span className="flex items-center justify-between gap-3">
                      <span className="text-[0.8125rem] font-medium text-ink">{t.analytics}</span>
                      <input
                        type="checkbox"
                        role="switch"
                        checked={draft}
                        onChange={(e) => setDraft(e.target.checked)}
                        className="peer sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className="relative h-5 w-9 shrink-0 rounded-full bg-line-strong transition-colors peer-checked:bg-ember peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ember after:absolute after:top-0.5 after:left-0.5 after:size-4 after:rounded-full after:bg-white after:shadow after:transition-transform peer-checked:after:translate-x-4"
                      />
                    </span>
                    <span className="mt-1 block text-xs leading-relaxed text-ink-soft">{t.analyticsBody}</span>
                  </label>
                </div>

                <div className="mt-4 flex gap-2">
                  <button type="button" onClick={() => decide(false)} className={btn}>
                    {t.rejectAll}
                  </button>
                  <button type="button" onClick={() => decide(true)} className={btn}>
                    {t.acceptAll}
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => decide(draft)}
                  className="mt-2 w-full rounded-full bg-ink px-4 py-2 text-[0.8125rem] font-medium text-paper-raise transition-colors duration-300 hover:bg-ember"
                >
                  {t.save}
                </button>
                <p className="mt-3 text-center text-[0.8125rem]">
                  <Link
                    href="/legal/cookies"
                    className="text-ink-soft underline decoration-line-strong underline-offset-4 transition-colors hover:text-ember hover:decoration-ember"
                  >
                    {t.policy}
                  </Link>
                </p>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/** "Configurar cookies" — reopens the panel. Used in the footer and the policy. */
export function CookieSettingsButton({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={openCookieSettings}
      className={className}
    >
      {children}
    </button>
  );
}
