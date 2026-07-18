import { Link } from "wouter";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/animations";
import { 
  CheckCircle2, 
  Home, 
  Settings, 
  Wifi, 
  Sun, 
  Cpu, 
  BatteryCharging, 
  Plug, 
  Zap, 
  Wind,
  ShieldAlert,
  Car,
  ThermometerSun,
  Phone
} from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    title: "E-Check",
    desc: "Unsere Techniker überprüfen Ihre Elektrik gemäß VDE-Standards und stellen Ihnen eine offizielle Prüfplakette aus. Nach erfolgreicher Prüfung erhalten Sie eine offizielle Bestätigung. Sichern Sie sich jetzt die Gewissheit, dass Ihr Zuhause elektrisch sicher ist!",
    icon: CheckCircle2
  },
  {
    title: "Fußboden-Speicherheizung",
    desc: "Die Umrüstung auf eine Smart-Home-Fußbodenheizung ist meist unkompliziert und erfordert in den meisten Fällen keinen zusätzlichen baulichen Aufwand.",
    icon: ThermometerSun
  },
  {
    title: "Altbau/Modernisierung",
    desc: "Bringen Sie Ihre Immobilie auf die aktuellen Sicherheitsstandards mit unserem ersten Schritt zur Wohnungssanierung.",
    icon: Home
  },
  {
    title: "SAT-Anlagen",
    desc: "SAT bietet eine breite Senderauswahl und ermöglicht den Empfang auch in entlegenen Regionen, jedoch sollte vor der Installation als Mieter die Erlaubnis eingeholt werden.",
    icon: Wifi
  },
  {
    title: "Steuerungs-Technik",
    desc: "Unser Service umfasst z.B. die Einrichtung der Steuerung von Pumpenanlagen, wie auch Torlichtschranken und anderer technischer Systeme.",
    icon: Settings
  },
  {
    title: "Netzwerktechnik",
    desc: "Wir sind spezialisiert auf den Ein- und Umbau von Netzwerk- und Glasfaseranschlüssen, besonders für Bürohäuser.",
    icon: Cpu
  },
  {
    title: "Gartenbeleuchtung",
    desc: "Verwandeln Sie mit moderner Gartenbeleuchtung Ihren Außenbereich in eine stilvolle und sichere Oase, die Tag und Nacht beeindruckt.",
    icon: Sun
  },
  {
    title: "Smart Home",
    desc: "Wir sind darauf spezialisiert, die perfekten Komponenten für Ihr Smart-Home-System auszuwählen und sicherzustellen, dass sie nahtlos zusammenarbeiten.",
    icon: Zap
  },
  {
    title: "Zähleranlage",
    desc: "Von der Stromverteilung bis zur Kommunikationstechnik: Das Herzstück jeder elektrischen Anlage des Hauses.",
    icon: BatteryCharging
  },
  {
    title: "PV-Anlagen",
    desc: "Als Elektriker in Dortmund bieten wir fachgerechte Planung und Montage von Photovoltaik-Anlagen unter Berücksichtigung des Erneuerbare-Energien-Gesetzes an.",
    icon: Sun
  },
  {
    title: "Wärmepumpen",
    desc: "Wärmepumpen bieten umfassende Funktionen zur Heizung und senken dabei die Heizkosten, schonen die Umwelt und sind weitgehend wartungsarm.",
    icon: Wind
  },
  {
    title: "Wallbox Anlagen",
    desc: "Nutzen Sie die Vorzüge der E-Mobilität durch den Einbau einer Wallbox-Anlage zum Aufladen Ihres Elektrofahrzeugs.",
    icon: Car
  },
  {
    title: "Überspannungs-Schutz",
    desc: "Sichern Sie Ihr Zuhause, Ihre Geräte und wichtige Daten vor Schäden durch Überspannung.",
    icon: ShieldAlert
  }
];

export function Services() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* HEADER */}
      <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 border-b border-border bg-card/30 overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 blur-[120px] rounded-full translate-x-1/3 -translate-y-1/3 pointer-events-none" />
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary text-sm font-medium mb-6">
              Unsere Leistungen
            </div>
            <h1 className="text-4xl md:text-6xl font-heading font-bold tracking-tight text-foreground leading-[1.1] mb-6 max-w-3xl">
              Komplettlösungen für Ihre Elektrik
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl">
              Von der Steckdose bis zur komplexen Industrieanlage – wir bieten Ihnen das gesamte Spektrum moderner Elektrotechnik aus Meisterhand.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* GRID SECTION */}
      <section className="py-20 bg-background relative">
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 perspective-1000">
            {services.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="transform-style-3d group"
              >
                <motion.div
                  whileHover={{ 
                    rotateX: -5,
                    rotateY: 5,
                    translateZ: 20
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="bg-card border border-border p-8 rounded-3xl h-full flex flex-col relative overflow-hidden shadow-lg"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -z-10 transition-transform group-hover:scale-150 duration-700" />
                  
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(245,158,11,0.1)] group-hover:bg-primary group-hover:text-primary-foreground text-primary transition-colors duration-300">
                    <service.icon className="w-7 h-7" />
                  </div>
                  
                  <h3 className="text-xl font-heading font-bold mb-4 text-foreground group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-muted-foreground leading-relaxed flex-1">
                    {service.desc}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA */}
      <section className="py-24 bg-card/50 relative border-t border-border">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">Projekt geplant?</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
              Sprechen Sie uns an. Wir beraten Sie gerne unverbindlich zu Ihrem Bau- oder Sanierungsvorhaben.
            </p>
            <a href="tel:023048499" className="inline-flex items-center justify-center gap-3 bg-primary text-primary-foreground px-8 py-4 rounded-full font-bold shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:shadow-[0_0_30px_rgba(245,158,11,0.5)] transition-all">
              <Phone className="w-5 h-5" />
              02304 / 8499 anrufen
            </a>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
