import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence, useInView } from "framer-motion";
import { FadeIn } from "@/components/ui/animations";
import {
  Phone, CheckCircle, Zap, UserPlus, Banknote, Car, Heart,
  ArrowRight, GraduationCap, Star, MapPin, Clock, ChevronDown,
  TrendingUp, Shield, Users, Send,
} from "lucide-react";

/* ─── Counter ──────────────────────────────────────────────────────────── */

function Counter({ to, suffix = "", label }: { to: number; suffix?: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let current = 0;
    const duration = 1400;
    const steps = 60;
    const increment = to / steps;
    const interval = duration / steps;
    const id = setInterval(() => {
      current += increment;
      if (current >= to) {
        setVal(to);
        clearInterval(id);
      } else {
        setVal(Math.floor(current));
      }
    }, interval);
    return () => clearInterval(id);
  }, [inView, to]);

  return (
    <div ref={ref} className="flex flex-col items-center">
      <span className="text-5xl md:text-6xl font-heading font-bold text-white">
        {val}{suffix}
      </span>
      <span className="text-white/60 text-sm mt-1 text-center">{label}</span>
    </div>
  );
}

/* ─── Benefit tile ─────────────────────────────────────────────────────── */
function BenefitTile({
  icon: Icon, title, desc, color,
}: { icon: React.ElementType; title: string; desc: string; color: string }) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      transition={{ duration: 0.25 }}
      className="group relative bg-white border border-gray-100 rounded-3xl p-7 shadow-sm hover:shadow-xl hover:border-[#009CDF]/30 transition-all duration-300 overflow-hidden"
    >
      <div className={`absolute top-0 left-0 w-full h-1 ${color} rounded-t-3xl`} />
      <div className={`w-14 h-14 rounded-2xl ${color.replace("bg-", "bg-").replace("gradient-to-r", "gradient-to-br")} bg-opacity-10 flex items-center justify-center mb-5`}
        style={{ background: "rgba(0,156,223,0.08)" }}>
        <Icon className="w-7 h-7 text-[#009CDF]" />
      </div>
      <h3 className="font-heading font-bold text-gray-900 text-lg mb-2">{title}</h3>
      <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
    </motion.div>
  );
}

