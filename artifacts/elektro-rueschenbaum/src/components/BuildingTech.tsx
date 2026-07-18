import { Link } from "wouter";
import { motion } from "framer-motion";
import {
  Wifi, ShieldCheck, Sun, ArrowRight, Check,
  TrendingDown, Battery, Car, Zap, Camera, Lock, Bell,
  Lightbulb, Euro, Star, Clock
} from "lucide-react";

function FadeUp({ children, delay = 0, className = "" }: {
  children: React.ReactNode; delay?: number; className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-6%" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ── Card 1: Intelligente Gebäudesteuerung ───────────── */
function SmartCard() {
  return (
    <FadeUp delay={0.05} className="relative overflow-hidden rounded-3xl group h-full min-h-[520px] flex flex-col">
      {/* Bg photo */}
      <img
        src="/img-smarthome.jpg" alt=""
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
      />
      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/75 to-slate-950/30" />
      <div className="absolute inset-0 bg-gradient-to-br from-[#009CDF]/15 to-transparent" />

      {/* Top badge */}
      <div className="relative z-10 p-6 pb-0 flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 bg-primary/20 border border-primary/30 text-primary text-xs font-bold px-3 py-1.5 rounded-full">
          <Wifi className="w-3 h-3" /> Gebäudesteuerung
        </span>
        <span className="text-xs text-slate-400 bg-black/30 backdrop-blur-sm border border-white/10 px-3 py-1.5 rounded-full font-medium">
          KNX · Busch-Jäger · Eltako
        </span>
      </div>

      {/* Content — bottom */}
      <div className="relative z-10 mt-auto p-6 pt-4">
        {/* Hero stat */}
        <div className="mb-5">
          <div className="text-6xl font-heading font-black text-white leading-none mb-1">
            −25 <span className="text-4xl text-primary">%</span>
          </div>
          <div className="text-slate-400 text-sm">Energieeinsparung durch Automatisierung</div>
        </div>

        <h3 className="text-2xl font-heading font-bold text-white mb-2 leading-tight">
          Mehr Komfort. Weniger Kosten.
        </h3>
        <p className="text-slate-400 text-sm leading-relaxed mb-5">
          Licht, Heizung, Jalousien — Ihr Zuhause reagiert automatisch auf Ihren Tagesrhythmus. Alles steuerbar per App, Sprachbefehl oder Zeitplan.
        </p>

        <ul className="space-y-2 mb-6 text-sm">
          {[
            "Licht & Jalousien automatisch",
            "Heizung passt sich Ihrem Rhythmus an",
            "Türklingel & Zugangskontrolle per App",
          ].map(f => (
            <li key={f} className="flex items-center gap-2.5 text-slate-300">
              <div className="w-4 h-4 rounded-full bg-primary/25 border border-primary/40 flex items-center justify-center shrink-0">
                <Check className="w-2.5 h-2.5 text-primary" />
              </div>
              {f}
            </li>
          ))}
        </ul>

        <Link
          href="/leistungen/privatkunden/smarthome"
          className="group/btn inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-full text-sm font-bold shadow-[0_0_28px_rgba(0,156,223,0.45)] hover:shadow-[0_0_40px_rgba(0,156,223,0.65)] hover:-translate-y-0.5 transition-all w-fit"
        >
          Gebäudesteuerung planen
          <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
        </Link>
      </div>
    </FadeUp>
  );
}

/* ── Card 2: Sicherheitstechnik ─────────────────────── */
function SicherheitCard() {
  return (
    <FadeUp delay={0.12} className="relative overflow-hidden rounded-3xl group h-full min-h-[520px] flex flex-col">
      <img
        src="/img-alarmanlagen.jpg" alt=""
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/80 to-slate-950/30" />
      <div className="absolute inset-0 bg-gradient-to-br from-red-950/25 to-transparent" />

      {/* Live indicator */}
      <div className="relative z-10 p-6 pb-0 flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 bg-red-500/15 border border-red-400/30 text-red-400 text-xs font-bold px-3 py-1.5 rounded-full">
          <ShieldCheck className="w-3 h-3" /> Sicherheitstechnik
        </span>
        <span className="flex items-center gap-1.5 bg-black/40 backdrop-blur-sm border border-white/10 px-3 py-1.5 rounded-full">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
          </span>
          <span className="text-white text-xs font-semibold">Geprüfte Sicherheit</span>
        </span>
      </div>

      {/* Content */}
      <div className="relative z-10 mt-auto p-6 pt-4">
        {/* Hero stat */}
        <div className="mb-5">
          <div className="text-6xl font-heading font-black text-white leading-none mb-1">
            &lt; 2 <span className="text-3xl text-red-400">Sek.</span>
          </div>
          <div className="text-slate-400 text-sm">Reaktionszeit bis zum Alarm</div>
        </div>

        <h3 className="text-2xl font-heading font-bold text-white mb-2 leading-tight">
          Ihr Haus schützt sich selbst.
        </h3>
        <p className="text-slate-400 text-sm leading-relaxed mb-5">
          Geprüfte Einbruchmeldeanlagen, HD-Kameras mit Nachtsicht und smarte Zugangskontrolle — für Privathaushalt und Gewerbe.
        </p>

        <ul className="space-y-2 mb-6 text-sm">
          {[
            "Einbruchmeldeanlage (EMA) — geprüft & zertifiziert",
            "HD- & 4K-Kameras, Nachtsicht innen & außen",
            "24/7 Alarmierung, optional Leitstelle",
          ].map(f => (
            <li key={f} className="flex items-center gap-2.5 text-slate-300">
              <div className="w-4 h-4 rounded-full bg-red-500/20 border border-red-400/40 flex items-center justify-center shrink-0">
                <Check className="w-2.5 h-2.5 text-red-400" />
              </div>
              {f}
            </li>
          ))}
        </ul>

        {/* Mini proof strip */}
        <div className="flex gap-2 mb-6">
          {[
            { icon: Camera, label: "HD/4K" },
            { icon: Bell,   label: "24/7" },
            { icon: Lock,   label: "App-Zugang" },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-1.5 bg-white/8 border border-white/10 rounded-xl px-3 py-1.5 backdrop-blur-sm">
              <Icon className="w-3.5 h-3.5 text-red-400" />
              <span className="text-white text-xs font-semibold">{label}</span>
            </div>
          ))}
        </div>

        <Link
          href="/kontakt"
          className="group/btn inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white px-6 py-3 rounded-full text-sm font-bold hover:bg-white/18 hover:-translate-y-0.5 transition-all w-fit"
        >
          Sicherheitsberatung anfragen
          <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
        </Link>
      </div>
    </FadeUp>
  );
}

/* ── Card 3: PV & Energie (wide) ─────────────────────── */
function PVCard() {
  return (
    <FadeUp delay={0.2} className="relative overflow-hidden rounded-3xl group min-h-[320px]">
      <img
        src="/img-pv.jpg" alt=""
        className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/98 via-slate-950/85 to-slate-950/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />

      <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center gap-8 lg:gap-12 p-8 lg:p-10 h-full">

        {/* Left: main pitch */}
        <div className="flex-1 min-w-0">
          <span className="inline-flex items-center gap-1.5 bg-amber-500/15 border border-amber-400/30 text-amber-400 text-xs font-bold px-3 py-1.5 rounded-full mb-5">
            <Sun className="w-3 h-3" /> Photovoltaik & Energie
          </span>

          {/* Big claim */}
          <div className="mb-4">
            <div className="text-5xl md:text-6xl font-heading font-black text-white leading-none mb-1">
              Bis <span className="text-amber-400">−70 %</span>
            </div>
            <div className="text-slate-400 text-sm">weniger Stromkosten — typisches Eigenheim mit PV + Speicher</div>
          </div>

          <h3 className="text-xl md:text-2xl font-heading font-bold text-white mb-3 leading-tight">
            Strom selbst erzeugen — und kaum noch zahlen.
          </h3>
          <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-md">
            PV-Anlage, Batteriespeicher und Wallbox aus einer Hand — geplant, montiert und netzangemeldet. Komplett durch uns.
          </p>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/kontakt"
              className="inline-flex items-center gap-2 bg-amber-400 text-slate-950 px-6 py-3 rounded-full text-sm font-black hover:-translate-y-0.5 transition-all shadow-[0_0_28px_rgba(251,191,36,0.35)] hover:shadow-[0_0_40px_rgba(251,191,36,0.55)]"
            >
              <Zap className="w-4 h-4" /> Kostenlose PV-Berechnung
            </Link>
            <Link
              href="/leistungen/privatkunden/pv"
              className="inline-flex items-center gap-2 border border-white/20 text-slate-300 hover:text-white hover:border-white/40 px-6 py-3 rounded-full text-sm font-semibold transition-all"
            >
              Mehr erfahren <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Right: stats grid */}
        <div className="grid grid-cols-2 gap-3 shrink-0 w-full lg:w-auto">
          {[
            { value: "70 %",   sub: "Eigenverbrauch möglich",   icon: Sun,         color: "text-amber-400" },
            { value: "8 – 12", sub: "Jahre Amortisation",       icon: Clock,       color: "text-sky-400" },
            { value: "25 J.",  sub: "Herstellergarantie Panel",  icon: Star,        color: "text-amber-400" },
            { value: "BAFA",   sub: "Förderung beantragen wir",  icon: Euro,        color: "text-green-400" },
          ].map(({ value, sub, icon: Icon, color }) => (
            <div
              key={sub}
              className="bg-white/8 backdrop-blur-sm border border-white/10 rounded-2xl p-4 flex flex-col gap-1.5 min-w-[130px] hover:bg-white/12 transition-colors"
            >
              <Icon className={`w-4 h-4 ${color} shrink-0`} />
              <div className="text-2xl font-heading font-bold text-white">{value}</div>
              <div className="text-slate-400 text-xs leading-snug">{sub}</div>
            </div>
          ))}
        </div>
      </div>
    </FadeUp>
  );
}

