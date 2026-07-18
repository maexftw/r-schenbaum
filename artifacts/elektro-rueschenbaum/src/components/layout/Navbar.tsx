import { Link, useLocation } from "wouter";
import { motion, useScroll, AnimatePresence } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import { Phone, Menu, X, ChevronDown, Building2, Home as HomeIcon, LayoutGrid } from "lucide-react";

export function Navbar() {
  const [location] = useLocation();
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [leistungenOpen, setLeistungenOpen] = useState(false);
  
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return scrollY.onChange((latest) => {
      setIsScrolled(latest > 50);
    });
  }, [scrollY]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setLeistungenOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    setLeistungenOpen(false);
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "py-3 bg-white/95 backdrop-blur-md border-b border-border shadow-sm"
          : "py-5 bg-white/80 backdrop-blur-sm border-b border-border/50"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between relative">
        <Link href="/" className="flex items-center gap-3 group relative z-50">
          <img src="/logo-white.png" alt="Elektrotechnik Rüschenbaum" className="h-8 md:h-10 object-contain" />
          <div className="flex flex-col">
            <span className="font-heading font-bold text-lg leading-tight tracking-wide">Rüschenbaum</span>
            <span className="text-xs text-primary font-medium tracking-widest uppercase">Elektrotechnik</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <Link
            href="/"
            className={`text-sm font-medium transition-colors hover:text-primary relative ${
              location === "/" ? "text-primary" : "text-muted-foreground"
            }`}
          >
            Startseite
            {location === "/" && (
              <motion.div layoutId="navbar-indicator" className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full shadow-[0_0_8px_hsl(var(--primary))]" />
            )}
          </Link>

          {/* Leistungen Dropdown */}
          <div 
            ref={dropdownRef}
            className="relative py-2"
            onMouseEnter={() => setLeistungenOpen(true)}
            onMouseLeave={() => setLeistungenOpen(false)}
          >
            <button 
              onClick={() => setLeistungenOpen(!leistungenOpen)}
              className={`flex items-center gap-1 text-sm font-medium transition-colors hover:text-primary relative ${
                location.startsWith("/leistungen") ? "text-primary" : "text-muted-foreground"
              }`}
            >
              Leistungen
              <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${leistungenOpen ? "rotate-180" : ""}`} />
              {location.startsWith("/leistungen") && (
                <motion.div layoutId="navbar-indicator" className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full shadow-[0_0_8px_hsl(var(--primary))]" />
              )}
            </button>

            <AnimatePresence>
              {leistungenOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-full left-1/2 -translate-x-1/2 w-80 bg-card border border-border rounded-2xl shadow-xl overflow-hidden mt-1"
                >
                  <div className="flex flex-col p-2">
                    <Link href="/leistungen" className="flex items-start gap-4 p-4 rounded-xl hover:bg-muted transition-colors">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <LayoutGrid className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <div className="font-semibold text-foreground">Alle Leistungen</div>
                        <div className="text-xs text-muted-foreground mt-1">Übersicht unseres gesamten Portfolios.</div>
                      </div>
                    </Link>
                    <div className="h-px bg-border my-1 mx-4" />
                    <Link href="/leistungen/privatkunden" className="flex items-start gap-4 p-4 rounded-xl hover:bg-muted transition-colors">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <HomeIcon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <div className="font-semibold text-foreground">Privatkunden</div>
                        <div className="text-xs text-muted-foreground mt-1">Elektroinstallation, Wallbox, Smart Home, E-Check, PV.</div>
                      </div>
                    </Link>
                    <Link href="/leistungen/gewerbe" className="flex items-start gap-4 p-4 rounded-xl hover:bg-muted transition-colors">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <Building2 className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <div className="font-semibold text-foreground">Gewerbe</div>
                        <div className="text-xs text-muted-foreground mt-1">Objektbetreuung, Industrie, Beleuchtungsplanung.</div>
                      </div>
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            href="/ueber-uns"
            className={`text-sm font-medium transition-colors hover:text-primary relative ${
              location === "/ueber-uns" ? "text-primary" : "text-muted-foreground"
            }`}
          >
            Über uns
            {location === "/ueber-uns" && (
              <motion.div layoutId="navbar-indicator" className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full shadow-[0_0_8px_hsl(var(--primary))]" />
            )}
          </Link>

          <Link
            href="/karriere"
            className={`text-sm font-medium transition-colors hover:text-primary relative ${
              location === "/karriere" ? "text-primary" : "text-muted-foreground"
            }`}
          >
            Karriere
            {location === "/karriere" && (
              <motion.div layoutId="navbar-indicator" className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full shadow-[0_0_8px_hsl(var(--primary))]" />
            )}
          </Link>
        </nav>

        {/* CTA & Mobile Toggle */}
        <div className="flex items-center gap-4 z-50">
          <a
            href="tel:023048499"
            className="hidden md:flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full border border-primary/20 hover:bg-primary hover:text-primary-foreground transition-all duration-300 shadow-[0_0_15px_rgba(0,156,223,0.15)] hover:shadow-[0_0_20px_rgba(0,156,223,0.4)]"
          >
            <Phone className="w-4 h-4" />
            <span className="font-semibold text-sm">02304 / 8499</span>
          </a>
          
          <button
            className="md:hidden text-foreground p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div
        className={`fixed inset-0 bg-background/95 backdrop-blur-xl z-40 flex flex-col items-start justify-center p-8 md:hidden`}
        initial={{ opacity: 0, x: "100%" }}
        animate={{ opacity: isMobileMenuOpen ? 1 : 0, x: isMobileMenuOpen ? 0 : "100%" }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        style={{ pointerEvents: isMobileMenuOpen ? "auto" : "none" }}
      >
        <nav className="flex flex-col gap-6 w-full max-w-sm mx-auto">
          <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className={`text-2xl font-heading font-medium transition-colors ${location === "/" ? "text-primary" : "text-foreground"}`}>
            Startseite
          </Link>

          <div className="flex flex-col gap-4">
            <button 
              onClick={() => setLeistungenOpen(!leistungenOpen)} 
              className={`flex items-center justify-between text-2xl font-heading font-medium transition-colors ${location.startsWith("/leistungen") ? "text-primary" : "text-foreground"}`}
            >
              Leistungen
              <ChevronDown className={`w-6 h-6 transition-transform ${leistungenOpen ? "rotate-180" : ""}`} />
            </button>
            
            <AnimatePresence>
              {leistungenOpen && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="flex flex-col gap-4 pl-4 border-l-2 border-border overflow-hidden"
                >
                  <Link href="/leistungen" onClick={() => setIsMobileMenuOpen(false)} className="text-lg text-muted-foreground hover:text-primary">Alle Leistungen</Link>
                  <Link href="/leistungen/privatkunden" onClick={() => setIsMobileMenuOpen(false)} className="text-lg text-muted-foreground hover:text-primary">Privatkunden</Link>
                  <Link href="/leistungen/gewerbe" onClick={() => setIsMobileMenuOpen(false)} className="text-lg text-muted-foreground hover:text-primary">Gewerbe</Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link href="/ueber-uns" onClick={() => setIsMobileMenuOpen(false)} className={`text-2xl font-heading font-medium transition-colors ${location === "/ueber-uns" ? "text-primary" : "text-foreground"}`}>
            Über uns
          </Link>

          <Link href="/karriere" onClick={() => setIsMobileMenuOpen(false)} className={`text-2xl font-heading font-medium transition-colors ${location === "/karriere" ? "text-primary" : "text-foreground"}`}>
            Karriere
          </Link>

          <a
            href="tel:023048499"
            className="mt-8 flex items-center justify-center gap-3 w-full bg-primary text-primary-foreground px-6 py-4 rounded-full font-bold shadow-[0_0_20px_rgba(0,156,223,0.4)]"
          >
            <Phone className="w-5 h-5" />
            <span>02304 / 8499</span>
          </a>
        </nav>
      </motion.div>
    </motion.header>
  );
}
