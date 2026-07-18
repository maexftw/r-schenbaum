import { useState, useRef } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "framer-motion";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/animations";
import {
  Phone, ArrowRight, Home as HomeIcon, Building2, Sun,
  Leaf, ShieldCheck, TrendingDown,
  Car, Zap, ClipboardCheck, Wifi, Star, Award, Clock, Users, Lightbulb,
  Factory, WrenchIcon, Network
} from "lucide-react";
import { BuildingTech } from "@/components/BuildingTech";

export function Home() {
  const [activeTab, setActiveTab] = useState<"privat" | "gewerbe">("privat");

  // ── Scroll tracking ──────────────────────────────────────
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: pageProgress } = useScroll();
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Scroll-progress bar (top of page)
  const scaleX = useSpring(pageProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  // Hero parallax
  const videoY     = useTransform(heroProgress, [0, 1], ["0%", "28%"]);
  const heroOpacity = useTransform(heroProgress, [0, 0.75], [1, 0]);
  const heroTextY   = useTransform(heroProgress, [0, 1], ["0%", "15%"]);

  const reviews = [
    { name: "Stefan Graf", text: "Der Monteur hat einwandfrei gearbeitet, war sehr sachkundig und umsichtig. Es wurde alles zur vollsten Zufriedenheit und schnell erledigt.", rating: 5 },
    { name: "Tina Kafol", text: "Sehr kompetente und kundenorientierte, herzliche Hilfe. Sehr zuverlässig und schnell vor Ort. Starke Professionalität.", rating: 5 },
    { name: "Ines Evers", text: "Sehr zuverlässige und kundenorientierte Firma. Auch in dringenden Fällen schnell vor Ort.", rating: 5 },
  ];

  const services = [
    { id: "wallbox",     icon: Car,        title: "Wallbox-Installation",                    desc: "11/22 kW Laden mit PV-Überschussladen & Lastmanagement — persönliche Beratung inklusive.",     img: "/img-wallbox.jpg",     href: "/leistungen/privatkunden/wallbox" },
    { id: "pv",         icon: Sun,        title: "Photovoltaik & Energie",                  desc: "Individuelle PV-Planung, Speicher & vollständige Netzanmeldung aus einer Hand.",                 img: "/img-pv.jpg",          href: "/leistungen/privatkunden/pv" },
    { id: "smarthome",  icon: Wifi,       title: "Gebäudesteuerung (Smart Home)",           desc: "Licht, Jalousien, Rauchmelder und Türkommunikation — alles vernetzt.",                          img: "/img-smarthome.jpg",   href: "/leistungen/privatkunden/smarthome" },
    { id: "alarmanlagen",icon: ShieldCheck,title: "Alarmanlagen & Kameras",                 desc: "VdS-zertifizierter Einbruchschutz, HD-Kameras & smarte Zugangskontrolle.",                     img: "/img-alarmanlagen.jpg",href: "/leistungen/privatkunden/alarmanlagen" },
    { id: "zaehler",    icon: Zap,        title: "Zähleranlage",                            desc: "Modernisierung auf aktuellem Standard — inklusive Smart-Meter-Vorbereitung.",                   img: "/img-zaehler.jpg",     href: "/leistungen/privatkunden/zaehler" },
    { id: "lichtplanung",icon: Lightbulb, title: "Lichtplanung & Beleuchtung",              desc: "Individuelle Lichtkonzepte mit dimmbarer LED-Technik — stimmungsvoll und energieeffizient.",   img: "/img-haus.jpg",        href: "/leistungen/privatkunden/lichtplanung" },
  ];

  const commercialServices = [
    { id: "objekt",     icon: Building2,    title: "Objektbetreuung",                         desc: "Zuverlässige Elektrobetreuung für Hausverwaltungen, Gewerbeimmobilien und Wohnanlagen.",       img: "/img-mehrfamilienhaus.jpg", href: "/leistungen/gewerbe/objekt" },
    { id: "industrie",  icon: Factory,      title: "Industrie & Gewerbe",                     desc: "Starkstrominstallationen, Maschinenanbindung und komplette Betriebselektrik nach Maß.",        img: "/img-industrie.jpg",   href: "/leistungen/gewerbe/industrie" },
    { id: "echeck",     icon: ClipboardCheck,title: "E-Check & Geräteprüfung",                desc: "Pflichtprüfung nach DGUV V3 mit Protokoll und Plakette — für Betriebe und Vermieter.",        img: "/img-echeck.jpg",      href: "/leistungen/gewerbe/echeck" },
    { id: "alarmanlagen-gewerbe",icon: ShieldCheck,title: "Alarmanlagen & Videoüberwachung", desc: "VdS-zertifizierte Einbruchmeldeanlage, 4K-IP-Kameras & 24/7-Leitstellenaufschaltung.",        img: "/img-alarmanlagen.jpg",href: "/leistungen/gewerbe/alarmanlagen-gewerbe" },
    { id: "netzwerk-gewerbe",icon: Network, title: "Netzwerktechnik",                         desc: "Strukturierte Netzwerkinfrastruktur für Büros, Hallen und Industriegebäude — Glasfaser & Kupfer.", img: "/img-netzwerk.jpg", href: "/leistungen/gewerbe/netzwerk-gewerbe" },
    { id: "baustrom",   icon: Zap,          title: "Baustromverteiler",                       desc: "Normgerechte Baustromversorgung mit CEE-Steckdosen — Installation, Anschluss und Abnahme.",   img: "/img-baustromverteiler.jpg", href: "/leistungen/gewerbe/baustrom" },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background">

      {/* ── SCROLL PROGRESS BAR ────────────────────────────── */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-primary z-[200] origin-left"
        style={{ scaleX }}
      />

      {/* ── SECTION 1: HERO ────────────────────────────────── */}
      <section ref={heroRef} className="relative min-h-[100dvh] flex items-center overflow-hidden">
        {/* Background video — parallax */}
        <motion.video
          className="absolute inset-0 z-0 w-full h-full object-cover"
          style={{ y: videoY }}
          src="/hero-gebaeudetechnik.mp4"
          autoPlay
          muted
          loop
          playsInline
          poster="/img-hero-home.jpg"
        />
        {/* Gradient: strong white on left, fades to semi-transparent on right */}
        <div className="absolute inset-0 z-[1] bg-gradient-to-r from-background via-background/85 to-background/30" />
        {/* Bottom fade */}
        <div className="absolute inset-0 z-[1] bg-gradient-to-t from-background/50 via-transparent to-transparent" />
        {/* Subtle top vignette */}
        <div className="absolute inset-0 z-[1] bg-gradient-to-b from-background/40 via-transparent to-transparent" />

        <motion.div
          style={{ opacity: heroOpacity, y: heroTextY }}
          className="container mx-auto px-4 md:px-6 relative z-10 w-full pt-28 pb-20"
        >
          <div className="max-w-2xl">
            <FadeIn delay={0.05}>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-semibold mb-6">
                <Award className="w-4 h-4" /> Meisterbetrieb · Dortmund & Umgebung
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold tracking-tight text-foreground leading-[1.1] mb-5">
                Ihr Elektriker<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-sky-500">
                  für Dortmund.
                </span>
              </h1>
            </FadeIn>

            <FadeIn delay={0.2}>
              <p className="text-xl text-muted-foreground mb-8 max-w-xl leading-relaxed">
                Wallbox, PV-Anlage, Gebäudesteuerung, Alarmanlage — maßgeschneiderte Elektrolösungen für Ihr Zuhause und Ihren Betrieb. Sauber. Zuverlässig. Persönlich.
              </p>
            </FadeIn>

            <FadeIn delay={0.25} className="flex flex-wrap items-center gap-6 mb-10">
              {[
                { value: "50+", label: "Jahre Erfahrung" },
                { value: "seit 1974", label: "Familienunternehmen" },
              ].map(({ value, label }, i) => (
                <div key={i} className="flex items-center gap-3">
                  {i > 0 && <div className="w-px h-7 bg-border hidden sm:block" />}
                  <span className="text-2xl font-heading font-bold text-primary">{value}</span>
                  <span className="text-sm text-muted-foreground">{label}</span>
                </div>
              ))}
            </FadeIn>

            <FadeIn delay={0.3} className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/kontakt"
                className="group flex items-center justify-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-bold shadow-[0_4px_24px_rgba(0,156,223,0.35)] hover:shadow-[0_4px_32px_rgba(0,156,223,0.55)] hover:-translate-y-0.5 transition-all duration-300"
              >
                <ArrowRight className="w-5 h-5" />
                Jetzt anfragen
              </Link>
              <Link
                href="/leistungen"
                className="group flex items-center justify-center gap-2 bg-white border border-border text-foreground px-8 py-4 rounded-full font-bold hover:border-primary/40 hover:shadow-md transition-all duration-300"
              >
                Leistungen entdecken
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </FadeIn>
          </div>
        </motion.div>

        {/* Floating phone button */}
        <a
          href="tel:023048499"
          className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-primary text-white shadow-[0_4px_20px_rgba(0,156,223,0.5)] hover:scale-110 transition-transform"
        >
          <div className="absolute inset-0 rounded-full border-2 border-primary animate-pulse-ring pointer-events-none" />
          <Phone className="w-5 h-5" />
        </a>
      </section>

      {/* ── SECTION 2: MARQUEE ─────────────────────────────── */}
      <section className="py-5 border-y border-border bg-white overflow-hidden relative shadow-sm">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10" />
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex gap-10 items-center px-6">
              {[
                "Meisterbetrieb",
                "E-Check zertifiziert",
                "Regional aus Dortmund",
                "Netzanmeldung",
                "Installation nach neuesten Regeln & Technik",
                "50 Jahre Erfahrung",
                "Schnelle Reaktionszeiten",
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 text-muted-foreground whitespace-nowrap text-sm font-medium">
                  <span className="text-primary font-bold">⚡</span>
                  {item}
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ── SECTION 3: WARUM RÜSCHENBAUM ───────────────────── */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-4" staggerDelay={0.12}>
            {[
              { icon: Award,       title: "Meisterbetrieb",              desc: "Geprüfte Qualität & Fachkompetenz" },
              { icon: Clock,       title: "Schneller Einsatz",           desc: "Kurze Reaktionszeiten vor Ort" },
              { icon: Users,       title: "Persönlicher Ansprechpartner",desc: "Ein Ansprechpartner für alles" },
              { icon: ShieldCheck, title: "Normgerechte Installation",   desc: "Nach aktuellen Vorschriften & Normen" },
            ].map(({ icon: Icon, title, desc }) => (
              <StaggerItem key={title}>
                <div className="bg-white rounded-2xl border border-border p-6 flex flex-col items-center text-center gap-3 hover:border-primary/30 hover:shadow-md transition-all duration-300 h-full">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="font-heading font-bold text-sm">{title}</div>
                  <div className="text-xs text-muted-foreground leading-snug">{desc}</div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ── SECTION 4: LEISTUNGEN GRID MIT TAB ─────────────── */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6">

          {/* Header */}
          <FadeIn className="text-center mb-10">
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Unsere Leistungen</p>
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">Was wir für Sie tun</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Vom Einfamilienhaus bis zum Gewerbebetrieb — alles aus einer Hand, mit einem Ansprechpartner.
            </p>
          </FadeIn>

          {/* Tab Toggle */}
          <FadeIn className="flex justify-center mb-12">
            <div className="relative flex bg-slate-100 border border-border rounded-full p-1.5 gap-1">
              {/* Sliding background */}
              <motion.div
                layoutId="tab-indicator"
                className="absolute inset-y-1.5 rounded-full bg-white shadow-sm border border-border/60"
                style={{
                  left: activeTab === "privat" ? "6px" : "50%",
                  right: activeTab === "privat" ? "50%" : "6px",
                }}
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
              <button
                onClick={() => setActiveTab("privat")}
                className={`relative z-10 flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold transition-colors duration-200 ${
                  activeTab === "privat" ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <HomeIcon className="w-4 h-4" />
                Privatkunden
              </button>
              <button
                onClick={() => setActiveTab("gewerbe")}
                className={`relative z-10 flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold transition-colors duration-200 ${
                  activeTab === "gewerbe" ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Building2 className="w-4 h-4" />
                Gewerbe & Industrie
              </button>
            </div>
          </FadeIn>

          {/* Cards */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {(activeTab === "privat" ? services : commercialServices).map((s) => (
                <Link
                  key={s.id}
                  href={s.href}
                  className="group flex flex-col h-full bg-white rounded-3xl border border-border overflow-hidden hover:border-primary/30 hover:shadow-[0_8px_32px_rgba(0,156,223,0.12)] transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="h-48 overflow-hidden relative shrink-0">
                    <img
                      src={s.img}
                      alt={s.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <div className="absolute bottom-3 left-3 w-9 h-9 rounded-full bg-primary flex items-center justify-center shadow-lg">
                      <s.icon className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="font-heading font-bold text-lg mb-2 group-hover:text-primary transition-colors">{s.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed flex-1">{s.desc}</p>
                    <div className="flex items-center gap-1 text-primary text-sm font-semibold mt-4">
                      Mehr erfahren <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* CTA — wechselt mit Tab */}
          <div className="text-center mt-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab + "-cta"}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                <Link
                  href={activeTab === "privat" ? "/leistungen/privatkunden" : "/leistungen/gewerbe"}
                  className="inline-flex items-center gap-2 border border-border bg-white text-foreground px-8 py-3.5 rounded-full font-semibold hover:border-primary/40 hover:shadow-md transition-all"
                >
                  Alle {activeTab === "privat" ? "Privatkunden-" : "Gewerbe-"}Leistungen ansehen
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* ── SECTION 5: SMART HOME (ANIMATED HOUSE) ─────────── */}
      <BuildingTech activeTab={activeTab} />

      {/* ── SECTION 6: PRIVAT / GEWERBE SPLIT ──────────────── */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <FadeIn className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-3">Für wen arbeiten wir?</h2>
            <p className="text-muted-foreground">Ob privat oder Betrieb — wir haben die passende Lösung.</p>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FadeIn delay={0.1}>
              <Link href="/leistungen/privatkunden" className="group block h-full bg-white rounded-3xl p-10 border border-border hover:border-primary/40 hover:shadow-[0_8px_32px_rgba(0,156,223,0.1)] transition-all duration-300 hover:-translate-y-1">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                  <HomeIcon className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-heading font-bold mb-3">Privatkunden</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">Wallbox, Gebäudesteuerung, PV-Anlagen, E-Check und mehr für Ihr Zuhause.</p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {["Wallbox", "Gebäudesteuerung", "PV-Planung", "E-Check", "Zähleranlage", "Alarmanlagen"].map(tag => (
                    <span key={tag} className="bg-primary/8 text-primary text-xs font-medium px-3 py-1 rounded-full border border-primary/15">{tag}</span>
                  ))}
                </div>
                <div className="flex items-center gap-2 text-primary font-bold group-hover:gap-3 transition-all">
                  Privat-Leistungen <ArrowRight className="w-5 h-5" />
                </div>
              </Link>
            </FadeIn>

            <FadeIn delay={0.2}>
              <Link href="/leistungen/gewerbe" className="group block h-full bg-white rounded-3xl p-10 border border-border hover:border-primary/40 hover:shadow-[0_8px_32px_rgba(0,156,223,0.1)] transition-all duration-300 hover:-translate-y-1">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                  <Building2 className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-heading font-bold mb-3">Gewerbe & Industrie</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">Objektbetreuung, Industrieinstallation, Beleuchtungsplanung & Videoüberwachung.</p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {["Objektbetreuung", "Industrie", "Beleuchtung", "Steuerungstechnik", "Alarmanlagen"].map(tag => (
                    <span key={tag} className="bg-primary/8 text-primary text-xs font-medium px-3 py-1 rounded-full border border-primary/15">{tag}</span>
                  ))}
                </div>
                <div className="flex items-center gap-2 text-primary font-bold group-hover:gap-3 transition-all">
                  Gewerbe-Leistungen <ArrowRight className="w-5 h-5" />
                </div>
              </Link>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── SECTION 9: PROCESS ─────────────────────────────── */}
      <section className="py-20 bg-white border-t border-border">
        <div className="container mx-auto px-4 md:px-6">
          <FadeIn className="text-center mb-16">
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Ihr Weg zum Projekt</p>
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">So einfach geht's</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">In 4 klaren Schritten zu Ihrem Wunschprojekt.</p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {/* Animated connector line */}
            <div className="hidden md:block absolute top-8 left-[12%] right-[12%] h-px bg-border overflow-hidden">
              <motion.div
                className="h-full bg-primary origin-left"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.3 }}
              />
            </div>
            <StaggerContainer className="contents" staggerDelay={0.15}>
              {[
                { n: 1, title: "Anfrage", desc: "Rufen Sie uns an oder schreiben Sie uns — wir melden uns innerhalb von 24 h." },
                { n: 2, title: "Vor-Ort-Termin", desc: "Wir kommen zu Ihnen, schauen uns die Situation an und beraten Sie persönlich." },
                { n: 3, title: "Transparentes Angebot", desc: "Sie erhalten ein verbindliches Angebot ohne versteckte Kosten." },
                { n: 4, title: "Montage & Übergabe", desc: "Fachgerechte Ausführung, sorgfältige Übergabe und vollständige Dokumentation." },
              ].map((step) => (
                <StaggerItem key={step.n} className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-white border-2 border-primary text-primary flex items-center justify-center text-xl font-heading font-bold mb-5 shadow-[0_0_0_6px_hsl(var(--background))] relative z-10">
                    {step.n}
                  </div>
                  <h3 className="text-lg font-heading font-bold mb-2">{step.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* ── SECTION 10: PARTNER LOGOS ──────────────────────── */}
      <section className="py-16 bg-background border-t border-border">
        <div className="container mx-auto px-4 md:px-6">
          <FadeIn className="text-center mb-10">
            <p className="text-xs font-heading font-semibold text-muted-foreground uppercase tracking-widest mb-2">Unsere Markenpartner</p>
            <p className="text-sm text-muted-foreground">Wir setzen ausschließlich auf geprüfte Qualitätsprodukte führender Hersteller</p>
          </FadeIn>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { src: "/brands/hager-real.png",       alt: "Hager",       desc: "Elektroinstallation" },
              { src: "/brands/busch-jaeger-real.png", alt: "Busch-Jäger", desc: "Schalter & Systeme" },
              { src: "/brands/telenot-real.png",      alt: "TeleNot",     desc: "Sicherheitstechnik" },
              { src: "/brands/siedle-real.svg",       alt: "Siedle",      desc: "Türkommunikation" },
              { src: "/brands/bega-real.png",         alt: "BEGA",        desc: "Lichttechnik" },
              { src: "/brands/eltako-real.png",       alt: "Eltako",      desc: "Gebäudeautomation" },
              { src: "/brands/knx-real.png",          alt: "KNX",         desc: "Smart Home Standard" },
              { src: "/brands/trilux-real.png",       alt: "Trilux",      desc: "Lichttechnik" },
              { src: "/brands/mennekes-real.png",     alt: "Mennekes",    desc: "Wallbox & Ladestationen" },
            ].map((brand, idx) => (
              <FadeIn key={idx} delay={idx * 0.05}>
                <div className="group flex flex-col items-center gap-3 bg-white hover:bg-gray-50 rounded-2xl p-5 border border-border hover:border-primary/20 hover:shadow-[0_4px_20px_rgba(0,0,0,0.07)] transition-all duration-300">
                  <img
                    src={brand.src}
                    alt={brand.alt}
                    className="h-10 w-auto object-contain"
                    draggable={false}
                  />
                  <span className="text-xs text-muted-foreground font-medium text-center">{brand.desc}</span>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 11: REVIEWS ────────────────────────────── */}
      <section className="py-20 bg-white border-t border-border">
        <div className="container mx-auto px-4 md:px-6">
          <FadeIn className="text-center mb-12">
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Kundenstimmen</p>
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">Das sagen unsere Kunden</h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((rev, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="bg-background border border-border p-8 rounded-3xl flex flex-col justify-between hover:border-primary/20 hover:shadow-md transition-all">
                  <div>
                    <div className="flex text-primary mb-4 text-lg">
                      {[...Array(rev.rating)].map((_, j) => <Star key={j} className="w-5 h-5 fill-primary" />)}
                    </div>
                    <p className="text-muted-foreground leading-relaxed mb-6 italic">„{rev.text}"</p>
                  </div>
                  <div className="font-heading font-bold text-foreground">{rev.name}</div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 12: CTA ────────────────────────────────── */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(0,0,0,0.15)_0%,transparent_60%)]" />
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <FadeIn direction="none">
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, margin: "-8%" }}
              transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
            >
            <h2 className="text-4xl md:text-6xl font-heading font-bold mb-6 text-white">
              Bereit für Ihr Projekt?
            </h2>
            <p className="text-blue-100 text-xl max-w-2xl mx-auto mb-10">
              Kostenlose Beratung — wir melden uns innerhalb von 24 Stunden.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/kontakt"
                className="inline-flex items-center gap-3 bg-white text-primary px-10 py-5 rounded-full text-xl font-bold shadow-[0_8px_32px_rgba(0,0,0,0.2)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.25)] hover:-translate-y-1 transition-all duration-300"
              >
                <ArrowRight className="w-6 h-6" />
                Jetzt anfragen
              </Link>
              <a
                href="tel:023048499"
                className="inline-flex items-center gap-2 text-blue-100 hover:text-white transition-colors text-lg font-medium"
              >
                <Phone className="w-5 h-5" /> 02304 / 8499
              </a>
            </div>
            </motion.div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