/* ── Main export ─────────────────────────────────────── */
export function BuildingTech() {
  return (
    <section className="relative bg-slate-950 py-20 md:py-28 overflow-hidden">
      {/* Ambient glows */}
      <div className="absolute -left-32 top-1/3 w-[480px] h-[480px] bg-primary/6 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute -right-32 bottom-0 w-[400px] h-[400px] bg-amber-500/6 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">

        {/* Section header */}
        <FadeUp className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-slate-400 text-sm font-medium mb-5">
            <Lightbulb className="w-4 h-4 text-primary" />
            Ihr Zuhause — komplett aus einer Hand
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white leading-[1.1] mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-sky-300">Komfort.</span>
            {" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-300">Sicherheit.</span>
            {" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-yellow-200">Ersparnis.</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Drei Investitionen, die sich auszahlen — finanziell, im Alltag und für die Sicherheit Ihrer Familie.
          </p>
        </FadeUp>

        {/* Bento grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <SmartCard />
          <SicherheitCard />
          <div className="lg:col-span-2">
            <PVCard />
          </div>
        </div>

        {/* Bottom trust + wallbox strip */}
        <FadeUp delay={0.15} className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-3">
          {[
            { icon: Car,         text: "Wallbox-Installation",         sub: "inkl. BAFA-Förderberatung",         href: "/leistungen/privatkunden/wallbox", cta: "Wallbox anfragen" },
            { icon: TrendingDown, text: "E-Check & Prüfung",             sub: "VDE-Prüfplakette, offizielles Protokoll", href: "/leistungen/privatkunden/echeck",  cta: "E-Check buchen" },
            { icon: Battery,     text: "Zähleranlage modernisieren",    sub: "Smart-Meter-Vorbereitung inklusive",     href: "/leistungen/privatkunden/zaehler", cta: "Mehr erfahren" },
          ].map(({ icon: Icon, text, sub, href, cta }) => (
            <Link
              key={text}
              href={href}
              className="group flex items-center gap-4 bg-white/4 border border-white/10 rounded-2xl px-5 py-4 hover:bg-white/8 hover:border-white/20 transition-all"
            >
              <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/20 flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-white text-sm font-semibold">{text}</div>
                <div className="text-slate-500 text-xs">{sub}</div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-primary group-hover:translate-x-0.5 transition-all shrink-0" />
            </Link>
          ))}
        </FadeUp>
      </div>
    </section>
  );
}
