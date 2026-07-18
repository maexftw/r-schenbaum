import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { Sun, ArrowUpDown, Bell, ShieldAlert, Zap, ArrowRight } from "lucide-react";

const hotspots = [
  { id: 1, x: "28%", y: "32%", label: "Lichtsteuerung", icon: Sun, desc: "Automatisch & dimmbar" },
  { id: 2, x: "62%", y: "22%", label: "Jalousiensteuerung", icon: ArrowUpDown, desc: "Zeitgesteuert & per App" },
  { id: 3, x: "74%", y: "58%", label: "Türkommunikation", icon: Bell, desc: "Video-Klingel & Öffner" },
  { id: 4, x: "42%", y: "62%", label: "Rauchmelder", icon: ShieldAlert, desc: "Vernetzt & alarmierend" },
  { id: 5, x: "54%", y: "40%", label: "Smart Meter", icon: Zap, desc: "Verbrauch im Blick" },
];

export function BuildingTech() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section className="relative overflow-hidden" style={{ minHeight: "600px" }}>
      {/* House photo background */}
      <div className="absolute inset-0">
        <img src="/img-haus.jpg" alt="Smart Home" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/20" />
      </div>

      <div className="relative z-10 container mx-auto px-4 md:px-6 py-24 min-h-[600px] flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full">
          {/* Left: Text */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/40 bg-primary/15 text-primary text-sm font-medium mb-6">
              Intelligente Gebäudesteuerung (Smart Home)
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6 leading-tight text-white">
              Ihr Zuhause.<br />Vollständig vernetzt.
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-10 max-w-xl">
              Von der intelligenten Lichtsteuerung über vernetzte Rauchmelder bis zur ferngesteuerten Jalousie — wir installieren Systeme, die Ihr Leben einfacher, sicherer und effizienter machen.
            </p>
            <Link href="/leistungen/privatkunden/smarthome" className="group inline-flex items-center gap-2 bg-primary text-white px-7 py-3.5 rounded-full font-semibold shadow-[0_0_20px_rgba(0,156,223,0.3)] hover:shadow-[0_0_30px_rgba(0,156,223,0.5)] hover:-translate-y-0.5 transition-all">
              Mehr zu Gebäudesteuerung
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Right: Hotspot image panel — hidden on mobile */}
          <div className="relative hidden lg:block" style={{ height: "440px" }}>
            {/* Semi-transparent house preview panel */}
            <div className="absolute inset-0 rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
              <img src="/img-haus.jpg" alt="Smart Home Hotspots" className="w-full h-full object-cover opacity-80" />
              <div className="absolute inset-0 bg-black/30" />
            </div>

            {/* Hotspot dots */}
            {hotspots.map((spot) => (
              <div
                key={spot.id}
                className="absolute z-20 cursor-pointer"
                style={{ left: spot.x, top: spot.y, transform: "translate(-50%,-50%)" }}
                onMouseEnter={() => setActive(spot.id)}
                onMouseLeave={() => setActive(null)}
              >
                {/* Ping ring */}
                <span
                  className="absolute rounded-full bg-primary/40 animate-ping"
                  style={{ width: 36, height: 36, top: -10, left: -10 }}
                />
                {/* Solid dot */}
                <div className="relative w-4 h-4 rounded-full bg-primary border-2 border-white shadow-[0_0_10px_rgba(0,156,223,0.8)]" />

                {/* Tooltip */}
                <AnimatePresence>
                  {active === spot.id && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white text-gray-900 rounded-xl shadow-2xl px-4 py-3 min-w-[160px] pointer-events-none"
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <spot.icon className="w-4 h-4 text-primary" />
                        <span className="font-heading font-bold text-sm">{spot.label}</span>
                      </div>
                      <p className="text-xs text-gray-500">{spot.desc}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
