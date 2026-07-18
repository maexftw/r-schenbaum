import { motion } from "framer-motion";
import { Link } from "wouter";
import { CheckCircle2, Sun, ShieldAlert, ArrowUpDown, Bell, Wifi, ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/ui/animations";

export function BuildingTech() {
  return (
    <section className="py-24 bg-[#0a0a0a] text-white overflow-hidden relative">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <FadeIn direction="right">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-6">
              Intelligente Gebäudesteuerung (Smart Home)
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6 leading-tight">
              Ihr Zuhause.<br />Vollständig vernetzt.
            </h2>
            <p className="text-gray-400 text-lg md:text-xl leading-relaxed mb-10 max-w-xl">
              Von der intelligenten Lichtsteuerung über vernetzte Rauchmelder bis zur ferngesteuerten Jalousie — wir installieren Systeme, die Ihr Leben einfacher, sicherer und effizienter machen. Mit Marken wie Busch-Jäger, Hager und Eltako.
            </p>

            <ul className="space-y-5 mb-10">
              {[
                { text: "Lichtsteuerung & Dimmung", icon: Sun },
                { text: "Rauchmelder & Alarmanlagen", icon: ShieldAlert },
                { text: "Jalousien- & Rolladensteuerung", icon: ArrowUpDown },
                { text: "Türkommunikation & Videoklingel", icon: Bell },
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-4 text-gray-200 font-medium text-lg">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
                    <item.icon className="w-5 h-5" />
                  </div>
                  {item.text}
                </li>
              ))}
            </ul>

            <Link href="/leistungen/privatkunden#smarthome" className="group inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full font-bold shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:shadow-[0_0_30px_rgba(245,158,11,0.5)] hover:-translate-y-1 transition-all">
              Mehr zu Gebäudesteuerung
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </FadeIn>

          <FadeIn direction="left" className="relative h-[500px] md:h-[600px] flex items-center justify-center">
            <div className="absolute w-64 h-64 bg-primary/10 blur-[80px] rounded-full z-0" />
            
            <div className="relative w-full max-w-md aspect-square z-10 flex items-end justify-center pb-12">
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 400">
                {/* House Silhouette */}
                <path d="M 50 380 L 50 180 L 200 50 L 350 180 L 350 380 Z" fill="#171717" stroke="rgba(255,255,255,0.05)" strokeWidth="4" />
                {/* Connecting lines */}
                <motion.path 
                  d="M 200 200 L 125 280 M 200 200 L 275 280 M 200 200 L 125 150 M 200 200 L 275 150" 
                  stroke="rgba(245,158,11,0.5)" 
                  strokeWidth="2" 
                  strokeDasharray="4 4"
                  animate={{ opacity: [0.3, 0.7, 0.3] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                />
              </svg>

              <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 gap-12 p-24">
                {[
                  { x: "-translate-x-2", y: "translate-y-2", Icon: Sun, color: "text-amber-400", delay: 0 },
                  { x: "translate-x-2", y: "translate-y-2", Icon: ShieldAlert, color: "text-red-400", delay: 0.7 },
                  { x: "-translate-x-2", y: "translate-y-12", Icon: Bell, color: "text-blue-400", delay: 1.4 },
                  { x: "translate-x-2", y: "translate-y-12", Icon: Wifi, color: "text-green-400", delay: 2.1 },
                ].map((item, i) => (
                  <div key={i} className={`relative flex items-center justify-center ${item.x} ${item.y}`}>
                    <div className="w-16 h-20 md:w-20 md:h-24 bg-primary/20 border border-primary/30 shadow-[0_0_20px_rgba(245,158,11,0.2)] rounded-lg" />
                    <motion.div 
                      className="absolute -top-8 md:-top-10 bg-[#222] border border-gray-700 p-2 md:p-3 rounded-2xl shadow-xl z-20"
                      animate={{ y: [0, -4, 0] }}
                      transition={{ repeat: Infinity, duration: 3, delay: item.delay }}
                    >
                      <item.Icon className={`w-5 h-5 md:w-6 md:h-6 ${item.color}`} />
                    </motion.div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
