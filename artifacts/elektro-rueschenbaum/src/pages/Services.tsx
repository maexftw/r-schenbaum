import { useEffect } from "react";
import { Link, useLocation } from "wouter";
import { FadeIn } from "@/components/ui/animations";
import { 
  Phone, CheckCircle2, ArrowRight
} from "lucide-react";

const services = [
  {
    id: "pv",
    title: "PV-Anlagen",
    isTop: true,
    img: "/img-pv.jpg",
    desc: "Wir planen und montieren Photovoltaik-Anlagen nach dem Erneuerbare-Energien-Gesetz. Vom ersten Beratungsgespräch bis zur Netzanmeldung — alles aus einer Hand.",
    benefits: ["Komplette Projektabwicklung", "Netzanmeldung inklusive", "Förderberatung"]
  },
  {
    id: "wallbox",
    title: "Wallbox-Anlagen",
    isTop: true,
    img: "/img-wallbox.jpg",
    desc: "Nutzen Sie die Vorzüge der E-Mobilität durch den Einbau einer Wallbox-Anlage (11/22 kW) mit Lastmanagement und PV-Überschussladen.",
    benefits: ["11 & 22 kW Ladeleistung", "PV-Überschussladen", "BAFA-Förderung möglich"]
  },
  {
    id: "zaehler",
    title: "Zähleranlage",
    isTop: true,
    img: "/img-zaehler.jpg",
    desc: "Das Herzstück jeder elektrischen Anlage. Von der Stromverteilung bis zur Kommunikationstechnik modernisieren wir Ihre Zähleranlage auf aktuellem Stand.",
    benefits: ["Smart Meter ready", "VDE-konforme Ausführung", "Festpreisgarantie"]
  },
  {
    id: "echeck",
    title: "E-Check",
    img: "/img-elektriker.jpg",
    desc: "Offizielle VDE-Prüfung Ihrer elektrischen Anlagen mit Prüfplakette. Schützt Sie vor Haftungsrisiken und senkt Ihre Versicherungsprämien.",
    benefits: ["Offizielle Prüfplakette", "VDE-Standard", "Haftungsschutz"]
  },
  {
    id: "smarthome",
    title: "Smart Home",
    img: "/img-smarthome.jpg",
    desc: "Wir wählen die perfekten Komponenten für Ihr Smart-Home-System und stellen sicher, dass alles nahtlos zusammenarbeitet.",
    benefits: ["Herstellerunabhängige Beratung", "Nahtlose Integration", "Fernsteuerung per App"]
  },
  {
    id: "heizung",
    title: "Fußboden-Speicherheizung",
    desc: "Umrüstung auf intelligente Fußbodenheizung — meist ohne zusätzlichen baulichen Aufwand.",
    benefits: ["Smart-Home-Integration", "Energieeinsparung", "Kein Bauaufwand"]
  },
  {
    id: "altbau",
    title: "Altbau/Modernisierung",
    desc: "Bringen Sie Ihre Immobilie auf aktuelle Sicherheitsstandards. Erster Schritt zur Wohnungssanierung.",
    benefits: ["Werterhalt der Immobilie", "Aktuelle Sicherheitsstandards", "Fachgerechte Ausführung"]
  },
  {
    id: "pumpen",
    title: "Wärmepumpen",
    desc: "Wärmepumpen heizen effizient, senken Heizkosten und sind wartungsarm.",
    benefits: ["Bis 75% Energieeinsparung", "Umweltfreundlich", "Wartungsarm"]
  },
  {
    id: "schutz",
    title: "Überspannungsschutz",
    desc: "Schützen Sie Zuhause, Geräte und Daten vor Schäden durch Überspannung.",
    benefits: ["Schutz aller Geräte", "VDE-geprüft", "Schnelle Installation"]
  },
  {
    id: "netzwerk",
    title: "Netzwerktechnik",
    desc: "Spezialisiert auf Netzwerk- und Glasfaseranschlüsse für Privat und Büro.",
    benefits: ["Glasfaser-ready", "Structured Cabling", "Für Bürohäuser"]
  },
  {
    id: "sat",
    title: "SAT-Anlagen",
    desc: "Breite Senderauswahl, auch in entlegenen Regionen. Installation durch zertifizierte Fachkräfte.",
    benefits: ["HD & 4K-fähig", "Schriftliche Genehmigung für Mieter", "Schnelle Montage"]
  },
  {
    id: "steuerung",
    title: "Steuerungstechnik",
    desc: "Einrichtung von Pumpenanlagen, Torlichtschranken und anderen technischen Systemen.",
    benefits: ["Maßanfertigung", "Industrietauglich", "Fernwartung möglich"]
  },
  {
    id: "garten",
    title: "Gartenbeleuchtung",
    desc: "Moderne Außenbeleuchtung für Garten und Terrasse — stilvoll und sicher.",
    benefits: ["LED-Technik", "Automatische Steuerung", "Wetterfest IP65+"]
  }
];

