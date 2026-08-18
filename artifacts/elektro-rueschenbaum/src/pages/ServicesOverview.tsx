import { Link } from "wouter";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/animations";
import { 
  Home as HomeIcon, Building2, Car, MonitorSmartphone, BatteryCharging, 
  ShieldCheck, Sun, Hammer, Zap, Lightbulb, Factory, Wrench, ThermometerSun, 
  Settings, Network, ArrowRight, TrendingDown
} from "lucide-react";
import { SeoHead } from "@/components/seo/SeoHead";
import { getBreadcrumbSchema } from "@/lib/seo-schemas";

export function ServicesOverview() {
  const privateServices = [
    { title: "Wallbox-Installation", icon: Car, href: "/leistungen/privatkunden/wallbox" },
    { title: "Intelligente Gebäudesteuerung", icon: MonitorSmartphone, href: "/leistungen/privatkunden/smarthome" },
    { title: "Zähleranlage", icon: BatteryCharging, href: "/leistungen/privatkunden/zaehler" },
    { title: "PV-Planung & Beratung", icon: Sun, href: "/leistungen/privatkunden/pv" },
    { title: "Energieberatung", icon: TrendingDown, href: "/leistungen/privatkunden/energieberatung" },
    { title: "Installationsarbeiten", icon: Hammer, href: "/leistungen/privatkunden/installation" },
    { title: "Überspannungsschutz", icon: Zap, href: "/leistungen/privatkunden/schutz" },
    { title: "Gartenbeleuchtung", icon: Lightbulb, href: "/leistungen/privatkunden/garten" },
    { title: "SAT-Anlagen", icon: Zap, href: "/leistungen/privatkunden/sat" },
    { title: "Netzwerktechnik", icon: Network, href: "/leistungen/privatkunden/netzwerk" },
  ];

  const commercialServices = [
    { title: "Objektbetreuung", icon: Building2, href: "/leistungen/gewerbe/objekt" },
    { title: "Industrie-Installation", icon: Factory, href: "/leistungen/gewerbe/industrie" },
    { title: "E-Check & Geräteprüfung", icon: ShieldCheck, href: "/leistungen/gewerbe/echeck" },
    { title: "Reparaturen & Wartung", icon: Wrench, href: "/leistungen/gewerbe/reparatur" },
    { title: "Beleuchtungsplanung", icon: Lightbulb, href: "/leistungen/gewerbe/beleuchtung" },
    { title: "Umbau & Modernisierung", icon: Hammer, href: "/leistungen/gewerbe/umbau" },
    { title: "Wärmepumpen", icon: ThermometerSun, href: "/leistungen/gewerbe/pumpen" },
    { title: "Steuerungstechnik", icon: Settings, href: "/leistungen/gewerbe/steuerung" },
    { title: "Netzwerktechnik", icon: Network, href: "/leistungen/gewerbe/netzwerk-gewerbe" },
    { title: "Baustromverteiler", icon: Zap, href: "/leistungen/gewerbe/baustrom" },
    { title: "Alarmanlagen & Video", icon: ShieldCheck, href: "/leistungen/gewerbe/alarmanlagen-gewerbe" },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <SeoHead
        title="Elektro-Leistungen Schwerte & Dortmund | Meisterbetrieb Rüschenbaum"
        description="Alle Elektrodienstleistungen aus einer Hand: Photovoltaik, Wallbox, Smart Home, E-Check, Zähleranlagen und Industrieinstallation in Schwerte und Dortmund."
        canonicalPath="/leistungen"
        schema={getBreadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Leistungen", url: "/leistungen" }
        ])}
      />

      {/* HEADER */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-40 bg-fixed"
          style={{ backgroundImage: "url('/img-elektriker.jpg')" }}
        />
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-background via-background/60 to-transparent" />
        
        <div className="container mx-auto px-4 md:px-6 relative z-20 text-center pt-20">
          <FadeIn>
            <h1 className="text-5xl md:text-7xl font-heading font-bold tracking-tight text-foreground leading-[1.1] mb-6 drop-shadow-lg">
              Unsere Leistungen
            </h1>
            <p className="text-xl md:text-2xl text-foreground drop-shadow-md max-w-3xl mx-auto font-medium">
              Vom privaten Haushalt bis zur industriellen Anlage.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* PRIVATE KUNDEN */}
      <section className="py-24 border-b border-border/50">
        <div className="container mx-auto px-4 md:px-6">
          <FadeIn className="flex items-center gap-4 mb-12">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
              <HomeIcon className="w-8 h-8" />
            </div>
            <h2 className="text-4xl md:text-5xl font-heading font-bold">Privatkunden</h2>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {privateServices.map((service, i) => (
              <StaggerItem key={i}>
                <Link href={service.href} className="flex flex-col h-full bg-card border border-border rounded-2xl p-6 md:p-8 hover:border-primary/50 hover:bg-card/80 hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(0,156,223,0.1)] transition-all duration-300 group">
                  <service.icon className="w-12 h-12 text-primary mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="font-heading font-bold text-xl mb-3">{service.title}</h3>
                  <span className="mt-auto inline-flex items-center gap-1.5 text-primary text-sm font-medium">
                    Mehr erfahren <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <FadeIn>
            <Link href="/leistungen/privatkunden" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full font-bold shadow-lg hover:shadow-[0_0_20px_rgba(0,156,223,0.4)] hover:-translate-y-1 transition-all group">
              Alle Privatkunden-Leistungen
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* GEWERBE & INDUSTRIE */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <FadeIn className="flex items-center gap-4 mb-12">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
              <Building2 className="w-8 h-8" />
            </div>
            <h2 className="text-4xl md:text-5xl font-heading font-bold">Gewerbe & Industrie</h2>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {commercialServices.map((service, i) => (
              <StaggerItem key={i}>
                <Link href={service.href} className="flex flex-col h-full bg-card border border-border rounded-2xl p-6 md:p-8 hover:border-primary/50 hover:bg-card/80 hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(0,156,223,0.1)] transition-all duration-300 group">
                  <service.icon className="w-12 h-12 text-primary mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="font-heading font-bold text-xl mb-3">{service.title}</h3>
                  <span className="mt-auto inline-flex items-center gap-1.5 text-primary text-sm font-medium">
                    Mehr erfahren <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <FadeIn>
            <Link href="/leistungen/gewerbe" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full font-bold shadow-lg hover:shadow-[0_0_20px_rgba(0,156,223,0.4)] hover:-translate-y-1 transition-all group">
              Alle Gewerbe-Leistungen
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
