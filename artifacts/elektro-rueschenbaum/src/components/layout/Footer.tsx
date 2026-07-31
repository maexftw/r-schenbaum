import { Link } from "wouter";
import { MapPin, Phone, Mail, Navigation } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border pt-16 pb-8 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-xl h-32 bg-primary/5 blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
          
          <div className="md:col-span-5">
            <Link href="/" className="flex items-center gap-3 mb-6 group w-fit">
              <img src="/logo.png" alt="Elektrotechnik Rüschenbaum" className="h-10 object-contain" />
              <div className="flex flex-col">
                <span className="font-heading font-bold text-xl leading-tight group-hover:text-primary transition-colors">Rüschenbaum</span>
                <span className="text-xs text-primary font-medium tracking-widest uppercase">Elektrotechnik</span>
              </div>
            </Link>
            <p className="text-muted-foreground mb-8 max-w-sm">
              Ihr zuverlässiger Elektriker aus Dortmund. Seit über 50 Jahren Ihr technisch versierter Ansprechpartner für Planung und Umsetzung.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-3 text-sm">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-muted-foreground">Kreistr. 39 · 44267 Dortmund</span>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <Navigation className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-muted-foreground">Dortmund · Schwerte · Lünen · Castrop-Rauxel · Unna · Herne und Umgebung</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <a href="tel:023048499" className="text-muted-foreground hover:text-primary transition-colors">
                  02304 / 8499
                </a>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <a href="mailto:m.giesenkirchen@elektro-rueschenbaum.de" className="text-muted-foreground hover:text-primary transition-colors">
                  m.giesenkirchen@elektro-rueschenbaum.de
                </a>
              </div>
            </div>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <h3 className="font-heading font-semibold text-lg mb-6 text-foreground">Navigation</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-sm text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary/50" /> Startseite
                </Link>
              </li>
              <li>
                <Link href="/leistungen" className="text-sm text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary/50" /> Leistungen
                </Link>
              </li>
              <li>
                <Link href="/ueber-uns" className="text-sm text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary/50" /> Über uns
                </Link>
              </li>
              <li>
                <Link href="/karriere" className="text-sm text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary/50" /> Karriere
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-heading font-semibold text-lg mb-6 text-foreground">Rechtliches</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/impressum" className="text-sm text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary/50" /> Impressum
                </Link>
              </li>
              <li>
                <Link href="/datenschutz" className="text-sm text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary/50" /> Datenschutz
                </Link>
              </li>
              <li>
                <button
                  onClick={() => window.dispatchEvent(new Event("open_cookie_settings"))}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-2 text-left"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-primary/50" /> Cookie-Einstellungen
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Zertifizierungen & Mitgliedschaften */}
        <div className="border-t border-border pt-8 mb-8">
          <p className="text-xs text-muted-foreground uppercase tracking-widest font-semibold mb-5">Zertifizierungen &amp; Mitgliedschaften</p>
          <div className="flex flex-wrap items-center gap-6">
            <div className="bg-white rounded-xl border border-border p-3 shadow-sm">
              <img
                src="/img-echeck-logo.webp"
                alt="E-CHECK geprüft – Elektrotechnik Rüschenbaum"
                className="h-20 w-20 object-contain"
              />
            </div>
            <div className="bg-white rounded-xl border border-border px-5 py-3 shadow-sm">
              <img
                src="/img-innung-logo.webp"
                alt="E-HANDWERK – Qualifizierter Fachbetrieb der Innung"
                className="h-12 object-contain"
              />
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Elektrotechnik Rüschenbaum. Alle Rechte vorbehalten.
          </p>
          <p className="text-xs text-muted-foreground flex items-center gap-1">
            Gestaltet mit <span className="text-primary">⚡</span> für Dortmund
          </p>
        </div>
      </div>
    </footer>
  );
}