export function Services() {
  const [location] = useLocation();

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
    <div className="flex flex-col min-h-screen">
      {/* HEADER with Parallax */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-40 bg-fixed"
          style={{ backgroundImage: "url('/img-elektriker.jpg')" }}
        />
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-background via-background/60 to-transparent" />
        
        <div className="container mx-auto px-4 md:px-6 relative z-20 text-center pt-20">
          <FadeIn>
            <h1 className="text-5xl md:text-7xl font-heading font-bold tracking-tight text-foreground leading-[1.1] mb-6 drop-shadow-lg">
              Komplettlösungen für Ihre Elektrik
            </h1>
            <p className="text-xl md:text-2xl text-foreground drop-shadow-md max-w-3xl mx-auto font-medium">
              Von der Steckdose bis zur komplexen Industrieanlage – wir bieten Ihnen das gesamte Spektrum moderner Elektrotechnik aus Meisterhand.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* STICKY NAV CHIPS */}
      <div className="sticky top-[72px] md:top-[88px] z-40 bg-background/90 backdrop-blur-md border-b border-border shadow-md py-4">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide snap-x">
            {services.map((s) => (
              <a 
                key={s.id} 
                href={`#${s.id}`}
                className="whitespace-nowrap px-4 py-2 rounded-full bg-card border border-border text-sm font-medium hover:border-primary hover:text-primary transition-colors snap-center"
              >
                {s.title}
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
                    {service.img ? (
                      <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3] group">
                        <img 
                          src={service.img} 
                          alt={service.title} 
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-tr from-background/80 to-transparent" />
                        <div className="absolute bottom-6 left-6 right-6">
                          <h3 className="text-3xl font-heading font-bold drop-shadow-md">{service.title}</h3>
                        </div>
                      </div>
                    ) : (
                      <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3] bg-gradient-to-br from-card to-background border border-border flex items-center justify-center group">
                        <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/10 transition-colors duration-500" />
                        <div className="w-32 h-32 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-500">
                           <CheckCircle2 className="w-16 h-16" />
                        </div>
                      </div>
                    )}
                  </FadeIn>

                  {/* Text Side */}
                  <FadeIn delay={0.2} direction={isEven ? "left" : "right"} className={!isEven ? 'lg:order-1' : ''}>
                    {service.isTop && (
                      <div className="inline-block px-3 py-1 bg-primary/20 text-primary border border-primary/30 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
                        Schwerpunkt
                      </div>
                    )}
                    <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">{service.title}</h2>
                    <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                      {service.desc}
                    </p>
                    
                    <ul className="space-y-4 mb-10">
                      {service.benefits.map((benefit, i) => (
                        <li key={i} className="flex items-center gap-3 text-foreground font-medium">
                          <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>

                    <a href="tel:023048499" className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full font-bold shadow-lg hover:shadow-[0_0_20px_rgba(245,158,11,0.4)] hover:-translate-y-1 transition-all group">
                      Jetzt anfragen
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </a>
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
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">Haben Sie Fragen zu unseren Leistungen?</h2>
            <p className="text-muted-foreground text-xl max-w-2xl mx-auto mb-10">
              Zögern Sie nicht. Wir finden für jede Herausforderung die passende elektrische Lösung.
            </p>
            <a href="tel:023048499" className="inline-flex items-center justify-center gap-3 bg-background border-2 border-primary text-foreground px-10 py-5 rounded-full text-xl font-bold hover:bg-primary hover:text-primary-foreground transition-all">
              <Phone className="w-6 h-6" />
              02304 / 8499 anrufen
            </a>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
