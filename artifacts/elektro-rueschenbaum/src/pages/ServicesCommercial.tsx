import { useEffect } from "react";
import { useLocation, Link } from "wouter";
import { FadeIn } from "@/components/ui/animations";
import { CheckCircle2, Phone, ArrowRight } from "lucide-react";
import { SeoHead } from "@/components/seo/SeoHead";
import { getBreadcrumbSchema } from "@/lib/seo-schemas";

export function ServicesCommercial() {
  const [location] = useLocation();

  const services = [
    {
      id: "objekt",
      isTop: true,
      img: "/img-mehrfamilienhaus.jpg",
      title: "Objektbetreuung für Hausverwaltungen",
      desc: "Zuverlässige elektrische Betreuung von Wohn- und Gewerbeobjekten. Langfristige Partnerschaft, feste Ansprechpartner, schnelle Reaktionszeiten.",
      benefits: ["Fester Ansprechpartner", "Schnelle Reaktionszeiten", "Rahmenverträge möglich"]
    },
    {
      id: "industrie",
      isTop: true,
      img: "/img-industrie.jpg",
      title: "Industrie-Installation",
      desc: "Elektroinstallationen für Gewerbe und Industriegebäude. Planung, Ausführung und Dokumentation nach aktuellen Normen.",
      benefits: ["Normgerechte Planung", "Komplettausführung", "Lückenlose Dokumentation"]
    },
    {
      id: "echeck",
      img: "/img-echeck.jpg",
      title: "E-Check & Geräteprüfung",
      desc: "Offizielle Prüfung elektrischer Anlagen und Betriebsmittel. Pflicht für Vermieter, Betriebe und Industrieanlagen — mit Prüfprotokoll und Plakette.",
      benefits: ["Prüfprotokoll & Plakette", "Pflicht für Vermieter & Betriebe", "Reduziert Haftungsrisiken"]
    },
    {
      id: "reparatur",
      img: "/img-elektriker.jpg",
      title: "Reparaturen & Wartung",
      desc: "Schnelle Störungsbehebung und regelmäßige Wartung elektrischer Anlagen — für Gewerbetreibende und Industriebetriebe.",
      benefits: ["Kurze Reaktionszeiten", "Präventive Wartung", "Wartungsverträge verfügbar"]
    },
    {
      id: "beleuchtung",
      img: "/img-beleuchtung-gewerbe.jpg",
      title: "Beleuchtungsplanung",
      desc: "Professionelle Planung und Umsetzung von Beleuchtungskonzepten für Büros, Hallen, Außenanlagen und Verkaufsflächen.",
      benefits: ["Energieeffiziente LED-Systeme", "Lichtplanung nach DIN", "Tageslichtsteuerung"]
    },
    {
      id: "umbau",
      img: "/img-umbau-gewerbe.jpg",
      title: "Umbau & Modernisierung",
      desc: "Elektrische Modernisierung bestehender Gewerbeimmobilien — von der Planung bis zur schlüsselfertigen Übergabe.",
      benefits: ["Minimierung von Ausfallzeiten", "Modernisierung im laufenden Betrieb", "VDE-geprüfte Ausführung"]
    },
    {
      id: "pumpen",
      img: "/img-waermepumpe.jpg",
      title: "Wärmepumpen",
      desc: "Elektrische Anbindung und Steuerung von Wärmepumpenanlagen für Gewerbeobjekte.",
      benefits: ["Bis 75% Energieeinsparung", "Förderberatung", "Wartungsarm"]
    },
    {
      id: "steuerung",
      img: "/img-steuerung.jpg",
      title: "Steuerungstechnik",
      desc: "Automatisierung von Pumpenanlagen, Torlichtschranken, Förderanlagen und Industriesteuerungen.",
      benefits: ["Maßanfertigung", "Industrietauglich", "Fernwartung möglich"]
    },
    {
      id: "netzwerk-gewerbe",
      img: "/img-netzwerk.jpg",
      title: "Netzwerktechnik",
      desc: "Strukturierte Netzwerkinfrastruktur für Büros, Hallen und Industriegebäude — Glasfaser und Kupfer.",
      benefits: ["Glasfaser-ready", "Structured Cabling", "Für Büro & Industrie"]
    },
    {
      id: "baustrom",
      img: "/img-baustromverteiler.jpg",
      title: "Baustromverteiler",
      desc: "Normgerechte Baustromversorgung für Neu- und Umbauvorhaben — Installation, Abnahme und Bereitstellung von Baustromverteilern mit CEE-Steckdosen.",
      benefits: ["CEE-Steckdosen (16A/32A/63A)", "Normgerechte Abnahme nach DIN VDE", "Anschluss durch Fachbetrieb"]
    },
    {
      id: "alarmanlagen-gewerbe",
      isTop: true,
      img: "/img-alarmanlagen.jpg",
      title: "Alarmanlagen & Videoüberwachung",
      desc: "Professionelle Einbruchmeldeanlagen, IP-Videoüberwachung und Zugangskontrollsysteme für Gewerbe und Industrie — inklusive Leitstellenaufschaltung und Wartungsvertrag.",
      benefits: ["Moderne Einbruchmeldeanlagen (EMA)", "4K-IP-Videoüberwachung", "24/7-Leitstellenaufschaltung möglich"]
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
        title="Gewerbe-Elektroinstallation & DGUV V3 Prüfung Schwerte | Rüschenbaum"
        description="Elektroservice für Gewerbe & Hausverwaltungen: Industrieinstallation, Objektbetreuung, DGUV V3 E-Check, Baustrom und Netzwerktechnik im Ruhrgebiet."
        canonicalPath="/leistungen/gewerbe"
        schema={getBreadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Leistungen", url: "/leistungen" },
          { name: "Gewerbe & Industrie", url: "/leistungen/gewerbe" }
        ])}
      />

      {/* HEADER */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/img-industrie.jpg')" }}
        />
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-slate-950 via-slate-950/75 to-slate-950/55 md:to-slate-900/25" />
        
        <div className="container mx-auto px-4 md:px-6 relative z-20 text-center pt-20">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 bg-white/8 text-slate-300 text-sm font-medium mb-5 backdrop-blur-md">
              Für Betriebe & Hausverwaltungen
            </div>
            <h1 className="text-5xl md:text-7xl font-heading font-bold tracking-tight text-white leading-[1.1] mb-4">
              Leistungen für Gewerbe & Industrie
            </h1>
            <p className="text-slate-400 text-lg max-w-xl mx-auto">Von der Industrieanlage bis zur Objektbetreuung — zuverlässig und normgerecht.</p>
          </FadeIn>
        </div>
      </section>

      {/* STICKY NAV CHIPS */}
      <div className="sticky top-[72px] md:top-[88px] z-40 bg-background/90 backdrop-blur-md border-b border-border shadow-md py-4">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide snap-x">
            {[
              { id: "objekt", label: "Objektbetreuung" },
              { id: "industrie", label: "Industrie" },
              { id: "echeck", label: "E-Check & Geräteprüfung" },
              { id: "reparatur", label: "Reparaturen" },
              { id: "beleuchtung", label: "Beleuchtungsplanung" },
              { id: "umbau", label: "Umbau" },
              { id: "pumpen", label: "Wärmepumpen" },
              { id: "steuerung", label: "Steuerungstechnik" },
              { id: "netzwerk-gewerbe", label: "Netzwerktechnik" },
              { id: "baustrom", label: "Baustromverteiler" },
              { id: "alarmanlagen-gewerbe", label: "Alarmanlagen & Kameras" },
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
                      href={`/leistungen/gewerbe/${service.id}`}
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
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">Sprechen Sie uns an</h2>
            <p className="text-muted-foreground text-xl max-w-2xl mx-auto mb-10">
              Wir erstellen Ihnen gerne ein individuelles Angebot für Ihr Gewerbeobjekt.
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