/* ─── Job card ─────────────────────────────────────────────────────────── */
function JobCard({
  icon: Icon,
  badge,
  badgeColor,
  title,
  type,
  location,
  bullets,
  delay,
  onApply,
}: {
  icon: React.ElementType;
  badge?: string;
  badgeColor?: string;
  title: string;
  type: string;
  location: string;
  bullets: string[];
  delay: number;
  onApply: () => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <FadeIn delay={delay}>
      <div className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-lg hover:border-[#009CDF]/30 transition-all duration-300">
        {/* Top accent */}
        <div className="h-1.5 bg-gradient-to-r from-[#009CDF] to-[#00c6ff]" />

        <div className="p-7 md:p-8">
          <div className="flex items-start justify-between gap-4 mb-5">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#009CDF]/10 flex items-center justify-center shrink-0">
                <Icon className="w-7 h-7 text-[#009CDF]" />
              </div>
              <div>
                {badge && (
                  <span className={`inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full mb-1.5 ${badgeColor}`}>
                    <Star className="w-3 h-3" /> {badge}
                  </span>
                )}
                <h3 className="font-heading font-bold text-gray-900 text-xl leading-tight">{title}</h3>
              </div>
            </div>
            <button
              onClick={onApply}
              className="hidden sm:flex shrink-0 items-center gap-2 bg-[#009CDF] text-white px-5 py-2.5 rounded-full text-sm font-bold hover:bg-[#0089c7] hover:shadow-[0_0_20px_rgba(0,156,223,0.35)] transition-all"
            >
              Bewerben <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-wrap gap-3 mb-5">
            <span className="flex items-center gap-1.5 text-xs text-gray-500 bg-gray-50 px-3 py-1.5 rounded-full border border-gray-100">
              <Clock className="w-3.5 h-3.5" /> {type}
            </span>
            <span className="flex items-center gap-1.5 text-xs text-gray-500 bg-gray-50 px-3 py-1.5 rounded-full border border-gray-100">
              <MapPin className="w-3.5 h-3.5" /> {location}
            </span>
          </div>

          {/* Collapsible bullets */}
          <AnimatePresence initial={false}>
            {open && (
              <motion.ul
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-2.5 overflow-hidden mb-5"
              >
                {bullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-gray-600 text-sm">
                    <CheckCircle className="w-4 h-4 text-[#009CDF] shrink-0 mt-0.5" />
                    {b}
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 pt-2">
            <button
              onClick={() => setOpen((o) => !o)}
              className="flex items-center gap-1.5 text-sm text-[#009CDF] font-semibold hover:underline"
            >
              {open ? "Weniger anzeigen" : "Details anzeigen"}
              <ChevronDown className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`} />
            </button>
            <button
              onClick={onApply}
              className="sm:hidden w-full flex items-center justify-center gap-2 bg-[#009CDF] text-white px-5 py-3 rounded-full text-sm font-bold"
            >
              Jetzt bewerben <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </FadeIn>
  );
}

/* ─── Main page ────────────────────────────────────────────────────────── */
export function Careers() {
  const [formStatus, setFormStatus] = useState<"idle" | "success">("idle");
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const scrollToForm = (job?: string) => {
    document.getElementById("bewerbungsformular")?.scrollIntoView({ behavior: "smooth" });
    if (job) {
      const el = document.getElementById("job") as HTMLSelectElement;
      if (el) el.value = job;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">

      {/* ── HERO ──────────────────────────────────────────────────────── */}
      <section
        ref={heroRef}
        className="relative min-h-[92vh] flex items-end overflow-hidden"
      >
        {/* Parallax background */}
        <motion.div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/img-karriere-hero.jpg')", y: heroY }}
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#04111f] via-[#04111f]/70 to-[#04111f]/20" />
        {/* Blue glow bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-[#009CDF]/15 to-transparent" />

        <motion.div
          style={{ opacity: heroOpacity }}
          className="relative z-10 w-full container mx-auto px-4 md:px-6 pb-20 pt-32"
        >
          <div className="max-w-3xl">
            <FadeIn>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#009CDF]/40 bg-[#009CDF]/15 text-[#00c6ff] text-sm font-semibold mb-6 backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00c6ff] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00c6ff]" />
                </span>
                Wir stellen ein — Dortmund & Umgebung
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-heading font-bold text-white leading-[1.05] mb-6">
                Deine Karriere<br />
                bei <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#009CDF] to-[#00c6ff]">Rüschenbaum.</span>
              </h1>
            </FadeIn>

            <FadeIn delay={0.2}>
              <p className="text-white/70 text-xl leading-relaxed mb-10 max-w-2xl">
                Familienbetrieb seit 1974 — kein Konzern, kein Durchlauferhitzer.
                Hier kennt man deinen Namen, schätzt deine Arbeit und bietet echte Perspektiven.
              </p>
            </FadeIn>

            <FadeIn delay={0.3}>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => scrollToForm()}
                  className="flex items-center justify-center gap-2 bg-[#009CDF] text-white px-9 py-4 rounded-full font-bold text-lg shadow-[0_0_32px_rgba(0,156,223,0.45)] hover:shadow-[0_0_48px_rgba(0,156,223,0.65)] hover:-translate-y-0.5 transition-all duration-300"
                >
                  <Send className="w-5 h-5" />
                  Jetzt in 60 Sek. bewerben
                </button>
                <a
                  href="tel:023048499"
                  className="flex items-center justify-center gap-2 border border-white/25 text-white/85 hover:text-white hover:border-white/50 px-9 py-4 rounded-full font-bold text-lg transition-all duration-300 backdrop-blur-sm"
                >
                  <Phone className="w-5 h-5" />
                  02304 / 8499
                </a>
              </div>
            </FadeIn>
          </div>

          {/* Stats row */}
          <FadeIn delay={0.5}>
            <div className="mt-16 pt-10 border-t border-white/15 grid grid-cols-3 gap-8 max-w-lg">
              <Counter to={50} suffix="+" label="Jahre Erfahrung" />
              <Counter to={20} suffix="+" label="Mitarbeitende" />
              <Counter to={98} suffix="%" label="Weiterempfehlung" />
            </div>
          </FadeIn>
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="absolute bottom-6 right-8 z-10 flex flex-col items-center gap-1 text-white/30 text-xs"
        >
          <motion.div animate={{ y: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}>
            <ChevronDown className="w-5 h-5" />
          </motion.div>
        </motion.div>
      </section>

      {/* ── BENEFITS ──────────────────────────────────────────────────── */}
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
              { icon: Banknote,   title: "Übertarifliche Bezahlung",     desc: "Deine Leistung wird fair vergütet — plus Urlaubs- und Weihnachtsgeld sowie Überstundenzuschläge.", color: "bg-gradient-to-r from-[#009CDF] to-[#00c6ff]" },
              { icon: Car,        title: "Firmenfahrzeug",                desc: "Für Fachkräfte steht ein Firmenfahrzeug bereit — du kommst entspannt zur Baustelle.", color: "bg-gradient-to-r from-emerald-400 to-teal-400" },
              { icon: TrendingUp, title: "Weiterbildung & Aufstieg",      desc: "Schulungen, Herstellerzertifikate, KNX-Ausbildung — wir investieren in deine Zukunft.", color: "bg-gradient-to-r from-violet-400 to-purple-400" },
              { icon: Heart,      title: "Echtes Teamgefühl",             desc: "Kein Durchlauferhitzer. Kurze Wege, offene Türen, Chefs die noch selbst auf der Baustelle stehen.", color: "bg-gradient-to-r from-rose-400 to-pink-400" },
              { icon: Shield,     title: "Berufsbekleidung & Werkzeug",   desc: "Komplette Ausstattung von Kopf bis Fuß — qualitatives Werkzeug und Markenkleidung inklusive.", color: "bg-gradient-to-r from-amber-400 to-orange-400" },
              { icon: Users,      title: "Betriebliche Altersvorsorge",   desc: "Wir unterstützen dich dabei, fürs Alter vorzusorgen — mit attraktiven Zuschüssen.", color: "bg-gradient-to-r from-cyan-400 to-sky-400" },
            ].map((b, i) => (
              <FadeIn key={i} delay={i * 0.07}>
                <BenefitTile {...b} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── TEAM EINBLICK ─────────────────────────────────────────────── */}
      <section className="py-24 bg-gray-50 border-b border-gray-100">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

            <FadeIn direction="left">
              <div className="relative">
                <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                  <img
                    src="/img-team-group.jpg"
                    alt="Team Rüschenbaum"
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Badge on photo */}
                <div className="absolute -bottom-5 -right-5 bg-white rounded-2xl shadow-xl p-5 flex items-center gap-3 border border-gray-100">
                  <div className="w-12 h-12 rounded-xl bg-[#009CDF]/10 flex items-center justify-center">
                    <Star className="w-6 h-6 text-[#009CDF] fill-[#009CDF]" />
                  </div>
                  <div>
                    <div className="font-heading font-bold text-gray-900 text-lg leading-none">Familienbetrieb</div>
                    <div className="text-gray-500 text-sm">seit 1974</div>
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn direction="right" delay={0.15}>
              <p className="text-[#009CDF] font-semibold text-sm uppercase tracking-widest mb-3">Unser Team</p>
              <h2 className="text-3xl md:text-5xl font-heading font-bold text-gray-900 mb-6 leading-tight">
                Menschen, nicht<br />Nummern.
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Bei Rüschenbaum arbeitest du nicht für einen anonymen Konzern.
                Du bist Teil einer Mannschaft, in der jeder gebraucht wird und
                jeder weiß, woran der andere gerade arbeitet.
              </p>

              {/* Quote */}
              <blockquote className="border-l-4 border-[#009CDF] pl-6 mb-8">
                <p className="text-gray-700 italic text-lg leading-relaxed">
                  „Wir suchen keine Aushilfen — wir suchen Kollegen, die langfristig
                  mit uns wachsen wollen. Bei uns bist du vom ersten Tag an dabei."
                </p>
                <footer className="mt-3 text-sm font-semibold text-gray-900">
                  Michael Giesenkirchen · Inhaber
                </footer>
              </blockquote>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => scrollToForm()}
                  className="flex items-center justify-center gap-2 bg-[#009CDF] text-white px-8 py-4 rounded-full font-bold shadow-[0_0_24px_rgba(0,156,223,0.3)] hover:shadow-[0_0_36px_rgba(0,156,223,0.5)] hover:-translate-y-0.5 transition-all duration-300"
                >
                  <Send className="w-5 h-5" />
                  Jetzt bewerben
                </button>
                <a
                  href="/ueber-uns"
                  className="flex items-center justify-center gap-2 border border-gray-200 text-gray-700 hover:border-[#009CDF] hover:text-[#009CDF] px-8 py-4 rounded-full font-bold transition-all duration-300"
                >
                  Über uns <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── STELLENANGEBOTE ───────────────────────────────────────────── */}
      <section className="py-24 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 md:px-6">
          <FadeIn className="text-center mb-14">
            <p className="text-[#009CDF] font-semibold text-sm uppercase tracking-widest mb-3">Offene Stellen</p>
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-gray-900 mb-4">Dein Platz im Team</h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Drei Einstiegswege — von der Ausbildung bis zur Fachkraft.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <JobCard
              icon={Zap}
              badge="Sofort gesucht"
              badgeColor="bg-[#009CDF]/10 text-[#009CDF]"
              title="Elektrotechniker / -Installateur (m/w/d)"
              type="Vollzeit · unbefristet"
              location="Dortmund & Umgebung"
              delay={0.1}
              onApply={() => scrollToForm("techniker")}
              bullets={[
                "Abgeschlossene Fachausbildung im Elektrobereich",
                "Mehrjährige Berufserfahrung erwünscht (auch KNX/SPS willkommen)",
                "Führerschein Klasse B",
                "Teamfähig, belastbar, motiviert",
                "Gebäude-Elektroinstallation Neu- und Altbau",
                "Übertarifliche Vergütung + Firmenfahrzeug",
              ]}
            />
            <JobCard
              icon={UserPlus}
              title="Elektrohelfer / Quereinsteiger (m/w/d)"
              type="Vollzeit · unbefristet"
              location="Dortmund & Umgebung"
              delay={0.2}
              onApply={() => scrollToForm("helfer")}
              bullets={[
                "Technisches Interesse oder erste Erfahrung im Handwerk",
                "Handwerkliches Geschick",
                "Zuverlässigkeit und Lernbereitschaft",
                "Unterstützung der Fachkräfte bei Installationsarbeiten",
                "Faire Bezahlung, Einarbeitung garantiert",
              ]}
            />
          </div>

          {/* Ausbildung — full width */}
          <FadeIn delay={0.3}>
            <div className="bg-gradient-to-br from-[#04111f] to-[#0a2d4a] rounded-3xl overflow-hidden shadow-xl">
              <div className="h-1.5 bg-gradient-to-r from-[#009CDF] via-[#00c6ff] to-[#009CDF]" />
              <div className="p-8 md:p-10 grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-10 items-start">

                <div>
                  <div className="inline-flex items-center gap-1.5 bg-[#009CDF]/20 text-[#00c6ff] text-xs font-bold px-3 py-1.5 rounded-full mb-5">
                    <GraduationCap className="w-3.5 h-3.5" /> Ausbildungsplatz 2025
                  </div>
                  <h3 className="text-2xl md:text-3xl font-heading font-bold text-white mb-4">
                    Elektroniker für Energie- und Gebäudetechnik (m/w/d)
                  </h3>
                  <p className="text-white/60 mb-8 leading-relaxed">
                    3,5 Jahre — von klassischer Elektroinstallation bis PV-Anlagen und Smart Home.
                    Persönliche Betreuung, sehr gute Übernahmechancen.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-3 mb-8">
                    {[
                      "Hauptschul- oder Realschulabschluss",
                      "Interesse an Elektrotechnik und Handwerk",
                      "Teamgeist und Lernbereitschaft",
                      "Handwerkliches Geschick",
                    ].map((b, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-white/75 text-sm">
                        <CheckCircle className="w-4 h-4 text-[#009CDF] shrink-0 mt-0.5" />
                        {b}
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => scrollToForm("ausbildung")}
                    className="flex items-center gap-2 bg-[#009CDF] text-white px-8 py-4 rounded-full font-bold shadow-[0_0_24px_rgba(0,156,223,0.4)] hover:shadow-[0_0_40px_rgba(0,156,223,0.6)] hover:-translate-y-0.5 transition-all duration-300"
                  >
                    <Send className="w-5 h-5" />
                    Ausbildungsplatz sichern
                  </button>
                </div>

                {/* Info tiles */}
                <div className="grid grid-cols-2 lg:grid-cols-1 gap-3 lg:w-52">
                  {[
                    { label: "Dauer",             value: "3,5 Jahre" },
                    { label: "Ausbildungsstart",  value: "Aug / Sep" },
                    { label: "Berufsschule",      value: "Dortmund" },
                    { label: "Übernahme",         value: "Sehr gut" },
                  ].map(({ label, value }) => (
                    <div key={label} className="bg-white/8 border border-white/10 rounded-2xl px-4 py-3 backdrop-blur-sm">
                      <div className="text-white/45 text-xs mb-0.5">{label}</div>
                      <div className="font-heading font-bold text-white text-sm">{value}</div>
                    </div>
                  ))}
                </div>

              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── QUICK CONTACT STRIP ───────────────────────────────────────── */}
      <section className="py-14 bg-[#009CDF]">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <p className="text-white/80 text-sm font-semibold uppercase tracking-widest mb-1">Lieber direkt reden?</p>
              <p className="text-white text-2xl font-heading font-bold">Ruf einfach an — kein Vorstellungsgespräch nötig.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <a
                href="tel:023048499"
                className="flex items-center justify-center gap-2 bg-white text-[#009CDF] px-8 py-4 rounded-full font-bold text-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
              >
                <Phone className="w-5 h-5" />
                02304 / 8499
              </a>
              <button
                onClick={() => scrollToForm()}
                className="flex items-center justify-center gap-2 border-2 border-white/40 text-white hover:border-white hover:bg-white/10 px-8 py-4 rounded-full font-bold text-lg transition-all duration-300"
              >
                Online bewerben
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── APPLICATION FORM ──────────────────────────────────────────── */}
      <section id="bewerbungsformular" className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <FadeIn className="text-center mb-12">
            <p className="text-[#009CDF] font-semibold text-sm uppercase tracking-widest mb-3">Bewerbung</p>
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-gray-900 mb-4">
              In 60 Sekunden bewerben.
            </h2>
            <p className="text-gray-500 text-lg">Kein Anschreiben nötig. Einfach ausfüllen, wir melden uns.</p>
          </FadeIn>

          {formStatus === "success" ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white border border-[#009CDF]/20 p-14 rounded-3xl text-center shadow-xl"
            >
              <div className="w-20 h-20 bg-[#009CDF]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-[#009CDF]" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-gray-900 mb-2">Vielen Dank!</h3>
              <p className="text-gray-500">Wir haben deine Bewerbung erhalten und melden uns bald bei dir.</p>
            </motion.div>
          ) : (
            <FadeIn>
              <form
                onSubmit={(e) => { e.preventDefault(); setFormStatus("success"); }}
                className="bg-white border border-gray-100 p-8 md:p-10 rounded-3xl shadow-xl space-y-6"
              >
                {/* Position */}
                <div>
                  <label htmlFor="job" className="block text-sm font-semibold text-gray-700 mb-2">
                    Ich bewerbe mich als *
                  </label>
                  <select
                    id="job"
                    required
                    defaultValue=""
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#009CDF]/40 focus:border-[#009CDF] transition-all appearance-none"
                  >
                    <option value="" disabled>Bitte wählen...</option>
                    <option value="techniker">Elektrotechniker / -Installateur</option>
                    <option value="helfer">Elektrohelfer / Quereinsteiger</option>
                    <option value="ausbildung">Ausbildung: Elektroniker Energie- & Gebäudetechnik</option>
                  </select>
                </div>

                {/* Name + Telefon */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">Name *</label>
                    <input
                      type="text" id="name" required placeholder="Max Mustermann"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#009CDF]/40 focus:border-[#009CDF] transition-all"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">Telefon *</label>
                    <input
                      type="tel" id="phone" required placeholder="0123 456789"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#009CDF]/40 focus:border-[#009CDF] transition-all"
                    />
                  </div>
                </div>

                {/* E-Mail */}
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">E-Mail *</label>
                  <input
                    type="email" id="email" required placeholder="deine@email.de"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#009CDF]/40 focus:border-[#009CDF] transition-all"
                  />
                </div>

                {/* Nachricht */}
                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                    Kurze Vorstellung <span className="text-gray-400 font-normal">(optional)</span>
                  </label>
                  <textarea
                    id="message" rows={4}
                    placeholder="Ein paar Worte zu deiner Erfahrung oder Motivation..."
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#009CDF]/40 focus:border-[#009CDF] transition-all resize-none"
                  />
                </div>

                {/* CV */}
                <div>
                  <label htmlFor="cv" className="block text-sm font-semibold text-gray-700 mb-2">
                    Lebenslauf <span className="text-gray-400 font-normal">(optional · PDF)</span>
                  </label>
                  <input
                    type="file" id="cv" accept=".pdf,.doc,.docx"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#009CDF]/40 focus:border-[#009CDF] transition-all file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#009CDF]/10 file:text-[#009CDF] hover:file:bg-[#009CDF]/20"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full bg-[#009CDF] text-white font-bold text-lg py-4 rounded-xl shadow-[0_0_24px_rgba(0,156,223,0.25)] hover:shadow-[0_0_36px_rgba(0,156,223,0.45)] hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  Bewerbung absenden
                </button>

                <p className="text-center text-sm text-gray-400">
                  Oder direkt: <a href="tel:023048499" className="text-[#009CDF] font-semibold hover:underline">02304 / 8499</a>
                </p>
              </form>
            </FadeIn>
          )}
        </div>
      </section>
    </div>
  );
}
