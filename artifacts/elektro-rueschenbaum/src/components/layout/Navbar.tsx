import { Link, useLocation } from "wouter";
import { motion, useScroll, AnimatePresence } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import {
  Phone, Mail, Menu, X, ChevronDown, Building2, Home as HomeIcon, LayoutGrid,
  Car, Sun, Wifi, ShieldCheck, ClipboardCheck, Zap,
  BriefcaseBusiness, Factory, Lightbulb, WrenchIcon, Network
} from "lucide-react";

const privateServices = [
  { id: "wallbox",      icon: Car,           title: "Wallbox-Installation" },
  { id: "pv",           icon: Sun,           title: "PV-Anlage & Energie" },
  { id: "smarthome",    icon: Wifi,          title: "Gebäudesteuerung" },
  { id: "alarmanlagen", icon: ShieldCheck,   title: "Alarmanlagen & Kameras" },
  { id: "zaehler",      icon: Zap,           title: "Zähleranlage" },
  { id: "lichtplanung", icon: Lightbulb,     title: "Lichtplanung" },
  { id: "netzwerk",     icon: Network,       title: "Netzwerktechnik" },
  { id: "installation", icon: WrenchIcon,    title: "Installationsarbeiten" },
];

const commercialServices = [
  { id: "objekt",              icon: BriefcaseBusiness, title: "Objektbetreuung" },
  { id: "industrie",           icon: Factory,           title: "Industrie-Installation" },
  { id: "beleuchtung",         icon: Lightbulb,         title: "Beleuchtungsplanung" },
  { id: "alarmanlagen-gewerbe",icon: ShieldCheck,       title: "Alarmanlagen" },
  { id: "steuerung",           icon: WrenchIcon,        title: "Steuerungstechnik" },
  { id: "netzwerk-gewerbe",    icon: Network,           title: "Netzwerktechnik" },
  { id: "echeck",              icon: ClipboardCheck,    title: "E-Check & Geräteprüfung" },
  { id: "baustrom",            icon: Zap,               title: "Baustromverteiler" },
];

