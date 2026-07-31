import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, Cookie, Check, X, Settings } from "lucide-react";
import { Link } from "wouter";

export interface CookieConsent {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
  timestamp: string;
}

const CONSENT_KEY = "rueschenbaum_cookie_consent";

export function getStoredConsent(): CookieConsent | null {
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function saveConsent(consent: Omit<CookieConsent, "timestamp">) {
  const payload: CookieConsent = {
    ...consent,
    necessary: true,
    timestamp: new Date().toISOString(),
  };
  localStorage.setItem(CONSENT_KEY, JSON.stringify(payload));
  // Custom event to notify app components
  window.dispatchEvent(new CustomEvent("cookie_consent_updated", { detail: payload }));
}

export function CookieBanner() {
  const [isOpen, setIsOpen] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    const existing = getStoredConsent();
    if (!existing) {
      // Delay prompt slightly for better initial page render UX
      const timer = setTimeout(() => setIsOpen(true), 600);
      return () => clearTimeout(timer);
    }
  }, []);

  // Listen for manual trigger (e.g. from footer link)
  useEffect(() => {
    const handleReopen = () => {
      const existing = getStoredConsent();
      if (existing) {
        setAnalytics(existing.analytics);
        setMarketing(existing.marketing);
      }
      setShowDetails(true);
      setIsOpen(true);
    };
    window.addEventListener("open_cookie_settings", handleReopen);
    return () => window.removeEventListener("open_cookie_settings", handleReopen);
  }, []);

  const handleAcceptAll = () => {
    saveConsent({ necessary: true, analytics: true, marketing: true });
    setIsOpen(false);
  };

  const handleRejectAll = () => {
    saveConsent({ necessary: true, analytics: false, marketing: false });
    setIsOpen(false);
  };

  const handleSaveCustom = () => {
    saveConsent({ necessary: true, analytics, marketing });
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.96 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-xl bg-white border border-border rounded-3xl shadow-2xl overflow-hidden p-6 sm:p-8"
          role="dialog"
          aria-labelledby="cookie-dialog-title"
          aria-describedby="cookie-dialog-desc"
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                <Cookie className="w-5 h-5" />
              </div>
              <div>
                <h2 id="cookie-dialog-title" className="text-lg font-heading font-bold text-foreground leading-snug">
                  Privatsphäre &amp; Cookie-Einstellungen
                </h2>
                <p className="text-xs text-muted-foreground">DSGVO &amp; § 25 TDDDG Konform</p>
              </div>
            </div>
            <button
              onClick={handleRejectAll}
              aria-label="Schließen und nur notwendige Cookies erlauben"
              className="text-muted-foreground hover:text-foreground p-1 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Description */}
          <p id="cookie-dialog-desc" className="text-sm text-foreground/80 leading-relaxed mb-5">
            Wir nutzen essentielle Technologien zur Bereitstellung dieser Website. Zur kontinuierlichen Verbesserung und Marketingmessung (z.&nbsp;B. Google Analytics &amp; Meta Pixel) möchten wir optional Daten verarbeiten. Sie können Ihre Einwilligung jederzeit widerrufen.
          </p>

          {/* Detailed Categories Toggles */}
          {showDetails && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="space-y-3 mb-6 border-t border-b border-border py-4"
            >
              {/* Category 1: Essentiell */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-card/60 border border-border/60">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-foreground">Technisch Notwendig</span>
                    <span className="text-[10px] bg-primary/15 text-primary font-bold px-2 py-0.5 rounded-full">Immer aktiv</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">Erforderlich für Grundfunktionen und Navigation der Website.</p>
                </div>
                <input type="checkbox" checked disabled className="w-4 h-4 accent-primary rounded cursor-not-allowed" />
              </div>

              {/* Category 2: Analyse */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-card/60 border border-border/60">
                <div>
                  <span className="text-sm font-semibold text-foreground">Analyse &amp; Statistik</span>
                  <p className="text-xs text-muted-foreground mt-0.5">Hilft uns zu verstehen, wie Besucher mit der Seite interagieren (z.&nbsp;B. Google Analytics).</p>
                </div>
                <input
                  type="checkbox"
                  id="cookie-analytics-toggle"
                  checked={analytics}
                  onChange={(e) => setAnalytics(e.target.checked)}
                  className="w-4 h-4 accent-primary rounded cursor-pointer"
                />
              </div>

              {/* Category 3: Marketing */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-card/60 border border-border/60">
                <div>
                  <span className="text-sm font-semibold text-foreground">Marketing &amp; Social Media</span>
                  <p className="text-xs text-muted-foreground mt-0.5">Ermöglicht personalisierte Werbeanzeigen und Conversion-Tracking (z.&nbsp;B. Meta Pixel).</p>
                </div>
                <input
                  type="checkbox"
                  id="cookie-marketing-toggle"
                  checked={marketing}
                  onChange={(e) => setMarketing(e.target.checked)}
                  className="w-4 h-4 accent-primary rounded cursor-pointer"
                />
              </div>
            </motion.div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <button
              onClick={handleAcceptAll}
              className="flex-1 bg-primary text-white py-3 px-5 rounded-xl font-bold text-sm shadow-md hover:bg-primary/90 transition-all flex items-center justify-center gap-2"
            >
              <Check className="w-4 h-4" /> Alle akzeptieren
            </button>

            <button
              onClick={handleRejectAll}
              className="flex-1 bg-muted hover:bg-muted/80 text-foreground py-3 px-5 rounded-xl font-semibold text-sm transition-colors text-center"
            >
              Nur essenzielle
            </button>

            {showDetails ? (
              <button
                onClick={handleSaveCustom}
                className="bg-card border border-border hover:bg-muted text-foreground py-3 px-4 rounded-xl font-medium text-sm transition-colors"
              >
                Auswahl speichern
              </button>
            ) : (
              <button
                onClick={() => setShowDetails(true)}
                className="p-3 text-muted-foreground hover:text-foreground hover:bg-muted rounded-xl transition-colors flex items-center justify-center gap-1.5 text-xs font-semibold"
                aria-label="Einstellungen anpassen"
              >
                <Settings className="w-4 h-4" /> Anpassen
              </button>
            )}
          </div>

          {/* Footer Links */}
          <div className="mt-4 pt-3 border-t border-border/40 flex items-center justify-between text-xs text-muted-foreground">
            <div className="flex gap-4">
              <Link href="/impressum" onClick={() => setIsOpen(false)} className="hover:text-primary underline">Impressum</Link>
              <Link href="/datenschutz" onClick={() => setIsOpen(false)} className="hover:text-primary underline">Datenschutzerklärung</Link>
            </div>
            <span className="flex items-center gap-1"><Shield className="w-3.5 h-3.5 text-primary" /> SSL Verschlüsselt</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
