import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Wifi } from "lucide-react";

/* ── Animated House SVG ─────────────────────────────── */
function HouseIllustration() {
  const [lightOn, setLightOn] = useState(true);
  const [jalousieOpen, setJalousieOpen] = useState(false);
  const [bellRinging, setBellRinging] = useState(false);
  const [meterVal, setMeterVal] = useState(42);

  useEffect(() => {
    const t1 = setInterval(() => setLightOn(p => !p), 3200);
    const t2 = setInterval(() => setJalousieOpen(p => !p), 4500);
    const t3 = setInterval(() => {
      setBellRinging(true);
      setTimeout(() => setBellRinging(false), 1800);
    }, 7000);
    const t4 = setInterval(() => {
      setMeterVal(v => Math.max(30, Math.min(78, v + (Math.random() > 0.5 ? 2 : -2))));
    }, 1200);
    return () => { clearInterval(t1); clearInterval(t2); clearInterval(t3); clearInterval(t4); };
  }, []);

  const slats = 7;

  return (
    <div className="w-full max-w-[520px] mx-auto">
      <svg viewBox="0 0 500 430" className="w-full drop-shadow-2xl">
        <defs>
          <radialGradient id="skyGrad" cx="50%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#DBEAFE" />
            <stop offset="100%" stopColor="#BFDBFE" />
          </radialGradient>
          <radialGradient id="lightGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FEFCE8" stopOpacity="1" />
            <stop offset="100%" stopColor="#FDE68A" stopOpacity="0.4" />
          </radialGradient>
          <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="4" stdDeviation="8" floodOpacity="0.12" />
          </filter>
          <clipPath id="upperLeft"><rect x="62" y="198" width="116" height="88" rx="3" /></clipPath>
          <clipPath id="upperRight"><rect x="322" y="198" width="116" height="88" rx="3" /></clipPath>
        </defs>

        {/* Sky */}
        <rect x="0" y="0" width="500" height="430" fill="url(#skyGrad)" rx="16" />

        {/* Clouds */}
        <ellipse cx="80" cy="55" rx="38" ry="18" fill="white" opacity="0.8" />
        <ellipse cx="108" cy="48" rx="30" ry="22" fill="white" opacity="0.8" />
        <ellipse cx="420" cy="70" rx="32" ry="15" fill="white" opacity="0.7" />
        <ellipse cx="446" cy="64" rx="24" ry="18" fill="white" opacity="0.7" />

        {/* Lawn / ground */}
        <rect x="0" y="382" width="500" height="48" fill="#BBF7D0" />
        <rect x="0" y="390" width="500" height="40" fill="#86EFAC" />

        {/* Driveway */}
        <polygon points="200,430 300,430 270,384 230,384" fill="#CBD5E1" />

        {/* House body — with shadow */}
        <rect x="38" y="182" width="424" height="210" fill="#F5F0E8" rx="4" filter="url(#shadow)" />

        {/* House base strip */}
        <rect x="38" y="368" width="424" height="24" fill="#E2D9C8" />

        {/* Roof */}
        <polygon points="250,28 474,184 26,184" fill="#374151" />
        {/* Roof trim */}
        <rect x="24" y="178" width="452" height="14" fill="#1F2937" rx="2" />

        {/* Chimney */}
        <rect x="370" y="60" width="36" height="80" fill="#4B5563" />
        <rect x="366" y="56" width="44" height="10" fill="#374151" rx="2" />

        {/* Solar panels (3, on left roof slope) */}
        {[0, 1, 2].map(i => {
          const cx = 158 - i * 46, cy = 108 + i * 38;
          return (
            <g key={i} transform={`rotate(-38 ${cx} ${cy})`}>
              <rect x={cx - 24} y={cy - 16} width="48" height="32" fill="#1E3A5F" rx="3" />
              <line x1={cx - 24} y1={cy} x2={cx + 24} y2={cy} stroke="#3B82F6" strokeWidth="1" />
              <line x1={cx} y1={cy - 16} x2={cx} y2={cy + 16} stroke="#3B82F6" strokeWidth="1" />
              <motion.rect
                x={cx - 22} y={cy - 14} width="44" height="28" rx="2"
                fill="transparent" stroke="#60A5FA"
                strokeWidth="0.5"
                animate={{ opacity: [0.3, 0.8, 0.3] }}
                transition={{ duration: 2.5 + i * 0.4, repeat: Infinity }}
              />
            </g>
          );
        })}

        {/* ── UPPER LEFT WINDOW — JALOUSIE ── */}
        <rect x="62" y="198" width="116" height="88" fill="#BFDBFE" rx="3" />
        {/* Window frame */}
        <rect x="62" y="198" width="116" height="88" fill="none" stroke="#9CA3AF" strokeWidth="4" rx="3" />
        <line x1="120" y1="198" x2="120" y2="286" stroke="#9CA3AF" strokeWidth="2" />
        <line x1="62" y1="242" x2="178" y2="242" stroke="#9CA3AF" strokeWidth="2" />
        {/* Animated jalousie blinds */}
        <g clipPath="url(#upperLeft)">
          <motion.g
            animate={{ y: jalousieOpen ? -92 : 0 }}
            transition={{ duration: 3.2, ease: "easeInOut" }}
          >
            {Array.from({ length: slats }).map((_, i) => (
              <rect
                key={i}
                x="62" y={198 + i * 14}
                width="116" height="12"
                fill={i % 2 === 0 ? "#94A3B8" : "#CBD5E1"}
                stroke="#9CA3AF" strokeWidth="0.5"
              />
            ))}
          </motion.g>
        </g>
        {/* Jalousie label */}
        <motion.text
          x="120" y="300" textAnchor="middle" fontSize="9" fill="#6B7280"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {jalousieOpen ? "↑ öffnet" : "↓ schließt"}
        </motion.text>

        {/* ── UPPER RIGHT WINDOW — LIGHT ── */}
        <motion.rect
          x="322" y="198" width="116" height="88" rx="3"
          animate={{ fill: lightOn ? "#FEF9C3" : "#374151" }}
          transition={{ duration: 0.9 }}
        />
        {/* Inner glow when on */}
        {lightOn && (
          <motion.ellipse
            cx="380" cy="242" rx="36" ry="28"
            animate={{ opacity: [0.4, 0.7, 0.4] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            fill="#FDE68A" opacity="0.5"
          />
        )}
        {/* Window frame */}
        <rect x="322" y="198" width="116" height="88" fill="none" stroke="#9CA3AF" strokeWidth="4" rx="3" />
        <line x1="380" y1="198" x2="380" y2="286" stroke="#9CA3AF" strokeWidth="2" />
        <line x1="322" y1="242" x2="438" y2="242" stroke="#9CA3AF" strokeWidth="2" />
        {/* Light bulb icon */}
        <motion.circle
          cx="380" cy="232" r="10"
          animate={{ fill: lightOn ? "#FCD34D" : "#6B7280", opacity: lightOn ? 1 : 0.5 }}
          transition={{ duration: 0.9 }}
        />
        <motion.text
          x="380" y="300" textAnchor="middle" fontSize="9" fill="#6B7280"
          animate={{ opacity: lightOn ? 1 : 0.4 }}
        >
          {lightOn ? "70% ●" : "Aus ○"}
        </motion.text>

        {/* ── DOOR ── */}
        <path d="M208,278 L288,278 Q296,278 296,286 L296,392 L204,392 L204,286 Q204,278 208,278 Z" fill="#78350F" />
        {/* Door panels */}
        <rect x="212" y="288" width="32" height="40" fill="#92400E" rx="2" />
        <rect x="256" y="288" width="32" height="40" fill="#92400E" rx="2" />
        <rect x="212" y="336" width="76" height="40" fill="#92400E" rx="2" />
        {/* Door handle */}
        <circle cx="289" cy="340" r="5" fill="#F59E0B" />
        {/* Door window */}
        <rect x="230" y="292" width="40" height="28" fill="#BFDBFE" rx="2" />

        {/* ── LOWER LEFT WINDOW — ALWAYS LIT ── */}
        <rect x="62" y="300" width="116" height="72" fill="#FEF9C3" rx="3" />
        <rect x="62" y="300" width="116" height="72" fill="none" stroke="#9CA3AF" strokeWidth="3" rx="3" />
        <line x1="120" y1="300" x2="120" y2="372" stroke="#9CA3AF" strokeWidth="2" />

        {/* ── DOORBELL ── */}
        <motion.circle
          cx="202" cy="318" r="8"
          animate={{ fill: bellRinging ? "#FCD34D" : "#E5E7EB", scale: bellRinging ? 1.3 : 1 }}
          transition={{ duration: 0.2 }}
        />
        <motion.text
          x="202" y="340" textAnchor="middle" fontSize="8" fill="#6B7280"
          animate={{ opacity: bellRinging ? 1 : 0 }}
        >
          Klingel!
        </motion.text>

        {/* ── SMOKE DETECTOR (right wall) ── */}
        <circle cx="432" cy="210" r="10" fill="#E5E7EB" stroke="#D1D5DB" strokeWidth="2" />
        <motion.circle
          cx="432" cy="210" r="4"
          animate={{ fill: ["#22C55E", "#16A34A", "#22C55E"] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <motion.circle
          cx="432" cy="210" r="10"
          animate={{ opacity: [0, 0.4, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          fill="#22C55E" stroke="none"
        />

        {/* ── SMART METER PANEL ── */}
        <rect x="44" y="290" width="44" height="54" fill="#1E3A5F" rx="4" />
        <rect x="48" y="294" width="36" height="24" fill="#0F172A" rx="2" />
        {/* Animated display */}
        <motion.text
          x="66" y="309" textAnchor="middle" fontSize="7" fill="#34D399"
          animate={{ opacity: [1, 0.7, 1] }}
          transition={{ duration: 1.2, repeat: Infinity }}
        >
          {meterVal} kW
        </motion.text>
        <rect x="50" y="322" width="10" height="4" fill="#F59E0B" rx="1" />
        <rect x="64" y="322" width="10" height="4" fill="#3B82F6" rx="1" />
        <rect x="78" y="322" width="8" height="4" fill="#22C55E" rx="1" />

        {/* ── WIFI / SMART HOME signal icon ── */}
        <motion.g
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2.2, repeat: Infinity }}
        >
          <text x="436" y="244" textAnchor="middle" fontSize="11" fill="#009CDF">📶</text>
        </motion.g>

        {/* Labels */}
        <text x="120" y="192" textAnchor="middle" fontSize="10" fill="#6B7280" fontFamily="sans-serif">Jalousie</text>
        <text x="380" y="192" textAnchor="middle" fontSize="10" fill="#6B7280" fontFamily="sans-serif">Licht</text>
        <text x="432" y="200" textAnchor="middle" fontSize="9" fill="#6B7280" fontFamily="sans-serif">Rauchmelder</text>
        <text x="66" y="284" textAnchor="middle" fontSize="9" fill="#9CA3AF" fontFamily="sans-serif">Smart Meter</text>
      </svg>

      {/* Feature pills below house */}
      <div className="flex flex-wrap justify-center gap-2 mt-4">
        {["Lichtsteuerung", "Jalousien", "Rauchmelder", "Smart Meter", "Türklingel"].map(f => (
          <span key={f} className="text-xs bg-primary/10 text-primary border border-primary/20 px-3 py-1 rounded-full font-medium">
            {f}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ── Main Section ──────────────────────────────────── */
export function BuildingTech() {
  return (
    <section className="relative overflow-hidden bg-slate-900 py-24">
      {/* Subtle grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />
      <div className="absolute -top-40 right-0 w-[500px] h-[500px] bg-primary/8 blur-[100px] rounded-full pointer-events-none" />

      <div className="relative z-10 container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left text */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/40 bg-primary/15 text-primary text-sm font-medium mb-6">
              <Wifi className="w-4 h-4" /> Intelligente Gebäudesteuerung (Smart Home)
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6 leading-tight text-white">
              Ihr Zuhause.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-sky-300">
                Vollständig vernetzt.
              </span>
            </h2>
            <p className="text-slate-300 text-lg leading-relaxed mb-10 max-w-xl">
              Von der intelligenten Lichtsteuerung über automatische Jalousien bis zum vernetzten Rauchmelder — wir installieren Systeme, die Ihr Zuhause einfacher, sicherer und energieeffizienter machen. Das animierte Haus zeigt, was alles möglich ist.
            </p>

            <div className="space-y-3 mb-10">
              {[
                { label: "Licht- & Jalousiensteuerung", desc: "Per App, Zeitplan oder Bewegungsmelder" },
                { label: "Vernetzte Rauchmelder", desc: "Alarmiert alle Melder gleichzeitig" },
                { label: "Smart Meter & Energiemanagement", desc: "Verbrauch immer im Blick" },
                { label: "Video-Türklingel & Zugangskontrolle", desc: "Besucher aus dem Büro öffnen" },
              ].map(({ label, desc }) => (
                <div key={label} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center shrink-0 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>
                  <div>
                    <span className="text-white font-medium text-sm">{label}</span>
                    <span className="text-slate-400 text-sm ml-2">— {desc}</span>
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="/leistungen/privatkunden/smarthome"
              className="group inline-flex items-center gap-2 bg-primary text-white px-7 py-3.5 rounded-full font-semibold shadow-[0_0_20px_rgba(0,156,223,0.3)] hover:shadow-[0_0_30px_rgba(0,156,223,0.5)] hover:-translate-y-0.5 transition-all"
            >
              Mehr zur Gebäudesteuerung
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Right: Animated house */}
          <div className="flex items-center justify-center">
            <HouseIllustration />
          </div>
        </div>
      </div>
    </section>
  );
}