export function Navbar() {
  const [location] = useLocation();
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [leistungenOpen, setLeistungenOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => scrollY.on("change", v => setIsScrolled(v > 50)), [scrollY]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node))
        setLeistungenOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  useEffect(() => { setLeistungenOpen(false); setIsMobileMenuOpen(false); }, [location]);

  const navLink = "text-sm font-medium transition-colors hover:text-primary relative";
  const activeColor = (path: string) => location === path || (path !== "/" && location.startsWith(path))
    ? "text-primary" : "text-foreground/70";

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* ── Top Hiring Announcement Bar ── */}
      <div className="bg-slate-900 text-white text-xs py-2 px-4 border-b border-white/10 flex items-center justify-center gap-2 shadow-sm">
        <span className="inline-flex items-center gap-1 bg-[#009CDF] text-white px-2 py-0.5 rounded-full font-bold uppercase tracking-wider text-[10px]">
          <Zap className="w-3 h-3 text-amber-300 fill-amber-300 animate-pulse" /> Karriere
        </span>
        <span className="hidden sm:inline">Wir suchen Verstärkung! <strong>Elektroniker (m/w/d) &amp; Auszubildende</strong> gesucht</span>
        <span className="sm:hidden"><strong>Elektroniker (m/w/d)</strong> gesucht</span>
        <Link href="/karriere" className="underline font-bold text-[#009CDF] hover:text-white transition-colors ml-1">
          Jetzt bewerben &rarr;
        </Link>
      </div>

      {/* ── Main Nav ── */}
      <div className={`transition-all duration-300 ${
        isScrolled
          ? "py-2 bg-white/98 backdrop-blur-md border-b border-border shadow-sm"
          : "py-3 bg-white/95 backdrop-blur-sm border-b border-border/40"
      }`}>
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">

        {/* ── Logo ── */}
        <Link
          href="/"
          onClick={(e) => {
            if (location === "/") {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
          className="flex items-center gap-3 group shrink-0 cursor-pointer"
        >
          <div className="relative">
            <img
              src="/logo.png"
              alt="Elektrotechnik Rüschenbaum"
              className="h-10 md:h-12 w-auto object-contain"
            />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-heading font-bold text-base md:text-lg tracking-tight text-foreground group-hover:text-primary transition-colors">
              Rüschenbaum
            </span>
            <span className="text-[10px] font-semibold tracking-[0.18em] uppercase text-primary">
              Elektrotechnik
            </span>
          </div>
        </Link>

        {/* ── Desktop Nav ── */}
        <nav className="hidden lg:flex items-center gap-7">
          <Link href="/" className={`${navLink} ${activeColor("/")}`}>
            Startseite
            {location === "/" && <motion.div layoutId="nav-bar" className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full" />}
          </Link>

          {/* Leistungen Mega-Dropdown */}
          <div
            ref={dropdownRef}
            className="relative py-3"
            onMouseEnter={() => setLeistungenOpen(true)}
            onMouseLeave={() => setLeistungenOpen(false)}
          >
            <button
              onClick={() => setLeistungenOpen(v => !v)}
              className={`${navLink} ${activeColor("/leistungen")} flex items-center gap-1`}
            >
              Leistungen
              <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${leistungenOpen ? "rotate-180" : ""}`} />
              {location.startsWith("/leistungen") && <motion.div layoutId="nav-bar" className="absolute -bottom-1 left-0 right-16 h-0.5 bg-primary rounded-full" />}
            </button>

            <AnimatePresence>
              {leistungenOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.97 }}
                  transition={{ duration: 0.18 }}
                  className="absolute top-full left-1/2 -translate-x-1/2 w-[600px] bg-white border border-border rounded-2xl shadow-2xl overflow-hidden mt-1"
                >
                  {/* Alle Leistungen */}
                  <Link
                    href="/leistungen"
                    className="flex items-center gap-3 px-5 py-3.5 bg-primary/5 border-b border-border hover:bg-primary/10 transition-colors"
                  >
                    <div className="w-8 h-8 rounded-lg bg-primary/15 flex items-center justify-center shrink-0">
                      <LayoutGrid className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <span className="font-semibold text-sm text-foreground">Alle Leistungen</span>
                      <span className="text-xs text-muted-foreground ml-2">— Übersicht des gesamten Portfolios</span>
                    </div>
                  </Link>

                  {/* Two-column grid */}
                  <div className="grid grid-cols-2 gap-0">
                    {/* Privatkunden */}
                    <div className="p-4 border-r border-border">
                      <Link
                        href="/leistungen/privatkunden"
                        className="flex items-center gap-2 mb-3 hover:text-primary transition-colors group"
                      >
                        <div className="w-6 h-6 rounded-md bg-primary/10 flex items-center justify-center">
                          <HomeIcon className="w-3.5 h-3.5 text-primary" />
                        </div>
                        <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground group-hover:text-primary">Privatkunden</span>
                      </Link>
                      <div className="space-y-0.5">
                        {privateServices.map(s => (
                          <Link
                            key={s.id}
                            href={`/leistungen/privatkunden/${s.id}`}
                            className="flex items-center gap-2.5 px-2 py-2 rounded-lg hover:bg-primary/6 hover:text-primary transition-colors text-foreground/80 group"
                          >
                            <s.icon className="w-3.5 h-3.5 text-primary/70 shrink-0" />
                            <span className="text-sm">{s.title}</span>
                          </Link>
                        ))}
                      </div>
                    </div>

                    {/* Gewerbe */}
                    <div className="p-4">
                      <Link
                        href="/leistungen/gewerbe"
                        className="flex items-center gap-2 mb-3 hover:text-primary transition-colors group"
                      >
                        <div className="w-6 h-6 rounded-md bg-primary/10 flex items-center justify-center">
                          <Building2 className="w-3.5 h-3.5 text-primary" />
                        </div>
                        <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground group-hover:text-primary">Gewerbe & Industrie</span>
                      </Link>
                      <div className="space-y-0.5">
                        {commercialServices.map(s => (
                          <Link
                            key={s.id}
                            href={`/leistungen/gewerbe/${s.id}`}
                            className="flex items-center gap-2.5 px-2 py-2 rounded-lg hover:bg-primary/6 hover:text-primary transition-colors text-foreground/80"
                          >
                            <s.icon className="w-3.5 h-3.5 text-primary/70 shrink-0" />
                            <span className="text-sm">{s.title}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link href="/ueber-uns" className={`${navLink} ${activeColor("/ueber-uns")}`}>
            Über uns
            {location === "/ueber-uns" && <motion.div layoutId="nav-bar" className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full" />}
          </Link>
          <Link href="/karriere" className={`${navLink} ${activeColor("/karriere")}`}>
            Karriere
            {location === "/karriere" && <motion.div layoutId="nav-bar" className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full" />}
          </Link>

          <Link href="/kontakt" className={`${navLink} ${activeColor("/kontakt")}`}>
            Kontakt
            {location === "/kontakt" && <motion.div layoutId="nav-bar" className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full" />}
          </Link>
        </nav>

        {/* ── CTA + Mobile Toggle ── */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="tel:023048499"
            className="hidden md:flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-full text-sm font-bold shadow-[0_2px_12px_rgba(0,156,223,0.3)] hover:shadow-[0_4px_20px_rgba(0,156,223,0.45)] hover:-translate-y-0.5 transition-all duration-200"
          >
            <Phone className="w-4 h-4" />
            02304 / 8499
          </a>
          <button
            aria-label={isMobileMenuOpen ? "Menü schließen" : "Menü öffnen"}
            aria-expanded={isMobileMenuOpen}
            className="lg:hidden p-2 text-foreground hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg"
            onClick={() => setIsMobileMenuOpen(v => !v)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>
    </div>

    {/* ── Mobile Menu ── */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-border overflow-hidden"
          >
            <nav className="container mx-auto px-4 py-6 flex flex-col gap-1">
              <Link href="/" className="text-lg font-heading font-semibold py-2 border-b border-border/50 text-foreground">Startseite</Link>

              <div>
                <button
                  onClick={() => setLeistungenOpen(v => !v)}
                  className="w-full flex items-center justify-between text-lg font-heading font-semibold py-2 border-b border-border/50"
                >
                  Leistungen
                  <ChevronDown className={`w-5 h-5 text-muted-foreground transition-transform ${leistungenOpen ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {leistungenOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="py-3 pl-4 grid grid-cols-2 gap-1">
                        <div>
                          <Link href="/leistungen/privatkunden" className="text-xs font-bold uppercase tracking-wider text-primary mb-2 block">Privat</Link>
                          {privateServices.map(s => (
                            <Link key={s.id} href={`/leistungen/privatkunden/${s.id}`} className="block text-sm text-muted-foreground py-1 hover:text-primary">{s.title}</Link>
                          ))}
                        </div>
                        <div>
                          <Link href="/leistungen/gewerbe" className="text-xs font-bold uppercase tracking-wider text-primary mb-2 block">Gewerbe</Link>
                          {commercialServices.map(s => (
                            <Link key={s.id} href={`/leistungen/gewerbe/${s.id}`} className="block text-sm text-muted-foreground py-1 hover:text-primary">{s.title}</Link>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link href="/ueber-uns" className="text-lg font-heading font-semibold py-2 border-b border-border/50 text-foreground">Über uns</Link>
              <Link href="/karriere" className="text-lg font-heading font-semibold py-2 border-b border-border/50 text-foreground">Karriere</Link>
              <Link href="/kontakt" className="text-lg font-heading font-semibold py-2 border-b border-border/50 text-foreground">Kontakt</Link>

              <Link
                href="/kontakt"
                className="mt-4 flex items-center justify-center gap-2 bg-primary text-white py-4 rounded-full font-bold shadow-[0_4px_16px_rgba(0,156,223,0.35)]"
              >
                <Mail className="w-5 h-5" /> Jetzt anfragen
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
