import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { FadeIn } from "@/components/ui/animations";
import {
  CheckCircle, GraduationCap, Zap, Home, Cpu, Sun, ArrowRight,
  ChevronRight, Clock, Calendar, MapPin, TrendingUp, Users, Send,
} from "lucide-react";
import { SeoHead } from "@/components/seo/SeoHead";
import { getJobPostingSchema, getBreadcrumbSchema } from "@/lib/seo-schemas";

export function Ausbildung() {
  const [, navigate] = useLocation();

  const scrollToForm = () =>
    document.getElementById("bewerbungsformular")
      ? (window.location.href = "/karriere#bewerbungsformular")
      : (window.location.href = "/karriere#bewerbungsformular");

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <SeoHead
        title="Ausbildung zum Elektroniker (m/w/d) Dortmund & Schwerte | Rüschenbaum"
        description="Starte deine Ausbildung zum Elektroniker für Energie- & Gebäudetechnik bei Elektrotechnik Rüschenbaum in Dortmund & Schwerte. Alle Infos zu Ablauf & Gehalt."
        canonicalPath="/karriere/ausbildung"
        schema={[
          getJobPostingSchema({
            title: "Ausbildung Elektroniker für Energie- und Gebäudetechnik (m/w/d)",
            description: "Ausbildung zum Elektroniker für Energie- und Gebäudetechnik in Dortmund & Schwerte. 3,5 Jahre Ausbildung beim Meisterbetrieb. Schwerpunkte: Photovoltaik, Wallboxen, Gebäudetechnik.",
            datePosted: "2025-01-01",
            employmentType: "FULL_TIME"
          }),
          getBreadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Karriere", url: "/karriere" },
            { name: "Ausbildung", url: "/karriere/ausbildung" }
          ])
        ]}
      />


      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#04111f] via-[#0a2d4a] to-[#04111f] py-28 md:py-36">
        <div className="absolute inset-0 opacity-20"
          style={{ backgroundImage: "url('/img-zaehler.jpg')", backgroundSize: "cover", backgroundPosition: "center" }} />
        <div className="absolute inset-0 bg-gradient-to-b from-[#04111f]/60 to-[#04111f]/90" />

        <div className="relative container mx-auto px-4 md:px-6 max-w-4xl text-center">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#009CDF]/40 bg-[#009CDF]/15 text-[#00c6ff] text-sm font-semibold mb-6 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00c6ff] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00c6ff]" />
              </span>
              Ausbildungsstart: 01. August 2027
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-heading font-bold text-white leading-[1.08] mb-6">
              Deine Ausbildung zum<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#009CDF] to-[#00c6ff]">
                Elektroniker (m/w/d)
              </span>
            </h1>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-white/70 text-xl leading-relaxed mb-10 max-w-2xl mx-auto">
              Energie- und Gebäudetechnik beim Meisterbetrieb in Dortmund.
              3,5 Jahre Ausbildung — von der klassischen Elektroinstallation bis zu Photovoltaik und Wallboxen.
            </p>
          </FadeIn>
          <FadeIn delay={0.3}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/karriere#bewerbungsformular"
                className="flex items-center justify-center gap-2 bg-[#009CDF] text-white px-9 py-4 rounded-full font-bold text-lg shadow-[0_0_32px_rgba(0,156,223,0.45)] hover:shadow-[0_0_48px_rgba(0,156,223,0.65)] hover:-translate-y-0.5 transition-all duration-300"
              >
                <Send className="w-5 h-5" />
                Jetzt bewerben
              </a>
              <a
                href="/karriere"
                className="flex items-center justify-center gap-2 border border-white/25 text-white/85 hover:text-white hover:border-white/50 px-9 py-4 rounded-full font-bold text-lg transition-all duration-300"
              >
                ← Zurück zur Karriereseite
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── SCHNELLÜBERBLICK ─────────────────────────────────────────────── */}
      <section className="py-10 bg-[#009CDF]">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
            {[
              { icon: Calendar, label: "Ausbildungsstart", value: "01.08.2027" },
              { icon: Clock,    label: "Dauer",            value: "3,5 Jahre" },
              { icon: MapPin,   label: "Standort",         value: "Dortmund" },
              { icon: TrendingUp, label: "Übernahme",      value: "Sehr gut" },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex flex-col items-center gap-2">
                <Icon className="w-6 h-6 text-white/70" />
                <div className="text-xs text-white/70 uppercase tracking-wider">{label}</div>
                <div className="font-heading font-bold text-lg">{value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WAS LERNST DU? ───────────────────────────────────────────────── */}
      <section className="py-24 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 md:px-6">
          <FadeIn className="text-center mb-14">
            <p className="text-[#009CDF] font-semibold text-sm uppercase tracking-widest mb-3">Ausbildungsinhalte</p>
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-gray-900 mb-4">Was lernst du?</h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Kein trockenes Lehrbuch — du arbeitest von Anfang an auf echten Baustellen.
            </p>
          </FadeIn>

          {/* Lernfelder */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
            {[
              { icon: Zap,          color: "from-[#009CDF] to-[#00c6ff]", title: "Elektroinstallation",          desc: "Leitungsverlegung, Schaltkreise, Sicherungskästen, Steckdosen und Beleuchtung — das Fundament deines Berufs." },
              { icon: Home,         color: "from-emerald-500 to-teal-500", title: "Gebäudetechnik",               desc: "Smarte Steuerungen, KNX-Grundlagen, Haustechnik und Gebäudeautomation in Wohn- und Gewerbegebäuden." },
              { icon: Sun,          color: "from-amber-500 to-orange-500", title: "Photovoltaikanlagen",           desc: "Planung, Montage und Inbetriebnahme von PV-Anlagen und Batteriespeichern — Zukunftstechnik pur." },
              { icon: Cpu,          color: "from-violet-500 to-purple-500", title: "Wallboxen & E-Mobilität",     desc: "Installation und Inbetriebnahme von Wallboxen für Elektrofahrzeuge — einer der gefragtesten Bereiche." },
              { icon: TrendingUp,   color: "from-rose-500 to-pink-500",    title: "Mess- & Prüftechnik",          desc: "Fehlersuche, Prüfung elektrischer Anlagen, Sicherheitsprüfungen nach VDE — Genauigkeit ist gefragt." },
              { icon: GraduationCap, color: "from-cyan-500 to-sky-500",   title: "Berufsschule & Theorie",       desc: "Begleitend zur Praxis besucht du die Berufsschule in Dortmund — Theorie, die du sofort anwenden kannst." },
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 0.07} className="h-full">
                <div className="bg-white border border-gray-100 rounded-3xl p-7 shadow-sm hover:shadow-lg hover:border-[#009CDF]/30 transition-all duration-300 h-full flex flex-col">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-5 shrink-0`}>
                    <item.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-heading font-bold text-gray-900 text-lg mb-2">{item.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed flex-1">{item.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>

          {/* Jahr-für-Jahr */}
          <FadeIn>
            <div className="bg-gray-50 rounded-3xl border border-gray-100 p-8 md:p-10">
              <h3 className="font-heading font-bold text-gray-900 text-2xl mb-8 text-center">Jahr für Jahr</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    year: "1. Lehrjahr",
                    color: "bg-[#009CDF]",
                    items: [
                      "Grundlagen der Elektrotechnik",
                      "Erste Installationsarbeiten",
                      "Werkzeug & Arbeitssicherheit",
                      "Berufsschule: Theoriegrundlagen",
                    ],
                  },
                  {
                    year: "2. Lehrjahr",
                    color: "bg-violet-500",
                    items: [
                      "Selbstständige Installationen",
                      "Photovoltaik-Einstieg",
                      "Fehlersuche & Messung",
                      "Kundenkontakt auf der Baustelle",
                    ],
                  },
                  {
                    year: "3. Lehrjahr + Abschluss",
                    color: "bg-emerald-500",
                    items: [
                      "Wallboxen & Ladetechnik",
                      "Eigenverantwortliche Projekte",
                      "Prüfungsvorbereitung (Gesellenprüfung)",
                      "Sehr gute Übernahmechancen",
                    ],
                  },
                ].map((yr, i) => (
                  <div key={i} className="flex flex-col">
                    <div className={`${yr.color} rounded-2xl px-5 py-3 mb-4`}>
                      <span className="font-heading font-bold text-white">{yr.year}</span>
                    </div>
                    <ul className="space-y-2.5">
                      {yr.items.map((it, j) => (
                        <li key={j} className="flex items-start gap-2.5 text-gray-600 text-sm">
                          <ChevronRight className="w-4 h-4 text-[#009CDF] shrink-0 mt-0.5" />
                          {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── WAS VERDIENST DU? ────────────────────────────────────────────── */}
      <section className="py-24 bg-gray-50 border-b border-gray-100">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <FadeIn className="text-center mb-12">
            <p className="text-[#009CDF] font-semibold text-sm uppercase tracking-widest mb-3">Vergütung</p>
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-gray-900 mb-4">Was verdienst du?</h2>
            <p className="text-gray-500 text-lg">
              Deine Ausbildungsvergütung steigt mit jedem Lehrjahr.
            </p>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden mb-8">
              <div className="h-1.5 bg-gradient-to-r from-[#009CDF] to-[#00c6ff]" />
              <div className="divide-y divide-gray-100">
                {[
                  { year: "1. Lehrjahr", amount: "ab ca. 620 €", note: "pro Monat brutto" },
                  { year: "2. Lehrjahr", amount: "ab ca. 735 €", note: "pro Monat brutto" },
                  { year: "3. Lehrjahr", amount: "ab ca. 845 €", note: "pro Monat brutto" },
                  { year: "3. Lehrjahr (2. Hälfte)", amount: "ab ca. 880 €", note: "pro Monat brutto" },
                ].map((row, i) => (
                  <div key={i} className="flex items-center justify-between px-8 py-5">
                    <div className="font-semibold text-gray-800">{row.year}</div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-xl md:text-2xl font-heading font-black text-[#009CDF]">{row.amount}</span>
                      <span className="text-gray-400 text-sm">{row.note}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="bg-gray-50 px-8 py-4 border-t border-gray-100">
                <p className="text-gray-400 text-xs">
                  * Alle Angaben sind Orientierungswerte (ab ca. brutto/Monat) auf Basis des aktuellen Tarifvertrags des Elektrohandwerks NRW (ZVEH). Genaue Konditionen und Zulagen im persönlichen Gespräch.
                </p>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.15}>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { label: "Urlaub",         value: "30 Tage/Jahr" },
                { label: "Geburtstag",     value: "arbeitsfrei" },
                { label: "Übernahme",      value: "nach Gesellenprüfung" },
              ].map(({ label, value }) => (
                <div key={label} className="bg-white rounded-2xl border border-gray-100 px-6 py-5 text-center shadow-sm">
                  <div className="text-gray-400 text-xs uppercase tracking-wider mb-1">{label}</div>
                  <div className="font-heading font-bold text-gray-900 text-lg">{value}</div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── EIN TAG ALS AZUBI ────────────────────────────────────────────── */}
      <section className="py-24 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <FadeIn className="text-center mb-12">
            <p className="text-[#009CDF] font-semibold text-sm uppercase tracking-widest mb-3">Alltag</p>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900">Ein Tag als Azubi bei Rüschenbaum.</h2>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="bg-[#04111f] rounded-3xl p-8 md:p-10 space-y-0">
              {[
                { time: "7:30",  title: "Start am Betrieb",           desc: "Briefing mit Michael, Materialausgabe, Fahrt zur Baustelle mit dem Firmenwagen." },
                { time: "8:00",  title: "Auf der Baustelle",          desc: "Du arbeitest direkt mit — keine Kaffee-Runden, kein Beobachten. Echter Einsatz von Anfang an." },
                { time: "11:00", title: "Selbstständige Aufgaben",    desc: "Im zweiten und dritten Lehrjahr übernimmst du eigene Abschnitte — unter Aufsicht, aber eigenverantwortlich." },
                { time: "16:15", title: "Feierabend zu Hause",        desc: "Keine Montage, kein Hotel. Du bist abends bei deiner Familie — auch als Azubi." },
              ].map((step, i, arr) => (
                <div key={i} className="flex gap-6">
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-[#009CDF] flex items-center justify-center shrink-0 shadow-[0_0_16px_rgba(0,156,223,0.4)]">
                      <Clock className="w-5 h-5 text-white" />
                    </div>
                    {i < arr.length - 1 && <div className="w-0.5 bg-[#009CDF]/25 flex-1 my-2" />}
                  </div>
                  <div className="pb-8">
                    <div className="text-[#009CDF] text-xs font-bold mb-0.5">{step.time} Uhr</div>
                    <div className="font-heading font-bold text-white mb-1">{step.title}</div>
                    <div className="text-white/55 text-sm leading-relaxed">{step.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── WEN SUCHEN WIR? ──────────────────────────────────────────────── */}
      <section className="py-24 bg-gray-50 border-b border-gray-100">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <FadeIn direction="left">
              <p className="text-[#009CDF] font-semibold text-sm uppercase tracking-widest mb-4">Voraussetzungen</p>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-6 leading-tight">Wen suchen wir?</h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                Du musst kein Elektro-Genie sein. Wir suchen jemanden, der anpackt, mitdenkt und Lust hat,
                echte Handwerksarbeit zu lernen.
              </p>
              <ul className="space-y-4">
                {[
                  "Hauptschulabschluss oder Realschulabschluss",
                  "Interesse an Elektrotechnik und Handwerk",
                  "Handwerkliches Geschick — Schrauben, Kabel, Werkzeug",
                  "Teamgeist — du arbeitest täglich mit Kollegen",
                  "Zuverlässigkeit — pünktlich und verlässlich",
                  "Führerschein Klasse B (nicht zwingend zum Start)",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-700">
                    <CheckCircle className="w-5 h-5 text-[#009CDF] shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </FadeIn>

            <FadeIn direction="right" delay={0.15}>
              <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8 space-y-5">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-[#009CDF]/10 flex items-center justify-center">
                    <Users className="w-6 h-6 text-[#009CDF]" />
                  </div>
                  <div>
                    <div className="font-heading font-bold text-gray-900">Persönliche Betreuung</div>
                    <div className="text-gray-400 text-sm">Kein Azubi wird allein gelassen</div>
                  </div>
                </div>
                {[
                  { title: "Fester Ansprechpartner",    desc: "Du hast von Anfang an einen erfahrenen Kollegen an deiner Seite." },
                  { title: "Echte Baustellen",           desc: "Keine Lager-Jobs — du bist von Tag 1 auf der Baustelle dabei." },
                  { title: "Prüfungsvorbereitung",       desc: "Wir bereiten dich gezielt auf Zwischen- und Gesellenprüfung vor." },
                  { title: "Übernahme nach Abschluss",   desc: "Wer gut ist, bekommt ein Angebot. Das ist bei uns kein leeres Versprechen." },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-8 h-8 rounded-xl bg-[#009CDF]/10 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle className="w-4 h-4 text-[#009CDF]" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 text-sm">{item.title}</div>
                      <div className="text-gray-500 text-xs mt-0.5 leading-relaxed">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-[#009CDF]">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
              Bereit? Ausbildungsstart 01. August 2027.
            </h2>
            <p className="text-white/75 text-lg mb-10 max-w-xl mx-auto">
              Name und Handynummer reichen — kein Anschreiben, kein Lebenslauf nötig.
              Michael meldet sich innerhalb von 48 Stunden.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/karriere#bewerbungsformular"
                className="flex items-center justify-center gap-2 bg-white text-[#009CDF] px-9 py-4 rounded-full font-bold text-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
              >
                <Send className="w-5 h-5" />
                Jetzt in 60 Sek. bewerben
              </a>
              <a
                href="tel:023048499"
                className="flex items-center justify-center gap-2 border-2 border-white/40 text-white hover:border-white hover:bg-white/10 px-9 py-4 rounded-full font-bold text-lg transition-all duration-300"
              >
                Lieber anrufen: 02304 / 8499
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

    </div>
  );
}
