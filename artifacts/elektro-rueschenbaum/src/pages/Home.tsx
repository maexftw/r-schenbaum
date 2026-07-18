import { Link } from "wouter";
import { FadeIn, StatCounter } from "@/components/ui/animations";
import { Phone, ArrowRight, Car, BatteryCharging, MonitorSmartphone, Home as HomeIcon, Building2, Sun, TrendingDown, Leaf, ShieldCheck } from "lucide-react";
import { ElectricalCanvas } from "@/components/ElectricalCanvas";
import { ServiceCard3D } from "@/components/ServiceCard3D";
import { BuildingTech } from "@/components/BuildingTech";

export function Home() {
  const reviews = [
    { name: "Stefan Graf", text: "Der Monteur hat einwandfrei gearbeitet, war sehr sachkundig und umsichtig. Es wurde alles zur vollsten Zufriedenheit und schnell erledigt.", rating: 5 },
    { name: "Tina Kafol", text: "Sehr kompetente und kundenorientierte, herzliche Hilfe. Sehr zuverlässig und schnell vor Ort. Starke Professionalität.", rating: 5 },
    { name: "Ines Evers", text: "Sehr zuverlässige und kundenorientierte Firma. Auch in dringenden Fällen schnell vor Ort.", rating: 5 }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* SECTION 1: HERO */}
      <section className="relative h-[100dvh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-20"
          style={{ backgroundImage: "url('/img-hero-bg.jpg')" }}
        />
        <div className="absolute inset-0 z-10">
          <ElectricalCanvas />
        </div>
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-background via-background/80 to-transparent" />

        <div className="container mx-auto px-4 md:px-6 relative z-20 w-full pt-20">
          <div className="max-w-4xl">
            <FadeIn delay={0.1}>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-6 backdrop-blur-sm">
                Meisterbetrieb Dortmund
              </div>
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-heading font-bold tracking-tight text-foreground leading-[1.1] mb-4">
                Elektrotechnik <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-sky-300">
                  Rüschenbaum
                </span>
              </h1>
            </FadeIn>

            <FadeIn delay={0.2}>
              <h2 className="text-2xl md:text-3xl font-heading font-medium text-muted-foreground mb-12 max-w-2xl leading-relaxed">
                Ihr erfahrener Elektriker aus Dortmund. Maßgeschneiderte Lösungen für Energie und Installation.
              </h2>
            </FadeIn>

            <FadeIn delay={0.3} className="grid grid-cols-2 gap-6 md:gap-10 mb-12 max-w-sm">
              <StatCounter value={50} suffix="+" label="Jahre Erfahrung" />
              <StatCounter value={1200} suffix="+" label="abgeschlossene Projekte" />
            </FadeIn>

            <FadeIn delay={0.4} className="flex flex-col sm:flex-row gap-4">
              <a href="tel:023048499" className="group flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full font-bold shadow-[0_0_20px_rgba(0,156,223,0.3)] hover:shadow-[0_0_30px_rgba(0,156,223,0.5)] hover:-translate-y-1 transition-all duration-300">
                Kostenlos beraten lassen
                <Phone className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>
              <Link href="/leistungen" className="group flex items-center justify-center gap-2 bg-card/80 backdrop-blur-md text-foreground border border-border px-8 py-4 rounded-full font-bold hover:bg-card hover:border-primary/50 transition-all duration-300">
                Unsere Leistungen
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </FadeIn>
          </div>
        </div>

        <a href="tel:023048499" className="fixed bottom-6 right-6 z-50 group flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground shadow-xl hover:scale-110 transition-transform">
          <div className="absolute inset-0 rounded-full border-2 border-primary animate-pulse-ring pointer-events-none" />
          <Phone className="w-6 h-6" />
        </a>
      </section>

      {/* SECTION 2: MARQUEE */}
      <section className="py-6 border-y border-border bg-card/50 overflow-hidden relative">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex gap-12 items-center px-6">
              {[
                "Meisterbetrieb", 
                "E-Check zertifiziert", 
                "Regional aus Dortmund", 
                "Netzanmeldung inklusive", 
                "50 Jahre Erfahrung",
                "Schnelle Reaktionszeiten"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-4 text-muted-foreground whitespace-nowrap text-lg font-medium">
                  <span className="text-primary text-xl font-bold">⚡</span>
                  {item}
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: SCHWERPUNKTE */}
      <section className="py-24 relative bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <FadeIn className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">Unsere Schwerpunkte</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Wir begleiten Sie auf dem Weg in eine unabhängige, elektrische Zukunft.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <FadeIn delay={0.1}>
              <ServiceCard3D 
                title="Wallbox-Installation"
                description="11/22 kW, Lastmanagement und PV-Überschussladen. E-Mobilität professionell installiert."
                imageSrc="/img-wallbox.jpg"
                imageAlt="Wallbox E-Auto"
                icon={Car}
                badge="Schwerpunkt"
                href="/leistungen/privatkunden#wallbox"
              />
            </FadeIn>
            <FadeIn delay={0.2}>
              <ServiceCard3D 
                title="Zählerschrank-Modernisierung"
                description="Von der Stromverteilung bis zur Kommunikationstechnik: Das Herzstück Ihrer Anlage."
                imageSrc="/img-zaehler.jpg"
                imageAlt="Zählerschrank"
                icon={BatteryCharging}
                badge="Schwerpunkt"
                href="/leistungen/privatkunden#zaehler"
              />
            </FadeIn>
            <FadeIn delay={0.3}>
              <ServiceCard3D 
                title="Intelligente Gebäudesteuerung"
                description="Lichtsteuerung, Jalousiensteuerung, Rauchmelder und Türklingel — alles vernetzt, alles im Griff."
                imageSrc="/img-smarthome.jpg"
                imageAlt="Smart Home"
                icon={MonitorSmartphone}
                badge="Schwerpunkt"
                href="/leistungen/privatkunden#smarthome"
              />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* SECTION 4: ENERGIE DER ZUKUNFT */}
      <section className="relative overflow-hidden py-0">
        <div
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/img-energie-zukunft.jpg')" }}
        />
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-background via-background/90 to-background/40" />

        <div className="container mx-auto px-4 md:px-6 relative z-20 py-28 md:py-36">
          <div className="max-w-2xl">
            <FadeIn>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-6">
                <Sun className="w-4 h-4" /> Photovoltaik & Energieberatung
              </div>
              <h2 className="text-4xl md:text-6xl font-heading font-bold leading-[1.1] mb-6">
                Die Welt von<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-sky-300">morgen. Heute.</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-xl">
                Wer heute in Photovoltaik investiert, zahlt morgen keine Stromrechnung mehr. Wir planen Ihre Anlage individuell — inklusive Speicher, Wallbox-Integration und vollständiger Netzanmeldung. Und wer erst verstehen will, wo sein Strom bleibt: Wir beraten Sie ehrlich und ohne Schönrechnen.
              </p>
            </FadeIn>

            <FadeIn delay={0.1} className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
              {[
                { icon: Sun, label: "PV-Planung & Montage", sub: "Komplett aus einer Hand" },
                { icon: TrendingDown, label: "Energieberatung", sub: "Einsparpotenziale erkennen" },
                { icon: Leaf, label: "CO₂-neutral", sub: "Für kommende Generationen" },
              ].map(({ icon: Icon, label, sub }, i) => (
                <div key={i} className="bg-card/60 backdrop-blur-sm border border-border rounded-2xl p-5 flex flex-col gap-2">
                  <Icon className="w-6 h-6 text-primary" />
                  <span className="font-heading font-bold text-sm">{label}</span>
                  <span className="text-xs text-muted-foreground">{sub}</span>
                </div>
              ))}
            </FadeIn>

            <FadeIn delay={0.2} className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:023048499"
                className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full font-bold shadow-[0_0_20px_rgba(0,156,223,0.3)] hover:shadow-[0_0_30px_rgba(0,156,223,0.5)] hover:-translate-y-1 transition-all duration-300"
              >
                <Phone className="w-5 h-5" /> Jetzt beraten lassen
              </a>
              <Link
                href="/leistungen/privatkunden#pv"
                className="inline-flex items-center justify-center gap-2 bg-card/60 backdrop-blur-md border border-border px-8 py-4 rounded-full font-bold hover:border-primary/50 transition-all duration-300"
              >
                PV & Energieberatung <ArrowRight className="w-5 h-5" />
              </Link>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* SECTION 5: BUILDING TECH */}
      <BuildingTech />

      {/* SECTION 5: PARTNER LOGOS */}
      <section className="py-10 border-b border-border bg-card/30 overflow-hidden relative">
        <div className="container mx-auto px-4 md:px-6 mb-6 text-center">
          <p className="text-xs font-heading font-semibold text-muted-foreground uppercase tracking-widest">Unsere Markenpartner</p>
        </div>
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-card/50 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-card/50 to-transparent z-10 pointer-events-none" />
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex gap-14 items-center px-8">
              {[
                { src: "/brands/hager.svg",       alt: "Hager" },
                { src: "/brands/busch-jaeger.svg", alt: "Busch-Jäger" },
                { src: "/brands/telenot.svg",      alt: "TeleNot" },
                { src: "/brands/siedle.svg",        alt: "Siedle" },
                { src: "/brands/bega.svg",          alt: "BEGA" },
                { src: "/brands/eltako.svg",        alt: "Eltako" },
              ].map((brand, idx) => (
                <div key={idx} className="flex items-center gap-14">
                  <img
                    src={brand.src}
                    alt={brand.alt}
                    className="h-8 md:h-9 w-auto object-contain opacity-50 hover:opacity-90 transition-opacity duration-300 grayscale hover:grayscale-0"
                    draggable={false}
                  />
                  <span className="text-primary/40 text-xs select-none">◆</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 6: SERVICES SPLIT */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <FadeIn className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">Für jeden die richtige Lösung</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Ob Privat oder Gewerbe — wir haben das passende Angebot.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <FadeIn delay={0.1}>
              <Link href="/leistungen/privatkunden" className="block h-full bg-card rounded-3xl p-10 border border-border hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(0,156,223,0.1)] group">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                  <HomeIcon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-heading font-bold mb-3">Privatkunden</h3>
                <p className="text-muted-foreground mb-8">
                  Wallbox, Smart Home, E-Check, PV-Anlagen und mehr für Ihr Zuhause.
                </p>
                <div className="flex flex-wrap gap-2 mb-10">
                  {["Wallbox", "Smart Home", "PV-Planung", "Energieberatung", "E-Check", "Zähleranlage"].map(tag => (
                    <span key={tag} className="bg-primary/10 text-primary text-xs font-medium px-3 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-2 text-primary font-bold group-hover:gap-3 transition-all">
                  Privat-Leistungen <ArrowRight className="w-5 h-5" />
                </div>
              </Link>
            </FadeIn>

            <FadeIn delay={0.2}>
              <Link href="/leistungen/gewerbe" className="block h-full bg-card rounded-3xl p-10 border border-border hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(0,156,223,0.1)] group">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                  <Building2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-heading font-bold mb-3">Gewerbe & Industrie</h3>
                <p className="text-muted-foreground mb-8">
                  Objektbetreuung, Industrieinstallation und Beleuchtungsplanung für Betriebe.
                </p>
                <div className="flex flex-wrap gap-2 mb-10">
                  {["Objektbetreuung", "Industrie", "Beleuchtung", "Umbau"].map(tag => (
                    <span key={tag} className="bg-primary/10 text-primary text-xs font-medium px-3 py-1 rounded-full">
                      {tag}
                    </span>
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

      {/* SECTION 7: STEPPER */}
      <section className="py-24 bg-card/20 border-t border-border">
        <div className="container mx-auto px-4 md:px-6">
          <FadeIn className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">So einfach geht's</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              In 4 transparenten Schritten zu Ihrem elektrischen Wunschprojekt.
            </p>
          </FadeIn>

          <div className="relative">
            <div className="hidden md:block absolute top-10 left-[10%] right-[10%] h-0.5 bg-border">
              <div className="h-full bg-primary w-full origin-left scale-x-0 transition-transform duration-1000 delay-500 hover:scale-x-100" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
              {[
                { title: "Anfrage", desc: "Kontaktieren Sie uns telefonisch oder per Formular." },
                { title: "Vor-Ort-Termin", desc: "Wir kommen zu Ihnen und besichtigen das Projekt." },
                { title: "Festpreis-Angebot", desc: "Sie erhalten ein transparentes, verbindliches Angebot." },
                { title: "Montage & Übergabe", desc: "Fachgerechte Ausführung und sorgfältige Übergabe." }
              ].map((step, i) => (
                <FadeIn key={i} delay={i * 0.1} className="flex flex-col items-center text-center">
                  <div className="w-20 h-20 rounded-full bg-card border-4 border-background shadow-[0_0_0_2px_hsl(var(--primary))] flex items-center justify-center text-2xl font-heading font-bold text-primary mb-6 bg-background">
                    {i + 1}
                  </div>
                  <h3 className="text-xl font-heading font-bold mb-3">{step.title}</h3>
                  <p className="text-muted-foreground text-sm">{step.desc}</p>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: REVIEWS */}
      <section className="py-24 bg-background border-t border-border relative">
        <div className="container mx-auto px-4 md:px-6">
          <FadeIn className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">Das sagen unsere Kunden</h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((rev, i) => (
              <FadeIn key={i} delay={i * 0.1} className="bg-card border border-border p-8 rounded-3xl flex flex-col justify-between">
                <div>
                  <div className="flex text-primary mb-4">
                    {[...Array(rev.rating)].map((_, j) => <span key={j}>★</span>)}
                  </div>
                  <p className="text-muted-foreground leading-relaxed mb-6 italic">"{rev.text}"</p>
                </div>
                <div className="font-heading font-bold">{rev.name}</div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: CTA */}
      <section className="py-24 relative overflow-hidden bg-card/30 border-t border-border">
        <div className="absolute inset-0 bg-primary/5" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl h-full bg-primary/20 blur-[150px] pointer-events-none rounded-full" />
        
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <FadeIn>
            <h2 className="text-4xl md:text-6xl font-heading font-bold mb-6">Bereit für Ihr nächstes Projekt?</h2>
            <p className="text-muted-foreground text-xl max-w-2xl mx-auto mb-10">
              Rufen Sie uns an. Wir beraten Sie gern persönlich und unverbindlich.
            </p>
            <a href="tel:023048499" className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full text-base font-semibold shadow-[0_0_16px_rgba(0,156,223,0.3)] hover:shadow-[0_0_24px_rgba(0,156,223,0.5)] hover:-translate-y-0.5 transition-all duration-300">
              <Phone className="w-4 h-4" /> Jetzt unverbindlich anfragen
            </a>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
