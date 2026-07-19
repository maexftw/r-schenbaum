import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence, useInView } from "framer-motion";
import { FadeIn } from "@/components/ui/animations";
import {
  Phone, CheckCircle, Home, Shield, Wrench, GraduationCap, Gift, Coffee,
  ArrowRight, ChevronDown, Send, Clock, MessageSquare, Star, Users,
  Zap, UserPlus, MapPin,
} from "lucide-react";

/* ─── SEO helpers ──────────────────────────────────────────────────────── */
const JOB_POSTING_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "JobPosting",
  title: "Elektroniker/in für Energie- und Gebäudetechnik (m/w/d)",
  description:
    "Elektrotechniker gesucht in Dortmund. Familienbetrieb seit 1974, keine Montagetätigkeit, regionale Baustellen. Schwerpunkte: Photovoltaik, Wallboxen, Zählerschrank-Modernisierung.",
  datePosted: "2025-01-01",
  employmentType: "FULL_TIME",
  hiringOrganization: {
    "@type": "Organization",
    name: "Elektrotechnik Rüschenbaum",
    sameAs: "https://www.elektro-rueschenbaum.de",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dortmund",
      addressRegion: "NRW",
      addressCountry: "DE",
    },
  },
  jobLocation: {
    "@type": "Place",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dortmund",
      addressRegion: "NRW",
      addressCountry: "DE",
    },
  },
  occupationalCategory: "47-2111.00",
  validThrough: "2025-12-31",
});

/* ─── Counter ──────────────────────────────────────────────────────────── */
function Counter({ to, suffix = "", label }: { to: number; suffix?: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let cur = 0;
    const inc = to / 60;
    const id = setInterval(() => {
      cur += inc;
      if (cur >= to) { setVal(to); clearInterval(id); }
      else setVal(Math.floor(cur));
    }, 1400 / 60);
    return () => clearInterval(id);
  }, [inView, to]);
  return (
    <div ref={ref} className="flex flex-col items-center">
      <span className="text-5xl md:text-6xl font-heading font-bold text-white">{val}{suffix}</span>
      <span className="text-white/60 text-sm mt-1 text-center">{label}</span>
    </div>
  );
}

/* ─── Benefit tile ─────────────────────────────────────────────────────── */
function BenefitTile({ icon: Icon, title, desc, accent }: {
  icon: React.ElementType; title: string; desc: string; accent: string;
}) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      transition={{ duration: 0.22 }}
      className="relative bg-white border border-gray-100 rounded-3xl p-7 shadow-sm hover:shadow-xl hover:border-[#009CDF]/30 transition-all duration-300 overflow-hidden h-full flex flex-col"
    >
      <div className={`absolute top-0 left-0 w-full h-1 ${accent}`} />
      <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5" style={{ background: "rgba(0,156,223,0.08)" }}>
        <Icon className="w-7 h-7 text-[#009CDF]" />
      </div>
      <h3 className="font-heading font-bold text-gray-900 text-lg mb-2">{title}</h3>
      <p className="text-gray-500 text-sm leading-relaxed flex-1">{desc}</p>
    </motion.div>
  );
}

