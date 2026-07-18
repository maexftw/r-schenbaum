import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Sun, Wind, ShieldCheck, Lightbulb, BellRing } from "lucide-react";

/* ─── Licht Widget ─────────────────────────────── */
function LightWidget() {
  const [on, setOn] = useState(true);
  useEffect(() => {
    const t = setInterval(() => setOn((p) => !p), 3000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="bg-slate-900/80 backdrop-blur-sm border border-white/10 rounded-2xl p-5 flex flex-col gap-4 select-none">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Lightbulb className="w-4 h-4 text-primary" />
          <span className="text-xs font-heading font-semibold text-white/80">Lichtsteuerung</span>
        </div>
        <motion.div
          animate={{ backgroundColor: on ? "#22c55e" : "#6b7280" }}
          transition={{ duration: 0.4 }}
          className="w-2 h-2 rounded-full"
        />
      </div>

      {/* Light bulb glow effect */}
      <div className="flex items-center justify-center py-4 relative">
        <motion.div
          animate={{
            boxShadow: on
              ? "0 0 60px 30px rgba(253,224,71,0.25), 0 0 20px 8px rgba(253,224,71,0.4)"
              : "0 0 0px 0px rgba(253,224,71,0)",
            opacity: on ? 1 : 0.25,
          }}
          transition={{ duration: 0.6 }}
          className="w-16 h-16 rounded-full bg-yellow-300/10 flex items-center justify-center"
        >
          <motion.div
            animate={{ color: on ? "#fde047" : "#6b7280" }}
            transition={{ duration: 0.5 }}
          >
            <Lightbulb className="w-8 h-8" />
          </motion.div>
        </motion.div>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-xs text-white/60">
          <span>Wohnzimmer</span>
          <motion.span animate={{ color: on ? "#fde047" : "#6b7280" }}>
            {on ? "70 %" : "Aus"}
          </motion.span>
        </div>
        {/* Dimmer bar */}
        <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
          <motion.div
            animate={{ width: on ? "70%" : "0%" }}
            transition={{ duration: 0.8 }}
            className="h-full rounded-full bg-gradient-to-r from-yellow-400 to-yellow-200"
          />
        </div>
      </div>
    </div>
  );
}

/* ─── Jalousie Widget ──────────────────────────── */
function JalousieWidget() {
  // position: 0=fully closed, 1=fully open
  const [pos, setPos] = useState(0.2);
  const [dir, setDir] = useState<"up" | "down">("up");

  useEffect(() => {
    const t = setInterval(() => {
      setDir((d) => {
        const next = d === "up" ? "down" : "up";
        setPos(next === "up" ? 0.1 : 0.85);
        return next;
      });
    }, 3500);
    return () => clearInterval(t);
  }, []);

  const slats = 7;
  // coverageHeight: how much of the window is covered (0=open, 1=closed)
  const coverage = 1 - pos;

  return (
    <div className="bg-slate-900/80 backdrop-blur-sm border border-white/10 rounded-2xl p-5 flex flex-col gap-4 select-none">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Wind className="w-4 h-4 text-primary" />
          <span className="text-xs font-heading font-semibold text-white/80">Jalousiensteuerung</span>
        </div>
        <motion.span
          animate={{ color: dir === "up" ? "#009CDF" : "#a78bfa" }}
          className="text-xs font-medium"
        >
          {dir === "up" ? "↑ öffnet" : "↓ schließt"}
        </motion.span>
      </div>

      {/* Window frame with animated slats */}
      <div className="relative mx-auto w-28 h-20 rounded-lg border-2 border-white/20 overflow-hidden bg-gradient-to-b from-sky-300/20 to-sky-500/10">
        {/* Sky behind */}
        <div className="absolute inset-0 bg-gradient-to-b from-sky-400/20 to-blue-600/10" />

        {/* Slats panel — slides down from top */}
        <motion.div
          animate={{ height: `${coverage * 100}%` }}
          transition={{ duration: 3, ease: "easeInOut" }}
          className="absolute top-0 left-0 right-0 overflow-hidden"
        >
          {Array.from({ length: slats }).map((_, i) => (
            <div
              key={i}
              className="border-b border-slate-600/50"
              style={{
                height: `${100 / slats}%`,
                background: "linear-gradient(180deg, rgba(148,163,184,0.6) 0%, rgba(100,116,139,0.4) 100%)",
              }}
            />
          ))}
        </motion.div>
      </div>

      <div className="flex justify-between items-center text-xs text-white/60">
        <span>Schlafzimmer</span>
        <span>
          {Math.round((1 - coverage) * 100)}% offen
        </span>
      </div>
    </div>
  );
}

/* ─── Rauchmelder Widget ───────────────────────── */
function SmokeWidget() {
  return (
    <div className="bg-slate-900/80 backdrop-blur-sm border border-white/10 rounded-2xl p-5 flex flex-col gap-4 select-none">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-primary" />
          <span className="text-xs font-heading font-semibold text-white/80">Rauchmelder</span>
        </div>
        <span className="text-xs text-green-400 font-medium">Aktiv</span>
      </div>

      {/* Detector circle */}
      <div className="flex items-center justify-center py-2 relative">
        <div className="relative">
          {/* Outer ping rings */}
          <motion.div
            animate={{ scale: [1, 1.8], opacity: [0.4, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
            className="absolute inset-0 rounded-full border-2 border-green-400"
          />
          <motion.div
            animate={{ scale: [1, 1.5], opacity: [0.3, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeOut", delay: 0.5 }}
            className="absolute inset-0 rounded-full border border-green-400"
          />
          {/* Main disk */}
          <div className="w-14 h-14 rounded-full bg-slate-700 border-2 border-slate-500 flex flex-col items-center justify-center shadow-inner">
            <div className="w-3 h-3 rounded-full bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.8)]" />
            <div className="w-6 h-0.5 rounded bg-slate-500 mt-1.5" />
          </div>
        </div>
      </div>

      <div className="flex justify-between text-xs text-white/60">
        <span>Küche / Flur</span>
        <span className="text-green-400">Alle OK ✓</span>
      </div>
    </div>
  );
}

/* ─── Doorbell / Türkommunikation Widget ──────── */
function DoorWidget() {
  const [ringing, setRinging] = useState(false);
  useEffect(() => {
    const t = setInterval(() => {
      setRinging(true);
      setTimeout(() => setRinging(false), 1800);
    }, 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="bg-slate-900/80 backdrop-blur-sm border border-white/10 rounded-2xl p-5 flex flex-col gap-4 select-none">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BellRing className="w-4 h-4 text-primary" />
          <span className="text-xs font-heading font-semibold text-white/80">Türkommunikation</span>
        </div>
        <AnimatePresence>
          {ringing && (
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="text-xs text-yellow-400 font-medium"
            >
              Klingel!
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Intercom display */}
      <div className="mx-auto w-20 h-20 rounded-xl bg-slate-800 border border-white/10 flex flex-col items-center justify-center gap-1 relative overflow-hidden">
        <motion.div
          animate={{ backgroundColor: ringing ? "rgba(253,224,71,0.15)" : "transparent" }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0"
        />
        {/* Camera lens */}
        <div className="w-8 h-8 rounded-full bg-slate-700 border border-white/20 flex items-center justify-center">
          <div className="w-4 h-4 rounded-full bg-slate-900 border border-slate-500">
            <div className="w-2 h-2 rounded-full bg-slate-700 m-0.5" />
          </div>
        </div>
        {/* Bell button */}
        <motion.div
          animate={{ boxShadow: ringing ? "0 0 12px rgba(253,224,71,0.6)" : "0 0 0px transparent" }}
          className="w-5 h-5 rounded-full bg-primary/80 flex items-center justify-center"
        >
          <BellRing className="w-2.5 h-2.5 text-white" />
        </motion.div>
      </div>

      <div className="flex justify-between text-xs text-white/60">
        <span>Haustür</span>
        <span className={ringing ? "text-yellow-400" : "text-white/40"}>
          {ringing ? "Besucher ..." : "Bereit"}
        </span>
      </div>
    </div>
  );
}

/* ─── Main Section ─────────────────────────────── */
export function BuildingTech() {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-24">
      {/* Subtle grid background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
      {/* Blue glow */}
      <div className="absolute -top-32 right-0 w-[600px] h-[600px] bg-primary/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/40 bg-primary/15 text-primary text-sm font-medium mb-6">
              <Sun className="w-4 h-4" /> Intelligente Gebäudesteuerung (Smart Home)
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6 leading-tight text-white">
              Ihr Zuhause.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-sky-300">
                Vollständig vernetzt.
              </span>
            </h2>
            <p className="text-slate-300 text-lg leading-relaxed mb-10 max-w-xl">
              Von der intelligenten Lichtsteuerung über vernetzte Rauchmelder bis zur ferngesteuerten
              Jalousie — wir installieren Systeme, die Ihr Leben einfacher, sicherer und effizienter machen.
            </p>

            <div className="flex flex-wrap gap-3 mb-10">
              {[
                "Lichtsteuerung",
                "Jalousiensteuerung",
                "Rauchmelder",
                "Türkommunikation",
                "Smart Meter",
              ].map((tag) => (
                <span
                  key={tag}
                  className="bg-white/5 border border-white/10 text-white/70 text-xs font-medium px-3 py-1.5 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>

            <Link
              href="/leistungen/privatkunden/smarthome"
              className="group inline-flex items-center gap-2 bg-primary text-white px-7 py-3.5 rounded-full font-semibold shadow-[0_0_20px_rgba(0,156,223,0.3)] hover:shadow-[0_0_30px_rgba(0,156,223,0.5)] hover:-translate-y-0.5 transition-all"
            >
              Mehr zu Gebäudesteuerung
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Right: Animated product widgets */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-4">
              <LightWidget />
              <SmokeWidget />
            </div>
            <div className="flex flex-col gap-4 mt-8">
              <JalousieWidget />
              <DoorWidget />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
