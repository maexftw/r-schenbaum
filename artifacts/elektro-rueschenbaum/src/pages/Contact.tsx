import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeIn } from "@/components/ui/animations";
import {
  Phone, Mail, MapPin, Clock, CheckCircle2, Send, ChevronDown
} from "lucide-react";
import { SeoHead } from "@/components/seo/SeoHead";
import { Turnstile } from "@/components/Turnstile";
import { getElectricianSchema, getBreadcrumbSchema } from "@/lib/seo-schemas";

const GENERIC_ERROR = "Die Anfrage konnte gerade nicht gesendet werden. Bitte versuchen Sie es später erneut oder rufen Sie uns an: 02304 / 8499.";

const topics = [
  "Wallbox-Installation",
  "Photovoltaik & Energieberatung",
  "Intelligente Gebäudesteuerung (Smart Home)",
  "Alarmanlagen & Sicherheitstechnik",
  "E-Check & Prüfung",
  "Zähleranlage & Modernisierung",
  "Gewerbliche Elektroinstallation",
  "Sonstiges / Allgemeine Anfrage",
];

export function Contact() {
  const [form, setForm] = useState({
    name: "", email: "", phone: "", topic: "", message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending]     = useState(false);
  const [errors, setErrors]       = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState("");
  const [hp, setHp]               = useState(""); // Honeypot
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [tsReset, setTsReset]     = useState(0);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim())    e.name    = "Bitte geben Sie Ihren Namen ein.";
    if (!form.email.trim())   e.email   = "Bitte geben Sie Ihre E-Mail ein.";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Ungültige E-Mail-Adresse.";
    if (!form.topic)          e.topic   = "Bitte wählen Sie ein Anliegen.";
    if (!form.message.trim()) e.message = "Bitte beschreiben Sie Ihr Anliegen.";
    return e;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    const v = validate();
    if (Object.keys(v).length) { setErrors(v); return; }
    if (!turnstileToken) { setServerError("Die Sicherheitsprüfung läuft noch. Bitte einen Moment warten und erneut absenden."); return; }
    setSending(true);
    setServerError("");
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 20000);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, website: hp, "cf-turnstile-response": turnstileToken }),
        signal: ctrl.signal,
      });
      const data = await res.json().catch(() => null);
      if (res.status === 200 && data?.ok === true) setSubmitted(true);
      else setServerError(GENERIC_ERROR);
    } catch {
      setServerError(GENERIC_ERROR);
    } finally {
      clearTimeout(timer);
      setSending(false);
      setTurnstileToken(null);
      setTsReset(k => k + 1); // Token ist einmalig
    }
  };

  const field = (key: keyof typeof form, val: string) => {
    setForm(f => ({ ...f, [key]: val }));
    if (errors[key]) setErrors(e => { const n = { ...e }; delete n[key]; return n; });
  };

  const inputBase =
    "w-full bg-white border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-all duration-200 focus:ring-2 focus:ring-primary/30 focus:border-primary";

  return (
    <div className="flex flex-col min-h-screen bg-background pt-24">
      <SeoHead
        title="Kontakt & Meisterberatung Schwerte & Dortmund | Rüschenbaum"
        description="Kontaktieren Sie Elektrotechnik Rüschenbaum. Schnelle Beratung & Vor-Ort-Termine in Schwerte, Dortmund & Umgebung. Rufen Sie an: 02304 / 8499."
        canonicalPath="/kontakt"
        schema={[
          getElectricianSchema(),
          getBreadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Kontakt", url: "/kontakt" }
          ])
        ]}
      />


      {/* ── HERO BAND ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/6 via-background to-background border-b border-border py-16 md:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_50%,rgba(0,156,223,0.08),transparent_70%)] pointer-events-none" />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <FadeIn className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-semibold mb-5">
              <Mail className="w-4 h-4" /> Kostenlose Beratung
            </div>
            <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4 leading-tight">
              Ihr Projekt beginnt<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-sky-500">
                mit einer Nachricht.
              </span>
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Schildern Sie uns Ihr Anliegen — wir melden uns innerhalb von&nbsp;
              <strong className="text-foreground">24 Stunden</strong> mit einem
              konkreten Angebot.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ── MAIN CONTENT ── */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12 items-start">

            {/* ── FORM ── */}
            <div>
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-white border border-border rounded-3xl p-12 text-center"
                  >
                    <div className="w-20 h-20 rounded-full bg-green-50 border-2 border-green-200 flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 className="w-10 h-10 text-green-500" />
                    </div>
                    <h2 className="text-2xl font-heading font-bold mb-3">Nachricht gesendet!</h2>
                    <p className="text-muted-foreground leading-relaxed mb-8 max-w-sm mx-auto">
                      Vielen Dank, <strong>{form.name}</strong>. Wir melden uns innerhalb
                      von 24 Stunden bei Ihnen.
                    </p>
                    <button
                      onClick={() => { setForm({ name:"",email:"",phone:"",topic:"",message:"" }); setSubmitted(false); }}
                      className="inline-flex items-center gap-2 bg-primary text-white px-8 py-3 rounded-full font-semibold hover:-translate-y-0.5 transition-all shadow-[0_4px_16px_rgba(0,156,223,0.3)]"
                    >
                      Weitere Anfrage stellen
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white border border-border rounded-3xl p-8 md:p-10 space-y-6"
                  >
                    <h2 className="text-xl font-heading font-bold mb-2">Anfrage senden</h2>

                    {/* Topic */}
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-1.5">
                        Anliegen <span className="text-primary">*</span>
                      </label>
                      <div className="relative">
                        <select
                          value={form.topic}
                          onChange={e => field("topic", e.target.value)}
                          className={`${inputBase} appearance-none pr-10 ${errors.topic ? "border-red-400 focus:ring-red-400/30" : "border-border"}`}
                        >
                          <option value="">Bitte wählen …</option>
                          {topics.map(t => <option key={t} value={t}>{t}</option>)}
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                      </div>
                      {errors.topic && <p className="text-xs text-red-500 mt-1">{errors.topic}</p>}
                    </div>

                    {/* Name + Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-1.5">
                          Name <span className="text-primary">*</span>
                        </label>
                        <input
                          type="text"
                          placeholder="Max Mustermann"
                          value={form.name}
                          onChange={e => field("name", e.target.value)}
                          className={`${inputBase} ${errors.name ? "border-red-400 focus:ring-red-400/30" : "border-border"}`}
                        />
                        {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-1.5">
                          E-Mail <span className="text-primary">*</span>
                        </label>
                        <input
                          type="email"
                          placeholder="max@beispiel.de"
                          value={form.email}
                          onChange={e => field("email", e.target.value)}
                          className={`${inputBase} ${errors.email ? "border-red-400 focus:ring-red-400/30" : "border-border"}`}
                        />
                        {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                      </div>
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-1.5">
                        Telefon <span className="text-muted-foreground font-normal">(optional)</span>
                      </label>
                      <input
                        type="tel"
                        placeholder="0231 …"
                        value={form.phone}
                        onChange={e => field("phone", e.target.value)}
                        className={`${inputBase} border-border`}
                      />
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-1.5">
                        Ihre Nachricht <span className="text-primary">*</span>
                      </label>
                      <textarea
                        rows={5}
                        placeholder="Beschreiben Sie kurz Ihr Vorhaben — Standort, Wohnfläche, besondere Anforderungen …"
                        value={form.message}
                        onChange={e => field("message", e.target.value)}
                        className={`${inputBase} resize-none ${errors.message ? "border-red-400 focus:ring-red-400/30" : "border-border"}`}
                      />
                      {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message}</p>}
                    </div>

                    {/* Privacy note + Submit */}
                    {/* Honeypot — für Menschen unsichtbar */}
                    <input
                      type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true"
                      value={hp} onChange={e => setHp(e.target.value)}
                      className="absolute opacity-0 pointer-events-none h-0 w-0"
                    />

                    <Turnstile onToken={setTurnstileToken} resetKey={tsReset} />

                    {serverError && (
                      <p role="alert" className="text-sm text-red-500">{serverError}</p>
                    )}

                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-2">
                      <button
                        type="submit"
                        disabled={sending}
                        className="inline-flex items-center gap-2 bg-primary text-white px-8 py-3.5 rounded-full font-bold shadow-[0_4px_16px_rgba(0,156,223,0.3)] hover:shadow-[0_4px_24px_rgba(0,156,223,0.45)] hover:-translate-y-0.5 disabled:opacity-60 disabled:translate-y-0 transition-all"
                      >
                        {sending ? (
                          <>
                            <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                            Senden …
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4" /> Anfrage absenden
                          </>
                        )}
                      </button>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        Ihre Daten werden nur zur Bearbeitung Ihrer Anfrage verwendet.
                        Keine Weitergabe an Dritte.
                      </p>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>

            {/* ── SIDEBAR ── */}
            <FadeIn delay={0.1} className="space-y-5">

              {/* Contact card */}
              <div className="bg-white border border-border rounded-2xl p-6 space-y-5">
                <h3 className="font-heading font-bold text-lg mb-1">Direkter Kontakt</h3>

                <a
                  href="tel:023048499"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all shrink-0">
                    <Phone className="w-5 h-5 text-primary group-hover:text-white" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-0.5">Telefon</div>
                    <div className="font-heading font-bold text-foreground group-hover:text-primary transition-colors">
                      02304 / 8499
                    </div>
                  </div>
                </a>

                <a
                  href="mailto:info@elektro-rueschenbaum.de"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-all shrink-0">
                    <Mail className="w-5 h-5 text-primary group-hover:text-white" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-0.5">E-Mail</div>
                    <div className="font-heading font-bold text-sm text-foreground group-hover:text-primary transition-colors">
                      info@elektro-rueschenbaum.de
                    </div>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-0.5">Adresse & Einsatzgebiet</div>
                    <div className="font-medium text-sm text-foreground leading-snug">
                      Kreistr. 39 · 44267 Dortmund
                    </div>
                    <div className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
                      Dortmund · Schwerte · Lünen<br />
                      Castrop-Rauxel · Unna · Herne<br />
                      und weitere Umgebung
                    </div>
                  </div>
                </div>
              </div>

              {/* Hours card */}
              <div className="bg-white border border-border rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Clock className="w-4 h-4 text-primary" />
                  </div>
                  <h3 className="font-heading font-bold">Öffnungszeiten</h3>
                </div>
                <div className="space-y-2 text-sm">
                  {[
                    { day: "Montag – Freitag", time: "08:00 – 17:00 Uhr" },
                    { day: "Samstag",          time: "Nach Vereinbarung" },
                  ].map(({ day, time }) => (
                    <div key={day} className="flex justify-between items-center py-1.5 border-b border-border/50 last:border-0">
                      <span className="text-muted-foreground">{day}</span>
                      <span className="font-semibold text-foreground">{time}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Promise badge */}
              <div className="bg-primary rounded-2xl p-6 text-white">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 shrink-0 mt-0.5 opacity-90" />
                  <div>
                    <div className="font-heading font-bold mb-1">Antwort innerhalb von 24h</div>
                    <p className="text-blue-100 text-sm leading-relaxed">
                      Jede Anfrage wird persönlich bearbeitet — kein Bot, kein Callcenter.
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>

          </div>
        </div>
      </section>

      {/* ── GOOGLE MAPS ── */}
      <section className="pb-16 md:pb-20">
        <div className="container mx-auto px-4 md:px-6">
          <FadeIn>
            <div className="bg-white border border-border rounded-3xl overflow-hidden shadow-sm">
              <div className="flex items-center gap-3 px-6 py-4 border-b border-border">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <div className="font-heading font-bold text-sm">So finden Sie uns</div>
                  <div className="text-xs text-muted-foreground">Elektrotechnik Rüschenbaum · Dortmund</div>
                </div>
              </div>
              <iframe
                title="Elektrotechnik Rüschenbaum – Standort"
                src="https://www.google.com/maps?q=Elektrotechnik+Rüschenbaum+Dortmund&output=embed"
                width="100%"
                height="400"
                style={{ border: 0, display: "block" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
