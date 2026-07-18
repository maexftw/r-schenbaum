import { Link } from "wouter";
import { motion } from "framer-motion";
import {
  Wifi, ShieldCheck, Sun, ArrowRight,
  Check, TrendingDown, Battery, Car, Zap,
  Camera, Lock, Bell, Lightbulb, Cpu
} from "lucide-react";

/* ── shared fade-up wrapper ──────────────────────────── */
function FadeUp({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8%" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ── Pill badge ──────────────────────────────────────── */
function Pill({ icon: Icon, label, color }: { icon: React.ElementType; label: string; color: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${color}`}>
      <Icon className="w-3 h-3" /> {label}
    </span>
  );
}

/* ── Feature row ─────────────────────────────────────── */
function Feat({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-center gap-2.5 text-slate-300 text-sm">
      <Check className="w-3.5 h-3.5 text-primary shrink-0" />
      {children}
    </li>
  );
}

/* ── Smart Home card ─────────────────────────────────── */
function SmartHomeCard() {
  return (
    <FadeUp delay={0.05} className="relative overflow-hidden rounded-3xl group h-full min-h-[480px]">
      {/* Photo bg */}
      <img
        src="/img-smarthome.jpg"
        alt="Smart Home"
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-slate-950/10" />
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-transparent" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end p-7">
        {/* Badge */}
        <div className="mb-4">
          <Pill icon={Wifi} label="Smart Home" color="border-primary/40 text-primary bg-primary/10" />
        </div>

        {/* Headline */}
        <h3 className="text-2xl md:text-3xl font-heading font-bold text-white mb-2 leading-tight">
          Vollständig vernetzt.
        </h3>
        <p className="text-slate-400 text-sm leading-relaxed mb-5 max-w-sm">
          Licht, Jalousien, Heizung, Türklingel — alles reagiert auf Sie. Per App, Stimme oder Zeitplan.
        </p>

        <ul className="space-y-2 mb-6">
          <Feat>Licht- & Jalousiensteuerung</Feat>
          <Feat>Video-Türklingel & Sprechanlage</Feat>
          <Feat>Rauchmelder & Sensornetz</Feat>
          <Feat>Smart Meter & Energiemanagement</Feat>
        </ul>

        {/* Floating stat chip */}
        <div className="flex items-center gap-3 mb-6">
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl px-4 py-2.5">
            <Cpu className="w-4 h-4 text-primary" />
            <span className="text-white text-xs font-semibold">KNX / Busch-Jäger kompatibel</span>
          </div>
        </div>

        <Link
          href="/leistungen/privatkunden/smarthome"
          className="group/btn inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-full text-sm font-bold w-fit shadow-[0_0_24px_rgba(0,156,223,0.4)] hover:shadow-[0_0_36px_rgba(0,156,223,0.6)] hover:-translate-y-0.5 transition-all"
        >
          Smart Home entdecken
          <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
        </Link>
      </div>
    </FadeUp>
  );
}

/* ── Sicherheit card ─────────────────────────────────── */
function SicherheitCard() {
  return (
    <FadeUp delay={0.12} className="relative overflow-hidden rounded-3xl group h-full min-h-[480px]">
      {/* Photo bg */}
      <img
        src="/img-alarmanlagen.jpg"
        alt="Sicherheitstechnik"
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/65 to-slate-950/15" />
      <div className="absolute inset-0 bg-gradient-to-br from-red-950/30 via-transparent to-transparent" />

      {/* Live indicator */}
      <div className="absolute top-5 right-5 flex items-center gap-2 bg-black/40 backdrop-blur-sm border border-white/10 rounded-full px-3 py-1.5">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
        </span>
        <span className="text-white text-xs font-semibold">Geschützt</span>
      </div>

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end p-7">
        <div className="mb-4">
          <Pill icon={ShieldCheck} label="Sicherheitstechnik" color="border-red-400/40 text-red-400 bg-red-500/10" />
        </div>

        <h3 className="text-2xl md:text-3xl font-heading font-bold text-white mb-2 leading-tight">
          Sicher. Geschützt.
        </h3>
        <p className="text-slate-400 text-sm leading-relaxed mb-5 max-w-sm">
          VdS-zertifizierter Einbruchschutz, HD-Kameras und smarte Zugangskontrolle — rund um die Uhr.
        </p>

        <ul className="space-y-2 mb-6">
          <Feat>VdS-Einbruchmeldeanlage (EMA)</Feat>
          <Feat>HD- & 4K-Kameras mit Nachtsicht</Feat>
          <Feat>24/7 Alarmierungszentrale</Feat>
          <Feat>Code, Transponder oder App</Feat>
        </ul>

        {/* Mini icon grid */}
        <div className="flex gap-2 mb-6">
          {[
            { icon: ShieldCheck, label: "VdS" },
            { icon: Camera,      label: "HD/4K" },
            { icon: Bell,        label: "24/7" },
            { icon: Lock,        label: "Zugang" },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex flex-col items-center gap-1 bg-white/8 backdrop-blur-sm border border-white/10 rounded-xl px-3 py-2 text-center">
              <Icon className="w-4 h-4 text-red-400" />
              <span className="text-white text-[10px] font-semibold">{label}</span>
            </div>
          ))}
        </div>

        <Link
          href="/leistungen/privatkunden/alarmanlagen"
          className="group/btn inline-flex items-center gap-2 bg-white/12 backdrop-blur-sm border border-white/20 text-white px-6 py-3 rounded-full text-sm font-bold w-fit hover:bg-white/20 hover:border-white/30 hover:-translate-y-0.5 transition-all"
        >
          Sicherheitsberatung anfragen
          <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
        </Link>
      </div>
    </FadeUp>
  );
}

/* ── PV / Energie card (wide) ────────────────────────── */
function PVCard() {
  const stats = [
    { value: "70 %",   label: "Eigenverbrauch möglich",  icon: Zap },
    { value: "0 €",    label: "Stromrechnung im Sommer", icon: TrendingDown },
    { value: "25 J.",  label: "Herstellergarantie Panel", icon: Sun },
    { value: "100 %",  label: "Netzanmeldung durch uns",  icon: Battery },
  ];

  return (
    <FadeUp delay={0.2} className="relative overflow-hidden rounded-3xl group min-h-[340px] lg:min-h-[300px]">
      {/* Photo bg */}
      <img
        src="/img-pv.jpg"
        alt="Photovoltaik & Energie"
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/98 via-slate-950/80 to-slate-950/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-br from-amber-950/20 via-transparent to-transparent" />

      <div className="relative z-10 h-full flex flex-col justify-center px-8 py-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-10 items-center">

          {/* Left: text */}
          <div>
            <div className="mb-4">
              <Pill icon={Sun} label="Photovoltaik & Energie" color="border-amber-400/40 text-amber-400 bg-amber-500/10" />
            </div>
            <h3 className="text-2xl md:text-4xl font-heading font-bold text-white mb-3 leading-tight">
              Die Welt von morgen —{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-yellow-200">
                heute installiert.
              </span>
            </h3>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed mb-6 max-w-lg">
              PV-Anlage, Batteriespeicher und Wallbox als Einheit — geplant, montiert und netzangemeldet. Aus einer Hand, aus Dortmund.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/kontakt"
                className="inline-flex items-center gap-2 bg-amber-400 text-slate-950 px-6 py-3 rounded-full text-sm font-bold hover:-translate-y-0.5 transition-all shadow-[0_0_24px_rgba(251,191,36,0.3)]"
              >
                <ArrowRight className="w-4 h-4" /> PV-Beratung anfragen
              </Link>
              <Link
                href="/leistungen/privatkunden/pv"
                className="inline-flex items-center gap-2 border border-white/20 text-slate-300 hover:text-white hover:border-white/40 px-6 py-3 rounded-full text-sm font-semibold transition-all"
              >
                Mehr erfahren <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right: stat grid */}
          <div className="grid grid-cols-2 gap-3 shrink-0">
            {stats.map(({ value, label, icon: Icon }) => (
              <div
                key={label}
                className="bg-white/8 backdrop-blur-sm border border-white/12 rounded-2xl p-4 flex flex-col gap-1.5 min-w-[130px]"
              >
                <Icon className="w-4 h-4 text-amber-400" />
                <div className="text-2xl font-heading font-bold text-white">{value}</div>
                <div className="text-slate-400 text-xs leading-snug">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </FadeUp>
  );
}

/* ── Main export ─────────────────────────────────────── */
export function BuildingTech() {
  return (
    <section className="bg-slate-950 py-20 md:py-28">
      {/* Ambient glows */}
      <div className="pointer-events-none">
        <div className="absolute left-0 w-[500px] h-[400px] bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute right-0 w-[400px] h-[300px] bg-amber-500/5 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">

        {/* Section header */}
        <FadeUp className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-slate-400 text-sm font-medium mb-5">
            <Lightbulb className="w-4 h-4 text-primary" />
            Ihr Zuhause — komplett aus einer Hand
          </div>
          <h2 className="text-4xl md:text-6xl font-heading font-bold text-white leading-[1.1]">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-sky-400">Vernetzt.</span>
            {" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-300">Sicher.</span>
            {" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-yellow-200">Zukunftssicher.</span>
          </h2>
          <p className="text-slate-400 text-lg mt-4 max-w-2xl mx-auto">
            Drei Leistungsbereiche, ein Ansprechpartner — Elektrotechnik Rüschenbaum plant und realisiert Ihr modernes Zuhause.
          </p>
        </FadeUp>

        {/* Bento grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <SmartHomeCard />
          <SicherheitCard />
          <div className="lg:col-span-2">
            <PVCard />
          </div>
        </div>

        {/* Bottom CTA strip */}
        <FadeUp delay={0.15} className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 bg-white/4 border border-white/10 rounded-2xl px-6 py-4">
          <div className="flex items-center gap-3">
            <Car className="w-5 h-5 text-primary shrink-0" />
            <span className="text-slate-300 text-sm">
              <strong className="text-white">Wallbox-Installation</strong> — BAFA-Förderung & PV-Überschussladen inklusive
            </span>
          </div>
          <Link
            href="/leistungen/privatkunden/wallbox"
            className="group inline-flex items-center gap-2 bg-primary/15 border border-primary/30 text-primary hover:bg-primary hover:text-white px-5 py-2.5 rounded-full text-sm font-bold transition-all whitespace-nowrap"
          >
            Wallbox anfragen <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </FadeUp>
      </div>
    </section>
  );
}