/* ─── FAQ accordion item ───────────────────────────────────────────────── */
function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-gray-200 rounded-2xl overflow-hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between px-6 py-5 text-left font-semibold text-gray-800 hover:text-[#009CDF] transition-colors"
      >
        <span>{q}</span>
        <ChevronDown className={`w-5 h-5 shrink-0 text-[#009CDF] transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-5 text-gray-600 leading-relaxed">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ─── Input / Textarea shared style ────────────────────────────────────── */
const fieldCls = "w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#009CDF]/40 focus:border-[#009CDF] transition-all";

/* ─── Main page ────────────────────────────────────────────────────────── */
export function Careers() {
  const heroRef  = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY       = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  /* Form state */
  const [fields,    setFields]    = useState({ name: "", phone: "", qual: "", message: "", datenschutz: false, website: "" });
  const [errors,    setErrors]    = useState<Record<string, string>>({});
  const [formState, setFormState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [fileName,  setFileName]  = useState<string>("");

  /* SEO */
  useEffect(() => {
    document.title = "Elektriker Jobs Dortmund | Elektrotechnik Rüschenbaum";
    let meta = document.querySelector<HTMLMetaElement>("meta[name='description']");
    if (!meta) { meta = document.createElement("meta"); meta.name = "description"; document.head.appendChild(meta); }
    meta.content = "Elektroniker/in für Energie- und Gebäudetechnik (m/w/d) in Dortmund gesucht. Familienbetrieb seit 1974, keine Montage, Photovoltaik & Wallbox. Jetzt in 60 Sek. bewerben.";
    // JSON-LD JobPosting
    const id = "jobposting-ld";
    if (!document.getElementById(id)) {
      const s = document.createElement("script"); s.id = id; s.type = "application/ld+json";
      s.text = JOB_POSTING_LD; document.head.appendChild(s);
    }
    return () => {
      document.title = "Elektrotechnik Rüschenbaum";
      document.getElementById(id)?.remove();
    };
  }, []);

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const validate = () => {
    const e: Record<string, string> = {};
    if (!fields.name.trim())  e.name  = "Bitte gib deinen Namen ein.";
    if (!fields.phone.trim()) e.phone = "Bitte gib deine Handynummer ein.";
    if (!fields.datenschutz)  e.datenschutz = "Bitte stimme der Datenschutzerklärung zu.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    // Honeypot — silently discard bots
    if (fields.website) { setFormState("success"); return; }
    setFormState("loading");
    try {
      const res = await fetch("/api/bewerbung", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fields.name,
          phone: fields.phone,
          qual: fields.qual,
          message: fields.message,
          cv: fileName || null,
        }),
      });
      setFormState(res.ok ? "success" : "error");
    } catch {
      setFormState("error");
    }
  };

  const setField = (k: string, v: string | boolean) =>
    setFields((f) => ({ ...f, [k]: v }));

  /* ── Render ─────────────────────────────────────────────────────────── */
  return (
    <>
      {/* Sticky mobile CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden px-4 pb-4 pt-2 bg-gradient-to-t from-white/95 to-transparent pointer-events-none">
        <button
          onClick={() => scrollTo("bewerbungsformular")}
          className="pointer-events-auto w-full flex items-center justify-center gap-2 bg-[#009CDF] text-white py-4 rounded-2xl font-bold text-base shadow-[0_4px_24px_rgba(0,156,223,0.4)]"
        >
          <Send className="w-4 h-4" />
          In 60 Sek. bewerben
        </button>
      </div>

      <div className="flex flex-col min-h-screen bg-gray-50">

        {/* ── 1. HERO ───────────────────────────────────────────────────── */}
        <section ref={heroRef} className="relative min-h-[92vh] flex items-end overflow-hidden">
          <motion.div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: "url('/img-zaehler.jpg')", y: heroY }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#04111f] via-[#04111f]/70 to-[#04111f]/20" />
          <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-[#009CDF]/15 to-transparent" />

          <motion.div style={{ opacity: heroOpacity }} className="relative z-10 w-full container mx-auto px-4 md:px-6 pb-20 pt-32">
            <div className="max-w-3xl">
              <FadeIn>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#009CDF]/40 bg-[#009CDF]/15 text-[#00c6ff] text-sm font-semibold mb-6 backdrop-blur-sm">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00c6ff] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00c6ff]" />
                  </span>
                  Wir melden uns innerhalb von 48 Stunden.
                </div>
              </FadeIn>

              <FadeIn delay={0.1}>
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-heading font-bold text-white leading-[1.08] mb-6">
                  Elektriker (m/w/d) in Dortmund –<br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#009CDF] to-[#00c6ff]">
                    Feierabend zu Hause statt Montage.
                  </span>
                </h1>
              </FadeIn>

              <FadeIn delay={0.2}>
                <p className="text-white/70 text-xl leading-relaxed mb-10 max-w-2xl">
                  Zukunftstechnik (PV, Wallbox, Zählerschränke) beim Meisterbetrieb mit über 50 Jahren Geschichte.
                </p>
              </FadeIn>

              <FadeIn delay={0.3}>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={() => scrollTo("bewerbungsformular")}
                    className="flex items-center justify-center gap-2 bg-[#009CDF] text-white px-9 py-4 rounded-full font-bold text-lg shadow-[0_0_32px_rgba(0,156,223,0.45)] hover:shadow-[0_0_48px_rgba(0,156,223,0.65)] hover:-translate-y-0.5 transition-all duration-300"
                  >
                    <Send className="w-5 h-5" />
                    In 60 Sekunden bewerben
                  </button>
                  <button
                    onClick={() => scrollTo("team")}
                    className="flex items-center justify-center gap-2 border border-white/25 text-white/85 hover:text-white hover:border-white/50 px-9 py-4 rounded-full font-bold text-lg transition-all duration-300 backdrop-blur-sm"
                  >
                    <Users className="w-5 h-5" />
                    Team kennenlernen
                  </button>
                </div>
              </FadeIn>
            </div>

            <FadeIn delay={0.5}>
              <div className="mt-16 pt-10 border-t border-white/15 inline-flex">
                <Counter to={50} suffix="+" label="Jahre Erfahrung" />
              </div>
            </FadeIn>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }}
            className="absolute bottom-6 right-8 z-10 flex flex-col items-center gap-1 text-white/30 text-xs"
          >
            <motion.div animate={{ y: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}>
              <ChevronDown className="w-5 h-5" />
            </motion.div>
          </motion.div>
        </section>

        {/* ── 2. BENEFITS ───────────────────────────────────────────────── */}
        <section className="py-24 bg-white border-b border-gray-100">
          <div className="container mx-auto px-4 md:px-6">
            <FadeIn className="text-center mb-14">
              <p className="text-[#009CDF] font-semibold text-sm uppercase tracking-widest mb-3">Was wir bieten</p>
              <h2 className="text-3xl md:text-5xl font-heading font-bold text-gray-900 mb-4">Warum Rüschenbaum?</h2>
              <p className="text-gray-500 text-lg max-w-2xl mx-auto">
                Kein Papierkram-Versprechen — sondern das, was du am ersten Tag spürst.
              </p>
            </FadeIn>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                { icon: Home,          accent: "bg-gradient-to-r from-[#009CDF] to-[#00c6ff]",     title: "Feierabend zu Hause",          desc: "Regionale Baustellen in Dortmund und Umgebung — keine Montagetätigkeit quer durch Deutschland. Abends schläfst du in deinem eigenen Bett." },
                { icon: Shield,        accent: "bg-gradient-to-r from-cyan-400 to-sky-400",          title: "Betriebliche Altersvorsorge",   desc: "Wir unterstützen dich beim Aufbau deiner Altersvorsorge mit einem Arbeitgeberzuschuss." },
                { icon: Wrench,        accent: "bg-gradient-to-r from-amber-400 to-orange-400",      title: "Top-Werkzeug & Ausstattung",    desc: "Modernes Akku-System, hochwertige Marken-Arbeitskleidung und gut ausgestattete Firmenwagen — du arbeitest mit dem besten Equipment." },
                { icon: GraduationCap, accent: "bg-gradient-to-r from-violet-400 to-purple-400",     title: "Weiterbildung mit Ansage",      desc: "Herstellerschulungen mit Zertifikat für Wechselrichter, Speicher und Wallboxen. Du arbeitest an Zukunftstechnik — nicht nur an Altbau-Elektrik." },
                { icon: Gift,          accent: "bg-gradient-to-r from-rose-400 to-pink-400",         title: "Geburtstag frei",              desc: "Dein Geburtstag ist bei uns arbeitsfrei. Einfach so — weil er dir gehört." },
                { icon: Coffee,        accent: "bg-gradient-to-r from-emerald-400 to-teal-400",      title: "Freie Getränke",               desc: "Kaffee, Wasser und Kaltgetränke gehen aufs Haus. Jeden Tag, ohne Wenn und Aber." },
              ].map((b, i) => (
                <FadeIn key={i} delay={i * 0.07} className="h-full">
                  <BenefitTile {...b} />
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* ── 3. SO ARBEITEN WIR ────────────────────────────────────────── */}
        <section className="py-24 bg-gray-50 border-b border-gray-100">
          <div className="container mx-auto px-4 md:px-6">
            <FadeIn className="text-center mb-14">
              <p className="text-[#009CDF] font-semibold text-sm uppercase tracking-widest mb-3">Einblick</p>
              <h2 className="text-3xl md:text-5xl font-heading font-bold text-gray-900 mb-4">So arbeiten wir.</h2>
              <p className="text-gray-500 text-lg max-w-2xl mx-auto">
                Konkret statt floskelhaft — was dich bei uns erwartet.
              </p>
            </FadeIn>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              {/* Culture points */}
              <div className="space-y-6">
                {[
                  { title: "Familiärer Betrieb, kurze Wege", text: "Der Chef ist selbst auf den Baustellen ansprechbar. Entscheidungen fallen schnell — kein Konzernprozess, der dich bremst." },
                  { title: "Transparenz & offenes Ohr",       text: "Regelmäßige kurze Team-Runden. Probleme werden direkt angesprochen und gelöst — nicht weitergereicht." },
                  { title: "Was wir machen",                  text: "Elektroinstallationen & Reparaturen, Kundendienst, Photovoltaikanlagen, Wallboxen — das klassische Handwerk trifft auf Zukunftstechnik." },
                ].map((item, i) => (
                  <FadeIn key={i} delay={i * 0.1}>
                    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex gap-5">
                      <div className="w-10 h-10 rounded-xl bg-[#009CDF]/10 flex items-center justify-center shrink-0 mt-0.5">
                        <CheckCircle className="w-5 h-5 text-[#009CDF]" />
                      </div>
                      <div>
                        <h3 className="font-heading font-bold text-gray-900 mb-1">{item.title}</h3>
                        <p className="text-gray-500 text-sm leading-relaxed">{item.text}</p>
                      </div>
                    </div>
                  </FadeIn>
                ))}
              </div>

              {/* Day timeline */}
              <FadeIn delay={0.2}>
                <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8">
                  <p className="text-[#009CDF] font-semibold text-xs uppercase tracking-widest mb-6">Ein typischer Tag bei uns</p>
                  <div className="space-y-0">
                    {[
                      { time: "7:30",  label: "Treffen am Betrieb",  desc: "Materialausgabe, kurze Besprechung des Tages." },
                      { time: "8:00",  label: "Fahrt zur Baustelle", desc: "Regional — Dortmund und Umgebung. Kein Hotelzimmer." },
                      { time: "16:15", label: "Feierabend",          desc: "Danach bist du zu Hause — nicht im Hotel." },
                    ].map((step, i, arr) => (
                      <div key={i} className="flex gap-5">
                        <div className="flex flex-col items-center">
                          <div className="w-10 h-10 rounded-full bg-[#009CDF] flex items-center justify-center shrink-0 z-10">
                            <Clock className="w-4 h-4 text-white" />
                          </div>
                          {i < arr.length - 1 && <div className="w-0.5 bg-[#009CDF]/20 flex-1 my-1" />}
                        </div>
                        <div className={`pb-6 ${i === arr.length - 1 ? "" : ""}`}>
                          <div className="text-xs font-bold text-[#009CDF] mb-0.5">{step.time} Uhr</div>
                          <div className="font-semibold text-gray-900 text-sm">{step.label}</div>
                          <div className="text-gray-500 text-xs mt-0.5 leading-relaxed">{step.desc}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* ── 3b. OFFENE STELLEN ────────────────────────────────────────── */}
        <section id="team" className="py-24 bg-white border-b border-gray-100">
          <div className="container mx-auto px-4 md:px-6">
            <FadeIn className="text-center mb-14">
              <p className="text-[#009CDF] font-semibold text-sm uppercase tracking-widest mb-3">Offene Stellen</p>
              <h2 className="text-3xl md:text-5xl font-heading font-bold text-gray-900 mb-4">Dein Platz bei uns.</h2>
              <p className="text-gray-500 text-lg max-w-2xl mx-auto">
                Drei Einstiegswege — vom Azubi bis zur Fachkraft.
              </p>
            </FadeIn>

            {/* Elektriker — full width */}
            <FadeIn delay={0.05} className="mb-5">
              <div className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-lg hover:border-[#009CDF]/30 transition-all duration-300">
                <div className="h-1.5 bg-gradient-to-r from-[#009CDF] to-[#00c6ff]" />
                <div className="p-7 md:p-8">
                  <div className="flex flex-col md:flex-row md:items-start gap-6">
                    <div className="flex items-start gap-4 flex-1">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#009CDF] to-[#00c6ff] flex items-center justify-center shrink-0">
                        <Zap className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <span className="inline-flex items-center text-xs font-bold px-2.5 py-1 rounded-full mb-2 bg-[#009CDF]/10 text-[#009CDF]">
                          Sofort gesucht
                        </span>
                        <h3 className="font-heading font-bold text-gray-900 text-xl leading-snug mb-1">Elektriker / Elektrotechniker (m/w/d)</h3>
                        <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-4">
                          <MapPin className="w-3.5 h-3.5" /> Dortmund &amp; Umgebung · Vollzeit · unbefristet
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2">
                          {[
                            "Abgeschlossene Ausbildung im Elektrobereich",
                            "Gebäude-Elektroinstallation Neu- und Altbau",
                            "Photovoltaik, Wallboxen & Ladetechnik",
                            "Kundendienst & Reparaturen",
                            "Führerschein Klasse B",
                            "Übertarifliche Vergütung + Firmenfahrzeug",
                          ].map((p, j) => (
                            <div key={j} className="flex items-start gap-2 text-gray-600 text-sm">
                              <CheckCircle className="w-4 h-4 text-[#009CDF] shrink-0 mt-0.5" />
                              {p}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => scrollTo("bewerbungsformular")}
                      className="shrink-0 flex items-center justify-center gap-2 bg-gray-900 hover:bg-[#009CDF] text-white px-7 py-3.5 rounded-xl font-bold text-sm transition-all duration-300 md:self-center"
                    >
                      Bewerben <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Quereinsteiger + Helfer — full width */}
            <FadeIn delay={0.1} className="mb-5">
              <div className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-lg hover:border-[#009CDF]/30 transition-all duration-300">
                <div className="h-1.5 bg-gradient-to-r from-violet-500 to-purple-500" />
                <div className="p-7 md:p-8">
                  <div className="flex flex-col md:flex-row md:items-start gap-6">
                    <div className="flex items-start gap-4 flex-1">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center shrink-0">
                        <UserPlus className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-heading font-bold text-gray-900 text-xl leading-snug mb-1">Quereinsteiger & Elektrohelfer (m/w/d)</h3>
                        <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-4">
                          <MapPin className="w-3.5 h-3.5" /> Dortmund &amp; Umgebung · Vollzeit · unbefristet
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2">
                          {[
                            "Kein Elektro-Vorwissen nötig",
                            "Handwerkliches Geschick & Lernbereitschaft",
                            "Unterstützung der Fachkräfte auf der Baustelle",
                            "Einarbeitung garantiert — wir zeigen dir alles",
                            "Technisches Interesse",
                            "Faire Bezahlung von Anfang an",
                          ].map((p, j) => (
                            <div key={j} className="flex items-start gap-2 text-gray-600 text-sm">
                              <CheckCircle className="w-4 h-4 text-violet-500 shrink-0 mt-0.5" />
                              {p}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => scrollTo("bewerbungsformular")}
                      className="shrink-0 flex items-center justify-center gap-2 bg-gray-900 hover:bg-violet-600 text-white px-7 py-3.5 rounded-xl font-bold text-sm transition-all duration-300 md:self-center"
                    >
                      Bewerben <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Azubi — dark card */}
            <FadeIn delay={0.15}>
              <div className="bg-gradient-to-br from-[#04111f] to-[#0a2d4a] rounded-3xl overflow-hidden shadow-xl">
                <div className="h-1.5 bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-400" />
                <div className="p-7 md:p-10">
                  <div className="flex flex-col lg:flex-row lg:items-start gap-8">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-5">
                        <div className="w-12 h-12 rounded-2xl bg-emerald-500 flex items-center justify-center shrink-0">
                          <GraduationCap className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <span className="inline-flex items-center text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 mb-1">
                            Ausbildungsplatz
                          </span>
                          <h3 className="font-heading font-bold text-white text-xl leading-snug">
                            Azubi Elektroniker Energie- &amp; Gebäudetechnik (m/w/d)
                          </h3>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-white/40 mb-6">
                        <MapPin className="w-3.5 h-3.5" /> Dortmund · Ausbildung · 3,5 Jahre ·
                        <span className="text-emerald-400 font-bold ml-1">Start 01.08.2027</span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 mb-8">
                        {[
                          "Hauptschul- oder Realschulabschluss",
                          "Interesse an Elektrotechnik & Handwerk",
                          "Von Anfang an auf echten Baustellen dabei",
                          "PV-Anlagen, Wallboxen, Smart Home lernen",
                          "Tarifliche Ausbildungsvergütung",
                          "Sehr gute Übernahmechancen nach Abschluss",
                        ].map((p, j) => (
                          <div key={j} className="flex items-start gap-2.5 text-white/75 text-sm">
                            <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                            {p}
                          </div>
                        ))}
                      </div>
                      <div className="flex flex-col sm:flex-row gap-3">
                        <button
                          onClick={() => scrollTo("bewerbungsformular")}
                          className="flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-white px-8 py-3.5 rounded-xl font-bold text-sm transition-all duration-300"
                        >
                          <Send className="w-4 h-4" />
                          Jetzt bewerben
                        </button>
                        <a
                          href="/karriere/ausbildung"
                          className="flex items-center justify-center gap-2 border border-white/20 text-white/75 hover:text-white hover:border-white/40 px-8 py-3.5 rounded-xl font-bold text-sm transition-all duration-300"
                        >
                          Alle Infos zur Ausbildung <ArrowRight className="w-4 h-4" />
                        </a>
                      </div>
                    </div>

                    {/* Info tiles */}
                    <div className="grid grid-cols-2 lg:grid-cols-1 gap-3 lg:w-52 shrink-0">
                      {[
                        { label: "Ausbildungsstart", value: "01.08.2027" },
                        { label: "Dauer",            value: "3,5 Jahre" },
                        { label: "Berufsschule",     value: "Dortmund" },
                        { label: "Übernahme",        value: "Sehr gut" },
                      ].map(({ label, value }) => (
                        <div key={label} className="bg-white/8 border border-white/10 rounded-2xl px-4 py-3 backdrop-blur-sm">
                          <div className="text-white/45 text-xs mb-0.5">{label}</div>
                          <div className="font-heading font-bold text-white text-sm">{value}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* ── 4. CHEF-STATEMENT ─────────────────────────────────────────── */}
        <section className="py-24 bg-gray-50 border-b border-gray-100">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

              <FadeIn direction="left">
                <div className="relative">
                  <div className="aspect-[3/4] max-w-sm rounded-3xl overflow-hidden shadow-2xl mx-auto lg:mx-0">
                    {/* Foto: Michael Giesenkirchen */}
                    <img
                      src="/img-team-michael.webp"
                      alt="Inhaber Michael Giesenkirchen — Elektrotechnik Rüschenbaum"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-5 -right-4 lg:-right-8 bg-[#009CDF] rounded-2xl shadow-xl px-5 py-3">
                    <div className="text-white font-heading font-bold text-sm leading-tight">Michael Giesenkirchen</div>
                    <div className="text-white/75 text-xs">Inhaber & Meister</div>
                  </div>
                </div>
              </FadeIn>

              <FadeIn direction="right" delay={0.15}>
                <p className="text-[#009CDF] font-semibold text-sm uppercase tracking-widest mb-4">Vom Chef persönlich</p>
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-8 leading-tight">
                  Warum unser Betrieb<br />seit über 50 Jahren läuft.
                </h2>
                <blockquote className="border-l-4 border-[#009CDF] pl-6 space-y-4 text-gray-700 text-lg leading-relaxed italic">
                  <p>
                    „Ich habe diesen Betrieb übernommen, weil mir wichtig ist, was hier seit 1974 gewachsen ist: dass gute Arbeit und ein gutes Miteinander keine Gegensätze sind. Daran ändere ich nichts."
                  </p>
                  <p>
                    „Ich suche keine Leute, die einfach ihre Stunden ableisten. Ich suche jemanden, der mit anpackt,
                    der mitdenkt und dem seine Arbeit etwas bedeutet."
                  </p>
                  <p>
                    „Bei uns weißt du, mit wem du arbeitest. Du kannst mich jederzeit ansprechen — auf der Baustelle,
                    am Telefon oder bei einem Kaffee im Büro."
                  </p>
                </blockquote>
                <div className="mt-8">
                  <button
                    onClick={() => scrollTo("bewerbungsformular")}
                    className="flex items-center gap-2 bg-[#009CDF] text-white px-8 py-4 rounded-full font-bold shadow-[0_0_24px_rgba(0,156,223,0.3)] hover:shadow-[0_0_36px_rgba(0,156,223,0.5)] hover:-translate-y-0.5 transition-all duration-300"
                  >
                    <Send className="w-5 h-5" />
                    Jetzt bewerben
                  </button>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* ── 6. ABLAUF DER BEWERBUNG ───────────────────────────────────── */}
        <section className="py-24 bg-white border-b border-gray-100">
          <div className="container mx-auto px-4 md:px-6 max-w-4xl">

            <FadeIn className="text-center mb-16">
              <p className="text-[#009CDF] font-semibold text-sm uppercase tracking-widest mb-3">Bewerbungsprozess</p>
              <h2 className="text-3xl md:text-5xl font-heading font-bold text-gray-900 mb-4">So läuft es ab.</h2>
              <p className="text-gray-500 text-lg">Vier Schritte — kein Papierkram, keine lange Wartezeit.</p>
            </FadeIn>

            <div className="space-y-4">
              {([
                {
                  icon: Send,
                  title: "In 60 Sekunden bewerben",
                  desc: "Nur Name und Handynummer — kein Anschreiben, kein Konto, kein Pflicht-Upload. Formular unten ausfüllen, abschicken, fertig.",
                  badge: "60 Sek.",
                  bg: "bg-[#009CDF]",
                },
                {
                  icon: Phone,
                  title: "Wir rufen dich an",
                  desc: "Michael meldet sich persönlich — innerhalb von 48 Stunden. Kurzes Gespräch, keine Prüfung, einfach kennenlernen.",
                  badge: "innerhalb 48 Std.",
                  bg: "bg-[#04111f]",
                },
                {
                  icon: MessageSquare,
                  title: "Kennenlerntag",
                  desc: "Du kommst einen Tag zu uns auf die Baustelle, schaust dir an wie wir arbeiten — ohne Erwartungsdruck.",
                  badge: "1 Tag",
                  bg: "bg-[#009CDF]",
                },
                {
                  icon: CheckCircle,
                  title: "Probetag & Entscheidung",
                  desc: "Ein Arbeitstag bei uns — danach entscheiden wir beide gemeinsam. Kein Druck auf beiden Seiten.",
                  badge: "1 Tag",
                  bg: "bg-[#04111f]",
                },
              ] as const).map((s, i) => (
                <FadeIn key={i} delay={i * 0.1}>
                  <motion.div
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2 }}
                    className="flex rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300"
                  >
                    {/* Left panel — colored block */}
                    <div className={`${s.bg} w-24 md:w-36 shrink-0 flex flex-col items-center justify-center gap-3 py-8 px-4`}>
                      <span className="text-4xl md:text-6xl font-heading font-black text-white/20 leading-none select-none">
                        {i + 1}
                      </span>
                      <div className="w-9 h-9 md:w-11 md:h-11 rounded-xl bg-white/15 flex items-center justify-center">
                        <s.icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
                      </div>
                    </div>

                    {/* Right panel — content */}
                    <div className="flex-1 bg-white px-6 md:px-8 py-6 flex items-center justify-between gap-4">
                      <div>
                        <h3 className="font-heading font-bold text-gray-900 text-lg md:text-xl mb-1.5">
                          {s.title}
                        </h3>
                        <p className="text-gray-500 text-sm leading-relaxed max-w-lg">{s.desc}</p>
                      </div>
                      <span className="shrink-0 hidden sm:flex items-center justify-center text-xs font-bold px-4 py-2 rounded-full bg-gray-50 border border-gray-200 text-gray-600 whitespace-nowrap">
                        {s.badge}
                      </span>
                    </div>
                  </motion.div>
                </FadeIn>
              ))}
            </div>

            <FadeIn delay={0.5} className="text-center mt-12">
              <button
                onClick={() => scrollTo("bewerbungsformular")}
                className="inline-flex items-center gap-2 bg-[#009CDF] text-white px-10 py-4 rounded-full font-bold text-lg shadow-[0_0_32px_rgba(0,156,223,0.3)] hover:shadow-[0_0_48px_rgba(0,156,223,0.5)] hover:-translate-y-0.5 transition-all duration-300"
              >
                <Send className="w-5 h-5" />
                Jetzt starten — in 60 Sekunden
              </button>
            </FadeIn>
          </div>
        </section>

        {/* ── 7. FAQ ────────────────────────────────────────────────────── */}
        <section className="py-24 bg-gray-50 border-b border-gray-100">
          <div className="container mx-auto px-4 md:px-6 max-w-3xl">
            <FadeIn className="text-center mb-12">
              <p className="text-[#009CDF] font-semibold text-sm uppercase tracking-widest mb-3">Häufige Fragen</p>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900">Alles auf einen Blick.</h2>
            </FadeIn>
            <FadeIn delay={0.1}>
              <div className="space-y-3">
                <FaqItem
                  q="Muss ich auf Montage?"
                  a="Nein. Wir arbeiten ausschließlich regional in Dortmund und Umgebung. Du bist jeden Abend zu Hause."
                />
                <FaqItem
                  q="Wie sind die Arbeitszeiten?"
                  a="Montag bis Freitag, 7:30 bis 16:15 Uhr — planbar und verlässlich. Wochenendarbeit gibt es nur in echten Ausnahmefällen."
                />
                <FaqItem
                  q="Ich habe keinen aktuellen Lebenslauf — kann ich mich trotzdem bewerben?"
                  a="Ja, selbstverständlich. Name und Handynummer reichen völlig aus. Michael ruft an und ihr redet einfach miteinander."
                />
                <FaqItem
                  q="Wie läuft die Probezeit?"
                  a="Standardmäßig sechs Monate — aber wir begleiten dich aktiv durch diese Zeit. Kein Abtauchen, sondern regelmäßiges Feedback."
                />
                <FaqItem
                  q="Bildet ihr aus?"
                  a="Ja. Wir bilden Elektroniker/innen für Energie- und Gebäudetechnik aus. Ausbildungsstart ist im August/September. Meldet euch einfach — auch wenn ihr noch in der Schule seid."
                />
              </div>
            </FadeIn>
          </div>
        </section>

        {/* ── 8. MITARBEITER WERBEN MITARBEITER ─────────────────────────── */}
        <section className="py-14 bg-white border-b border-gray-100">
          <div className="container mx-auto px-4 md:px-6">
            <FadeIn>
              <div className="bg-gradient-to-r from-[#009CDF]/8 to-[#009CDF]/4 border border-[#009CDF]/20 rounded-3xl px-8 py-8 flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
                <div className="w-14 h-14 rounded-2xl bg-[#009CDF] flex items-center justify-center shrink-0">
                  <Users className="w-7 h-7 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-heading font-bold text-gray-900 text-xl mb-1">Kollegen empfehlen &amp; Prämie kassieren</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Kennst du jemanden, der zu uns passt? Empfiehl ihn oder sie — und du erhältst nach bestandener Probezeit eine Prämie. Einfach Michael kurz Bescheid geben.
                  </p>
                </div>
                <a
                  href="tel:023048499"
                  className="shrink-0 flex items-center gap-2 bg-[#009CDF] text-white px-7 py-3.5 rounded-full font-bold text-sm hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300"
                >
                  <Phone className="w-4 h-4" />
                  02304 / 8499
                </a>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* ── 9. BEWERBUNGSFORMULAR ─────────────────────────────────────── */}
        <section id="bewerbungsformular" className="py-24 bg-gray-50">
          <div className="container mx-auto px-4 md:px-6 max-w-2xl">
            <FadeIn className="text-center mb-12">
              <p className="text-[#009CDF] font-semibold text-sm uppercase tracking-widest mb-3">Bewerbung</p>
              <h2 className="text-3xl md:text-5xl font-heading font-bold text-gray-900 mb-4">
                In 60 Sekunden bewerben.
              </h2>
              <p className="text-gray-500 text-lg">Kein Anschreiben, kein Account. Einfach absenden — wir melden uns.</p>
            </FadeIn>

            {formState === "success" ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white border border-[#009CDF]/20 p-14 rounded-3xl text-center shadow-xl"
              >
                <div className="w-20 h-20 bg-[#009CDF]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-10 h-10 text-[#009CDF]" />
                </div>
                <h3 className="text-2xl font-heading font-bold text-gray-900 mb-3">Danke!</h3>
                <p className="text-gray-600 text-lg">Michael meldet sich innerhalb von 48 Stunden bei dir.</p>
              </motion.div>
            ) : (
              <FadeIn>
                <form onSubmit={handleSubmit} className="bg-white border border-gray-100 p-8 md:p-10 rounded-3xl shadow-xl space-y-6" noValidate>
                  {/* Honeypot — unsichtbar für Menschen, fängt Bots */}
                  <input
                    type="text" name="website" value={fields.website} tabIndex={-1}
                    onChange={(e) => setField("website", e.target.value)}
                    className="absolute opacity-0 pointer-events-none" aria-hidden="true"
                  />

                  {/* Name */}
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">Dein Name *</label>
                    <input
                      id="name" type="text" placeholder="Max Mustermann"
                      value={fields.name} onChange={(e) => setField("name", e.target.value)}
                      className={`${fieldCls} ${errors.name ? "border-red-400 ring-2 ring-red-200" : ""}`}
                    />
                    {errors.name && <p className="text-red-500 text-xs mt-1.5">{errors.name}</p>}
                  </div>

                  {/* Handynummer */}
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">Deine Handynummer *</label>
                    <input
                      id="phone" type="tel" placeholder="0151 12345678"
                      value={fields.phone} onChange={(e) => setField("phone", e.target.value)}
                      className={`${fieldCls} ${errors.phone ? "border-red-400 ring-2 ring-red-200" : ""}`}
                    />
                    {errors.phone && <p className="text-red-500 text-xs mt-1.5">{errors.phone}</p>}
                  </div>

                  {/* Qualifikation */}
                  <div>
                    <label htmlFor="qual" className="block text-sm font-semibold text-gray-700 mb-2">
                      Ich bin … <span className="text-gray-400 font-normal">(optional)</span>
                    </label>
                    <select
                      id="qual" value={fields.qual}
                      onChange={(e) => setField("qual", e.target.value)}
                      className={`${fieldCls} appearance-none`}
                    >
                      <option value="">Bitte wählen (optional)…</option>
                      <option value="geselle">Geselle</option>
                      <option value="meister">Meister</option>
                      <option value="azubi">Azubi gesucht</option>
                      <option value="quereinsteiger">Quereinsteiger</option>
                    </select>
                  </div>

                  {/* Freitext */}
                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                      Kurze Vorstellung <span className="text-gray-400 font-normal">(optional)</span>
                    </label>
                    <textarea
                      id="message" rows={3} placeholder="Ein paar Worte zu dir — oder einfach leer lassen."
                      value={fields.message} onChange={(e) => setField("message", e.target.value)}
                      className={`${fieldCls} resize-none`}
                    />
                  </div>

                  {/* CV Upload */}
                  <div>
                    <label htmlFor="cv" className="block text-sm font-semibold text-gray-700 mb-2">
                      Lebenslauf <span className="text-gray-400 font-normal">(komplett freiwillig — PDF, DOC)</span>
                    </label>
                    <input
                      id="cv" type="file" accept=".pdf,.doc,.docx"
                      onChange={(e) => setFileName(e.target.files?.[0]?.name ?? "")}
                      className={`${fieldCls} file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#009CDF]/10 file:text-[#009CDF] hover:file:bg-[#009CDF]/20 text-gray-400`}
                    />
                    <p className="text-gray-400 text-xs mt-1.5">Kein Lebenslauf? Kein Problem — Name und Nummer reichen.</p>
                  </div>

                  {/* Datenschutz */}
                  <div className={`flex items-start gap-3 p-4 rounded-xl ${errors.datenschutz ? "bg-red-50 border border-red-200" : "bg-gray-50 border border-gray-100"}`}>
                    <input
                      id="datenschutz" type="checkbox" checked={fields.datenschutz}
                      onChange={(e) => setField("datenschutz", e.target.checked)}
                      className="mt-1 w-4 h-4 accent-[#009CDF] shrink-0"
                    />
                    <label htmlFor="datenschutz" className="text-sm text-gray-600 leading-relaxed cursor-pointer">
                      Ich habe die{" "}
                      <a href="/datenschutz" className="text-[#009CDF] hover:underline font-semibold">Datenschutzerklärung</a>{" "}
                      gelesen und bin mit der Verarbeitung meiner Daten zur Bearbeitung meiner Bewerbung einverstanden. *
                    </label>
                  </div>
                  {errors.datenschutz && <p className="text-red-500 text-xs -mt-3">{errors.datenschutz}</p>}

                  {/* Submit */}
                  <button
                    type="submit" disabled={formState === "loading"}
                    className="w-full bg-[#009CDF] text-white font-bold text-lg py-4 rounded-xl shadow-[0_0_24px_rgba(0,156,223,0.25)] hover:shadow-[0_0_36px_rgba(0,156,223,0.45)] hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {formState === "loading" ? (
                      <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }} className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full" />
                    ) : (
                      <><Send className="w-5 h-5" /> Bewerbung absenden</>
                    )}
                  </button>

                  {formState === "error" && (
                    <p className="text-center text-red-500 text-sm">Etwas ist schiefgelaufen. Ruf uns bitte direkt an: <a href="tel:023048499" className="font-bold underline">02304 / 8499</a></p>
                  )}

                  {/* Alternativkontakt */}
                  <div className="pt-2 border-t border-gray-100 flex flex-col sm:flex-row gap-3 justify-center">
                    <a
                      href="tel:023048499"
                      className="flex items-center justify-center gap-2 border border-gray-200 text-gray-700 hover:border-[#009CDF] hover:text-[#009CDF] px-6 py-3 rounded-full font-semibold text-sm transition-all"
                    >
                      <Phone className="w-4 h-4" />
                      Lieber direkt anrufen: 02304 / 8499
                    </a>
                    {/* WhatsApp — Nummer hier eintragen: wa.me/<NUMMER_OHNE_+> */}
                    <a
                      href="https://wa.me/49XXXXXXXXXX?text=Hallo%2C%20ich%20interessiere%20mich%20f%C3%BCr%20eine%20Stelle%20bei%20Elektrotechnik%20R%C3%BCschenbaum."
                      target="_blank" rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 border border-gray-200 text-gray-700 hover:border-green-500 hover:text-green-600 px-6 py-3 rounded-full font-semibold text-sm transition-all"
                    >
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.125.554 4.122 1.523 5.854L0 24l6.29-1.488A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818c-1.944 0-3.753-.536-5.296-1.466l-.379-.226-3.932.929.975-3.83-.247-.394A9.812 9.812 0 0 1 2.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z"/></svg>
                      WhatsApp
                    </a>
                  </div>
                </form>
              </FadeIn>
            )}
          </div>
        </section>

      </div>
    </>
  );
}
