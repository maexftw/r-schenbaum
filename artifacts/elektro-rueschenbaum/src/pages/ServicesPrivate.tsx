import { useEffect } from "react";
import { useLocation, Link } from "wouter";
import { FadeIn } from "@/components/ui/animations";
import { CheckCircle2, Phone, ArrowRight, Info } from "lucide-react";
import { SeoHead } from "@/components/seo/SeoHead";
import { getBreadcrumbSchema } from "@/lib/seo-schemas";

export function ServicesPrivate() {
  const [location] = useLocation();

  const services = [
    {
      id: "wallbox",
      isTop: true,
      img: "/img-wallbox.jpg",
      title: "Wallbox-Installation",
      desc: "11/22 kW Wallboxen mit Lastmanagement und PV-Überschussladen. Wir übernehmen Planung, Montage und Netzanmeldung — inklusive persönlicher Förderberatung.",
      benefits: ["11 & 22 kW Ladeleistung", "PV-Überschussladen", "Individuelle Förderberatung"]
    },
    {
      id: "smarthome",
      isTop: true,
      img: "/img-smarthome.jpg",
      title: "Intelligente Gebäudesteuerung (Smart Home)",
      desc: "Vernetzte Lichtsteuerung, Jalousienautomatik, Rauchmelder und Türkommunikation. Herstellerunabhängige Beratung mit Busch-Jäger, Hager und Eltako.",
      benefits: ["Lichtsteuerung & Dimmung", "Rauchmelder & Alarmanlagen", "Türkommunikation & Videoklingel"]
    },
    {
      id: "zaehler",
      isTop: true,
      img: "/img-zaehler.jpg",
      title: "Zähleranlage & Modernisierung",
      desc: "Das Herzstück jeder elektrischen Anlage. VDE-konforme Modernisierung mit Smart-Meter-Vorbereitung und Festpreisgarantie.",
      benefits: ["Smart Meter ready", "VDE-konforme Ausführung", "Festpreisgarantie"]
    },
    {
      id: "pv",
      img: "/img-energie-zukunft.jpg",
      title: "PV-Planung & Beratung",
      desc: "Photovoltaik ist keine Investition in Strom — es ist eine Investition in Unabhängigkeit. Wir planen Ihre Anlage individuell: von der Dachanalyse über Speicherlösung und Wallbox-Integration bis zur vollständigen Netzanmeldung. Wir denken weiter als der nächste Sommer — wir denken in Jahrzehnten.",
      benefits: ["Individuelle Dach- & Ertragsanalyse", "Speicher & Wallbox-Integration", "Netzanmeldung & Förderberatung (EEG)", "Komplette Projektabwicklung aus einer Hand"]
    },
    {
      id: "energieberatung",
      img: "/img-energieberatung.jpg",
      title: "Energieberatung & Stromkostenanalyse",
      desc: "Bevor Sie investieren, sollten Sie verstehen, wo Ihr Geld bleibt. Wir analysieren Ihren Stromverbrauch, identifizieren Einsparpotenziale und entwickeln einen konkreten Plan — von der einfachen Maßnahme bis zur vollständigen Energieautarkie. Keine Theorie, sondern Zahlen, die sich rechnen.",
      benefits: ["Verbrauchsanalyse & Einsparpotenziale", "Individuelle Handlungsempfehlungen", "Wirtschaftlichkeitsberechnung", "Begleitung auf dem Weg zur Energieautarkie"]
    },
    {
      id: "schutz",
      img: "/img-ueberspannung.jpg",
      title: "Überspannungsschutz",
      desc: "Professioneller Schutz für Gebäude, Geräte und Daten gegen Überspannungsereignisse.",
      benefits: ["Schutz aller Geräte", "VDE-geprüft", "Schnelle Installation"]
    },
    {
      id: "garten",
      img: "/img-garten.jpg",
      title: "Gartenbeleuchtung",
      desc: "LED-Außenbeleuchtung für Garten, Terrasse und Einfahrt. Stilvoll, automatisch gesteuert, wetterfest.",
      benefits: ["LED-Technik", "Automatische Steuerung", "Wetterfest IP65+"]
    },
    {
      id: "lichtplanung",
      img: "/img-haus.jpg",
      title: "Lichtplanung & Beleuchtung",
      desc: "Individuelles Lichtkonzept für jeden Raum — von dimmbarem Ambientelicht bis zur effizienten LED-Arbeitsbeleuchtung. Auf Wunsch direkt mit Ihrer Gebäudesteuerung verbunden.",
      benefits: ["Individuelles Lichtkonzept", "Dimmbar & Smart-Home-fähig", "LED-Technik für maximale Effizienz"],
    },
    {
      id: "sat",
      img: "/img-sat.jpg",
      title: "SAT-Anlagen",
      desc: "Installation und Ausrichtung von Satellitenanlagen. Auch schriftliche Genehmigungen für Mieter.",
      benefits: ["HD & 4K-fähig", "Genehmigungsservice für Mieter", "Schnelle Montage"]
    },
    {
      id: "netzwerk",
      img: "/img-netzwerk.jpg",
      title: "Netzwerktechnik",
      desc: "Strukturierte Netzwerkverkabelung und Glasfaseranschlüsse für Privathaushalte.",
      benefits: ["Glasfaser-ready", "Structured Cabling", "Heimnetzwerk-Optimierung"]
    },
    {
      id: "installation",
      img: "/img-installation.jpg",
      title: "Installationsarbeiten",
      note: "Nur auf Anfrage — wir erstellen Ihnen gerne ein individuelles Angebot.",
      desc: "Komplette Elektroinstallation für Neubau und Altbau-Sanierung — von der Leitungsführung und Kabelverlegung bis zur Unterverteilung und Steckdosenmontage.",
      benefits: ["Neubau-Elektroinstallation", "Altbau-Sanierung & Modernisierung", "Kabelverlegung & Leitungsführung", "Unterverteilungen & Sicherungskästen"]
    },
    {
      id: "alarmanlagen",
      isTop: true,
      img: "/img-alarmanlagen.jpg",
      title: "Alarmanlagen & Kameras",
      desc: "Professionelle Einbruchmeldeanlagen, HD-IP-Kameras und Zugangskontrolle — fachgerecht installiert, App-gesteuert, versicherungsgerecht dokumentiert.",
      benefits: ["Moderne Einbruchmeldeanlagen (EMA)", "HD-IP-Kameras innen & außen", "App-Fernsteuerung & Live-Bild"]
    }
  ];

  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.replace("#", "");
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 100);
      }
    }
  }, [location]);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <SeoHead
        title="Elektroinstallation für Privatkunden Schwerte & Dortmund | Rüschenbaum"
        description="Elektro-Leistungen für Privathaushalte: Wallboxen, Photovoltaik, Smart Home, Zähleranlagen und Altbausanierung vom Meisterbetrieb in Schwerte & Dortmund."
        canonicalPath="/leistungen/privatkunden"
        schema={getBreadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Leistungen", url: "/leistungen" },
          { name: "Privatkunden", url: "/leistungen/privatkunden" }
        ])}
      />
      {/* HEADER */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/img-elektriker.jpg')" }}
        />
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-slate-950 via-slate-950/75 to-slate-950/55 md:to-slate-900/25" />
        
        <div className="container mx-auto px-4 md:px-6 relative z-20 text-center pt-20">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 bg-white/8 text-slate-300 text-sm font-medium mb-5 backdrop-blur-md">
              Ihr Elektriker für Dortmund
            </div>
            <h1 className="text-5xl md:text-7xl font-heading font-bold tracking-tight text-white leading-[1.1] mb-4">
              Leistungen für Privatkunden
            </h1>
            <p className="text-slate-400 text-lg max-w-xl mx-auto">Von der Wallbox bis zur PV-Anlage — alles aus einer Hand.</p>
          </FadeIn>
        </div>
      </section>

      {/* STICKY NAV CHIPS */}
      <div className="sticky top-[72px] md:top-[88px] z-40 bg-background/90 backdrop-blur-md border-b border-border shadow-md py-4">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide snap-x">
            {[
              { id: "wallbox", label: "Wallbox" },
              { id: "smarthome", label: "Gebäudesteuerung" },
              { id: "zaehler", label: "Zähleranlage" },
              { id: "pv", label: "PV-Planung" },
              { id: "energieberatung", label: "Energieberatung" },
              { id: "schutz", label: "Überspannungsschutz" },
              { id: "garten", label: "Gartenbeleuchtung" },
              { id: "sat", label: "SAT-Anlagen" },
              { id: "netzwerk", label: "Netzwerktechnik" },
              { id: "installation", label: "Installationsarbeiten" },
              { id: "alarmanlagen", label: "Alarmanlagen & Kameras" },
            ].map((s) => (
              <a 
                key={s.id} 
                href={`#${s.id}`}
                className="whitespace-nowrap px-4 py-2 rounded-full bg-card border border-border text-sm font-medium hover:border-primary hover:text-primary transition-colors snap-center"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* DETAIL SECTIONS */}
      <div className="bg-background">
        {services.map((service, index) => {
          const isEven = index % 2 === 0;
          return (
            <section key={service.id} id={service.id} className="py-24 border-b border-border/50 scroll-mt-32">
              <div className="container mx-auto px-4 md:px-6">
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center ${!isEven ? 'lg:flex-row-reverse' : ''}`}>
                  
                  {/* Image Side */}
                  <FadeIn delay={0.1} direction={isEven ? "right" : "left"} className={!isEven ? 'lg:order-2' : ''}>
                    <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3] group">
                      <img 
                        src={service.img} 
                        alt={service.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-tr from-slate-950/40 to-transparent" />
                    </div>
                  </FadeIn>

                  {/* Text Side */}
                  <FadeIn delay={0.2} direction={isEven ? "left" : "right"} className={!isEven ? 'lg:order-1' : ''}>
                    {service.note && (
                      <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-amber-300 bg-amber-50 text-amber-700 text-xs font-semibold mb-5">
                        <Info className="w-3 h-3 shrink-0" /> {service.note}
                      </div>
                    )}
                    <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">{service.title}</h2>
                    <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                      {service.desc}
                    </p>
                    
                    <ul className="space-y-4 mb-8">
                      {service.benefits.map((benefit, i) => (
                        <li key={i} className="flex items-center gap-3 text-foreground font-medium">
                          <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={`/leistungen/privatkunden/${service.id}`}
                      className="mt-8 inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full font-semibold hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(0,156,223,0.4)] transition-all"
                    >
                      Mehr zu {service.title} <ArrowRight className="w-4 h-4" />
                    </Link>
                  </FadeIn>

                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* FOOTER CTA */}
      <section className="py-32 relative overflow-hidden bg-card">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-full bg-primary/10 blur-[150px] pointer-events-none rounded-full" />
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <FadeIn>
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">Jetzt Termin anfragen</h2>
            <p className="text-muted-foreground text-xl max-w-2xl mx-auto mb-10">
              Lassen Sie uns über Ihr nächstes Projekt sprechen.
            </p>
            <a href="tel:023048499" className="inline-flex items-center justify-center gap-3 bg-primary text-primary-foreground px-10 py-5 rounded-full text-xl font-bold hover:bg-primary/90 hover:scale-105 transition-all shadow-[0_0_20px_rgba(0,156,223,0.3)]">
              <Phone className="w-6 h-6" />
              02304 / 8499 anrufen
            </a>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
