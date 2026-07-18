import { useState } from "react";
import { Link } from "wouter";
import { FadeIn, StaggerContainer, StaggerItem, StatCounter } from "@/components/ui/animations";
import { Phone, ArrowRight, Zap, Car, BatteryCharging, Sun, Activity, ThermometerSun, MonitorSmartphone } from "lucide-react";
import { ElectricalCanvas } from "@/components/ElectricalCanvas";
import { ServiceCard3D } from "@/components/ServiceCard3D";
import { EnergyPath } from "@/components/EnergyPath";
import { CalcModal } from "@/components/CalcModal";

export function Home() {
  const [modalType, setModalType] = useState<"wallbox" | "pv" | null>(null);

  const reviews = [
    { name: "Stefan Graf", text: "Der Monteur hat einwandfrei gearbeitet, war sehr sachkundig und umsichtig. Es wurde alles zur vollsten Zufriedenheit und schnell erledigt.", rating: 5 },
    { name: "Tina Kafol", text: "Sehr kompetente und kundenorientierte, herzliche Hilfe. Sehr zuverlässig und schnell vor Ort. Starke Professionalität.", rating: 5 },
    { name: "Ines Evers", text: "Sehr zuverlässige und kundenorientierte Firma. Auch in dringenden Fällen schnell vor Ort.", rating: 5 }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* SECTION 1: HERO */}
      <section className="relative h-[100dvh] flex items-center justify-center overflow-hidden">
        {/* Background image & canvas */}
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
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400">
                  Rüschenbaum
                </span>
              </h1>
            </FadeIn>

            <FadeIn delay={0.2}>
              <h2 className="text-2xl md:text-3xl font-heading font-medium text-muted-foreground mb-12 max-w-2xl leading-relaxed">
                Ihr erfahrener Elektriker aus Dortmund. Maßgeschneiderte Lösungen für Energie und Installation.
              </h2>
            </FadeIn>

            <FadeIn delay={0.3} className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10 mb-12">
              <StatCounter value={50} suffix="+" label="Jahre Erfahrung" />
              <StatCounter value={1200} suffix="+" label="Projekte" />
              <StatCounter value={4.9} suffix="★" label="Google" />
              <StatCounter value={24} suffix="h" label="Rückmeldung" />
            </FadeIn>

            <FadeIn delay={0.4} className="flex flex-col sm:flex-row gap-4">
              <a href="tel:023048499" className="group flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full font-bold shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:shadow-[0_0_30px_rgba(245,158,11,0.5)] hover:-translate-y-1 transition-all duration-300">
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

        {/* Floating Phone Button */}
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
                "Festpreis-Angebote", 
                "Regional aus Dortmund", 
                "Netzanmeldung inklusive", 
                "50 Jahre Erfahrung"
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
                title="Photovoltaik & Wechselrichter"
                description="Fachgerechte Planung und Montage von PV-Anlagen nach dem Erneuerbare-Energien-Gesetz."
                imageSrc="/img-pv.jpg"
                imageAlt="Photovoltaik Anlage"
                icon={Sun}
                badge="Schwerpunkt"
                href="/leistungen#pv"
              />
            </FadeIn>
            <FadeIn delay={0.2}>
              <ServiceCard3D 
                title="Wallbox-Installation"
                description="11/22 kW, Lastmanagement und PV-Überschussladen. E-Mobilität professionell installiert."
                imageSrc="/img-wallbox.jpg"
                imageAlt="Wallbox E-Auto"
                icon={Car}
                badge="Schwerpunkt"
                href="/leistungen#wallbox"
              />
            </FadeIn>
            <FadeIn delay={0.3}>
              <ServiceCard3D 
                title="Zählerschrank-Modernisierung"
                description="Von der Stromverteilung bis zur Kommunikationstechnik: Das Herzstück Ihrer Anlage."
                imageSrc="/img-zaehler.jpg"
                imageAlt="Zählerschrank"
                icon={BatteryCharging}
                badge="Schwerpunkt"
                href="/leistungen#zaehler"
              />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* SECTION 4: ENERGY PATH (Scrollytelling) */}
      <EnergyPath />

      {/* SECTION 5: CALCULATORS */}
      <section className="py-24 bg-background border-y border-border relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/5 blur-[150px] pointer-events-none rounded-full" />
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <FadeIn className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">Was bringt das mir?</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Berechnen Sie Ihre individuelle Ersparnis durch erneuerbare Energien.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <FadeIn delay={0.1} className="bg-card border border-border p-8 rounded-3xl flex flex-col items-center text-center shadow-lg hover:border-primary/50 transition-colors">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-6">
                <Car className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-heading font-bold mb-3">Wallbox-Rechner</h3>
              <p className="text-muted-foreground mb-8">Wie viel sparen Sie mit einer Wallbox gegenüber einem Verbrenner?</p>
              <button 
                onClick={() => setModalType("wallbox")}
                className="w-full py-4 rounded-xl border border-primary text-primary font-bold hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                Rechner öffnen
              </button>
            </FadeIn>

            <FadeIn delay={0.2} className="bg-card border border-border p-8 rounded-3xl flex flex-col items-center text-center shadow-lg hover:border-primary/50 transition-colors">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-6">
                <Sun className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-heading font-bold mb-3">PV-Planer</h3>
              <p className="text-muted-foreground mb-8">Welche PV-Anlage passt zu Ihrem Dach und wie hoch ist der Ertrag?</p>
              <button 
                onClick={() => setModalType("pv")}
                className="w-full py-4 rounded-xl border border-primary text-primary font-bold hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                Rechner öffnen
              </button>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* SECTION 6: COMPACT SERVICES PREVIEW */}
      <section className="py-24 bg-card/20">
        <div className="container mx-auto px-4 md:px-6">
          <FadeIn className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">Alle unsere Leistungen</h2>
              <p className="text-muted-foreground text-lg max-w-xl">
                Von der Steckdose bis zur Industrieanlage.
              </p>
            </div>
            <Link href="/leistungen" className="inline-flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all shrink-0">
              Alle 13 Leistungen ansehen <ArrowRight className="w-5 h-5" />
            </Link>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { title: "PV-Anlagen", icon: Sun },
              { title: "Wallbox", icon: Car },
              { title: "Smart Home", icon: MonitorSmartphone },
              { title: "E-Check", icon: Activity },
              { title: "Wärmepumpen", icon: ThermometerSun },
              { title: "Netzwerktechnik", icon: Zap }
            ].map((s, i) => (
              <StaggerItem key={i}>
                <Link href="/leistungen" className="flex flex-col items-center justify-center p-6 bg-card border border-border rounded-2xl hover:border-primary/50 hover:bg-card/80 transition-colors h-full text-center group">
                  <s.icon className="w-8 h-8 text-primary mb-3 group-hover:scale-110 transition-transform" />
                  <span className="font-heading font-semibold text-sm">{s.title}</span>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* SECTION 7: STEPPER */}
      <section className="py-24 bg-background border-t border-border">
        <div className="container mx-auto px-4 md:px-6">
          <FadeIn className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">So einfach geht's</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              In 4 transparenten Schritten zu Ihrem elektrischen Wunschprojekt.
            </p>
          </FadeIn>

          <div className="relative">
            {/* Desktop connecting line */}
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
      <section className="py-24 bg-card/30 border-t border-border relative">
        <div className="container mx-auto px-4 md:px-6">
          <FadeIn className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">Das sagen unsere Kunden</h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((rev, i) => (
              <FadeIn key={i} delay={i * 0.1} className="bg-background border border-border p-8 rounded-3xl flex flex-col justify-between">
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
      <section className="py-24 relative overflow-hidden bg-background">
        <div className="absolute inset-0 bg-primary/10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl h-full bg-primary/20 blur-[150px] pointer-events-none rounded-full" />
        
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <FadeIn>
            <h2 className="text-4xl md:text-6xl font-heading font-bold mb-6">Bereit für Ihr nächstes Projekt?</h2>
            <p className="text-muted-foreground text-xl max-w-2xl mx-auto mb-10">
              Rufen Sie uns an. Wir beraten Sie gern persönlich und unverbindlich.
            </p>
            <a href="tel:023048499" className="inline-flex items-center justify-center gap-3 bg-primary text-primary-foreground px-10 py-5 rounded-full text-xl font-bold shadow-[0_0_30px_rgba(245,158,11,0.4)] hover:scale-105 hover:shadow-[0_0_40px_rgba(245,158,11,0.6)] transition-all animate-pulse-ring relative">
              <span className="relative z-10 flex items-center gap-3"><Phone className="w-6 h-6" /> Jetzt unverbindlich anfragen</span>
              <div className="absolute inset-0 rounded-full border border-primary animate-[pulse-ring_2s_ease-out_infinite]" />
            </a>
          </FadeIn>
        </div>
      </section>

      <CalcModal type={modalType} onClose={() => setModalType(null)} />
    </div>
  );
}
