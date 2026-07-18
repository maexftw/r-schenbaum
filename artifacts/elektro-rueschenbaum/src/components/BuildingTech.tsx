import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Wifi, ShieldCheck, Sun, Phone } from "lucide-react";

/* ── Animated House SVG ─────────────────────────────── */
function HouseIllustration() {
  const [lightOn, setLightOn]         = useState(true);
  const [jalousieOpen, setJalousieOpen] = useState(false);
  const [bellRinging, setBellRinging]  = useState(false);
  const [meterVal, setMeterVal]        = useState(42);
  const [camActive, setCamActive]      = useState(false);

  useEffect(() => {
    const t1 = setInterval(() => setLightOn(p => !p), 3200);
    const t2 = setInterval(() => setJalousieOpen(p => !p), 4500);
    const t3 = setInterval(() => {
      setBellRinging(true);
      setTimeout(() => setBellRinging(false), 1800);
    }, 7000);
    const t4 = setInterval(() => setMeterVal(v => Math.max(30, Math.min(78, v + (Math.random() > 0.5 ? 2 : -2)))), 1200);
    const t5 = setInterval(() => { setCamActive(true); setTimeout(() => setCamActive(false), 2000); }, 5000);
    return () => { [t1,t2,t3,t4,t5].forEach(clearInterval); };
  }, []);

  const slats = 7;

  return (
    <div className="w-full max-w-[500px] mx-auto">
      <svg viewBox="0 0 500 430" className="w-full drop-shadow-xl">
        <defs>
          <clipPath id="upperLeft"><rect x="62" y="198" width="116" height="88" rx="3" /></clipPath>
          <clipPath id="upperRight"><rect x="322" y="198" width="116" height="88" rx="3" /></clipPath>
        </defs>

        {/* Sky */}
        <defs><linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1E293B"/><stop offset="100%" stopColor="#0F172A"/></linearGradient></defs>
        <rect x="0" y="0" width="500" height="430" fill="url(#skyG)" rx="16"/>

        {/* Stars */}
        {[[40,30],[90,60],[160,20],[320,40],[410,25],[460,55],[480,15]].map(([sx,sy],i) => (
          <motion.circle key={i} cx={sx} cy={sy} r="1.5" fill="white"
            animate={{opacity:[0.3,1,0.3]}} transition={{duration:2+i*0.3,repeat:Infinity}}/>
        ))}

        {/* Lawn */}
        <rect x="0" y="382" width="500" height="48" fill="#14532D"/>
        <rect x="0" y="395" width="500" height="35" fill="#166534"/>

        {/* House body */}
        <rect x="38" y="182" width="424" height="210" fill="#1E293B" rx="3"/>
        {/* Wall accent */}
        <rect x="38" y="358" width="424" height="34" fill="#0F172A"/>

        {/* Roof */}
        <polygon points="250,28 476,184 24,184" fill="#0F172A"/>
        <rect x="22" y="178" width="456" height="12" fill="#020617" rx="2"/>

        {/* Chimney */}
        <rect x="368" y="58" width="36" height="82" fill="#1E293B"/>
        <rect x="364" y="54" width="44" height="10" fill="#0F172A" rx="2"/>

        {/* Solar panels — glowing blue */}
        {[0,1,2].map(i => {
          const cx = 160-i*46, cy = 110+i*38;
          return (
            <g key={i} transform={`rotate(-38 ${cx} ${cy})`}>
              <rect x={cx-24} y={cy-16} width="48" height="32" fill="#0F2952" rx="3"/>
              <line x1={cx-24} y1={cy} x2={cx+24} y2={cy} stroke="#3B82F6" strokeWidth="0.8"/>
              <line x1={cx} y1={cy-16} x2={cx} y2={cy+16} stroke="#3B82F6" strokeWidth="0.8"/>
              <motion.rect x={cx-22} y={cy-14} width="44" height="28" rx="2"
                fill="#3B82F6" fillOpacity="0.1"
                animate={{fillOpacity:[0.05,0.2,0.05]}} transition={{duration:2.5+i*0.3,repeat:Infinity}}/>
            </g>
          );
        })}

        {/* ── UPPER LEFT — JALOUSIE ── */}
        <rect x="62" y="198" width="116" height="88" fill="#0C1220" rx="3"/>
        <rect x="62" y="198" width="116" height="88" fill="none" stroke="#334155" strokeWidth="3" rx="3"/>
        <line x1="120" y1="198" x2="120" y2="286" stroke="#334155" strokeWidth="1.5"/>
        <line x1="62" y1="242" x2="178" y2="242" stroke="#334155" strokeWidth="1.5"/>
        <g clipPath="url(#upperLeft)">
          <motion.g animate={{y: jalousieOpen ? -92 : 0}} transition={{duration:3,ease:"easeInOut"}}>
            {Array.from({length:slats}).map((_,i) => (
              <rect key={i} x="62" y={198+i*14} width="116" height="12"
                fill={i%2===0?"#334155":"#1E293B"} stroke="#475569" strokeWidth="0.4"/>
            ))}
          </motion.g>
        </g>
        <text x="120" y="300" textAnchor="middle" fontSize="8" fill="#64748B" fontFamily="sans-serif">
          Jalousie {jalousieOpen?"↑ öffnet":"↓ schließt"}
        </text>

        {/* ── UPPER RIGHT — LIGHT ── */}
        <motion.rect x="322" y="198" width="116" height="88" rx="3"
          animate={{fill: lightOn?"#FEF9C3":"#0C1220"}} transition={{duration:0.9}}/>
        {lightOn && (
          <motion.ellipse cx="380" cy="242" rx="40" ry="30"
            fill="#FDE68A" animate={{opacity:[0.2,0.5,0.2]}} transition={{duration:2,repeat:Infinity}}/>
        )}
        <rect x="322" y="198" width="116" height="88" fill="none" stroke="#334155" strokeWidth="3" rx="3"/>
        <line x1="380" y1="198" x2="380" y2="286" stroke="#334155" strokeWidth="1.5"/>
        <line x1="322" y1="242" x2="438" y2="242" stroke="#334155" strokeWidth="1.5"/>
        <text x="380" y="300" textAnchor="middle" fontSize="8" fill="#64748B" fontFamily="sans-serif">
          Licht {lightOn?"70% ●":"Aus ○"}
        </text>

        {/* ── DOOR ── */}
        <rect x="204" y="278" width="92" height="114" fill="#0F172A"/>
        <rect x="212" y="288" width="32" height="38" fill="#1E293B" rx="2"/>
        <rect x="256" y="288" width="32" height="38" fill="#1E293B" rx="2"/>
        <rect x="212" y="334" width="76" height="42" fill="#1E293B" rx="2"/>
        <rect x="228" y="292" width="40" height="26" fill="#38BDF8" fillOpacity="0.25" rx="2"/>
        <circle cx="289" cy="342" r="5" fill="#FCD34D"/>

        {/* ── LOWER LEFT — always lit ── */}
        <rect x="62" y="300" width="116" height="72" fill="#FEF9C3" fillOpacity="0.15" rx="3"/>
        <rect x="62" y="300" width="116" height="72" fill="none" stroke="#334155" strokeWidth="3" rx="3"/>
        <line x1="120" y1="300" x2="120" y2="372" stroke="#334155" strokeWidth="1.5"/>

        {/* ── DOORBELL ── */}
        <motion.circle cx="200" cy="320" r="7"
          animate={{fill: bellRinging?"#FCD34D":"#334155", scale: bellRinging?1.4:1}}
          transition={{duration:0.15}}/>
        {bellRinging && (
          <motion.circle cx="200" cy="320" r="12" fill="none" stroke="#FCD34D" strokeWidth="1.5"
            animate={{opacity:[0.8,0],scale:[1,1.8]}} transition={{duration:0.8,repeat:3}}/>
        )}

        {/* ── SMOKE DETECTOR ── */}
        <circle cx="432" cy="208" r="11" fill="#1E293B" stroke="#334155" strokeWidth="2"/>
        <motion.circle cx="432" cy="208" r="4"
          animate={{fill:["#22C55E","#16A34A","#22C55E"]}} transition={{duration:2,repeat:Infinity}}/>
        <motion.circle cx="432" cy="208" r="11" fill="#22C55E" fillOpacity="0"
          animate={{fillOpacity:[0,0.3,0],scale:[1,1.6,1]}} transition={{duration:2,repeat:Infinity}}/>

        {/* ── CAMERA (security) — upper right facade ── */}
        <rect x="430" y="250" width="22" height="12" fill="#1E293B" rx="3"/>
        <rect x="448" y="253" width="8" height="6" fill="#334155" rx="1"/>
        <motion.circle cx="436" cy="256" r="4" fill={camActive?"#EF4444":"#1E3A5F"}
          animate={{fill: camActive?["#EF4444","#DC2626","#EF4444"]:["#1E3A5F","#1E3A5F"]}}
          transition={{duration:0.3,repeat:camActive?4:0}}/>
        {camActive && (
          <motion.text x="424" y="272" fontSize="7" fill="#EF4444" fontFamily="sans-serif"
            animate={{opacity:[1,0,1]}} transition={{duration:0.5,repeat:3}}>
            ● REC
          </motion.text>
        )}

        {/* ── SMART METER ── */}
        <rect x="44" y="292" width="44" height="54" fill="#0F172A" rx="4"/>
        <rect x="48" y="296" width="36" height="24" fill="#020617" rx="2"/>
        <motion.text x="66" y="311" textAnchor="middle" fontSize="7" fill="#34D399"
          animate={{opacity:[1,0.7,1]}} transition={{duration:1.2,repeat:Infinity}}>
          {meterVal} kW
        </motion.text>
        <rect x="50" y="324" width="10" height="4" fill="#F59E0B" rx="1"/>
        <rect x="64" y="324" width="10" height="4" fill="#3B82F6" rx="1"/>
        <rect x="78" y="324" width="8" height="4" fill="#22C55E" rx="1"/>

        {/* Labels */}
        <text x="120" y="193" textAnchor="middle" fontSize="9" fill="#64748B" fontFamily="sans-serif">Jalousie</text>
        <text x="380" y="193" textAnchor="middle" fontSize="9" fill="#64748B" fontFamily="sans-serif">Licht</text>
        <text x="432" y="200" textAnchor="middle" fontSize="8" fill="#64748B" fontFamily="sans-serif">Rauchmelder</text>
        <text x="66" y="286" textAnchor="middle" fontSize="8" fill="#64748B" fontFamily="sans-serif">Smart Meter</text>
        <text x="440" y="245" textAnchor="middle" fontSize="8" fill="#64748B" fontFamily="sans-serif">Kamera</text>
      </svg>
    </div>
  );
}

/* ── Theme Tabs ─────────────────────────────────────── */
const themes = [
  {
    id: "smart",
    icon: Wifi,
    label: "Vernetzt",
    headline: "Ihr Zuhause — vollständig vernetzt.",
    sub: "Licht, Jalousien, Rauchmelder und Türkommunikation reagieren auf Wunsch, Zeitplan oder Bewegung. Alles steuerbar — per App oder Sprachbefehl.",
    features: [
      "Licht- & Jalousiensteuerung",
      "Vernetzte Rauchmelder",
      "Video-Türklingel & Sprechanlage",
      "Smart Meter & Energiemanagement",
    ],
    href: "/leistungen/privatkunden/smarthome",
    cta: "Mehr zu Smart Home",
    accent: "from-primary to-sky-400",
  },
  {
    id: "sicher",
    icon: ShieldCheck,
    label: "Sicher",
    headline: "Sicher. Geschützt. Rund um die Uhr.",
    sub: "VdS-zertifizierte Einbruchmeldeanlagen, HD-Kameras mit Nachtsicht und smarte Zugangskontrolle — für Privathaushalt und Gewerbe.",
    features: [
      "VdS-Einbruchmeldeanlage (EMA)",
      "HD- & 4K-Kameras innen & außen",
      "24/7 Alarmierungszentrale",
      "Code, Transponder oder App",
    ],
    href: "/leistungen/privatkunden/alarmanlagen",
    cta: "Mehr zu Sicherheitstechnik",
    accent: "from-red-500 to-orange-400",
  },
  {
    id: "energie",
    icon: Sun,
    label: "Zukunftssicher",
    headline: "Die Energie von morgen — heute installiert.",
    sub: "PV-Anlage, Speicher und Wallbox als Einheit geplant und netzangemeldet. Wer heute investiert, zahlt morgen keine Stromrechnung mehr.",
    features: [
      "Individuelle PV-Planung & Montage",
      "Batteriespeicher & Eigenverbrauch",
      "Wallbox-Integration & Überschussladen",
      "Netzanmeldung komplett aus einer Hand",
    ],
    href: "/leistungen/privatkunden/pv",
    cta: "Mehr zu PV & Energie",
    accent: "from-amber-400 to-yellow-300",
  },
];

/* ── Main Section ──────────────────────────────────── */
export function BuildingTech() {
  const [active, setActive] = useState(0);
  const theme = themes[active];

  return (
    <section className="relative overflow-hidden bg-slate-950 py-20 md:py-28">
      {/* Ambient glow behind house */}
      <div className="absolute right-0 top-0 w-[600px] h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />
      <div className="absolute left-0 bottom-0 w-[400px] h-[300px] bg-gradient-to-tr from-primary/6 to-transparent blur-[80px] pointer-events-none" />

      <div className="relative z-10 container mx-auto px-4 md:px-6">

        {/* Section badge */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-slate-300 text-sm font-medium mb-4">
            Ihr Zuhause — komplett aus einer Hand
          </div>
          <h2 className="text-4xl md:text-6xl font-heading font-bold text-white leading-tight">
            Vernetzt.{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-300">Sicher.</span>{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-sky-300">Zukunftssicher.</span>
          </h2>
        </div>

        {/* Theme tabs */}
        <div className="flex justify-center gap-2 mb-12">
          {themes.map((t, i) => (
            <button
              key={t.id}
              onClick={() => setActive(i)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                active === i
                  ? "bg-primary text-white shadow-[0_0_20px_rgba(0,156,223,0.4)]"
                  : "bg-white/8 text-slate-400 hover:bg-white/15 hover:text-white border border-white/10"
              }`}
            >
              <t.icon className="w-4 h-4" />
              {t.label}
            </button>
          ))}
        </div>

        {/* Content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

          {/* Left: text */}
          <motion.div
            key={theme.id}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35 }}
          >
            <h3 className={`text-3xl md:text-4xl font-heading font-bold mb-5 text-transparent bg-clip-text bg-gradient-to-r ${theme.accent}`}>
              {theme.headline}
            </h3>
            <p className="text-slate-300 text-lg leading-relaxed mb-8">
              {theme.sub}
            </p>

            <ul className="space-y-3 mb-10">
              {theme.features.map(f => (
                <li key={f} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary/25 border border-primary/40 flex items-center justify-center shrink-0 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>
                  <span className="text-slate-200 text-sm leading-relaxed">{f}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-4">
              <Link
                href={theme.href}
                className="group inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-full font-semibold text-sm shadow-[0_0_20px_rgba(0,156,223,0.3)] hover:shadow-[0_0_30px_rgba(0,156,223,0.5)] hover:-translate-y-0.5 transition-all"
              >
                {theme.cta}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/kontakt"
                className="inline-flex items-center gap-2 border border-white/20 text-slate-300 hover:text-white hover:border-white/40 px-6 py-3 rounded-full text-sm font-semibold transition-all"
              >
                <ArrowRight className="w-4 h-4" /> Jetzt anfragen
              </Link>
            </div>
          </motion.div>

          {/* Right: house */}
          <div className="flex items-center justify-center">
            <HouseIllustration />
          </div>
        </div>

        {/* Bottom: all three theme cards — always visible as overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-16 pt-12 border-t border-white/10">
          {themes.map((t, i) => (
            <button
              key={t.id}
              onClick={() => setActive(i)}
              className={`group text-left p-5 rounded-2xl border transition-all duration-300 ${
                active === i
                  ? "border-primary/40 bg-primary/10"
                  : "border-white/8 bg-white/4 hover:border-white/20 hover:bg-white/8"
              }`}
            >
              <div className={`inline-flex w-9 h-9 rounded-xl items-center justify-center mb-3 bg-gradient-to-br ${t.accent} bg-opacity-20`}>
                <t.icon className="w-4 h-4 text-white" />
              </div>
              <div className="font-heading font-bold text-white text-sm mb-1">{t.label}</div>
              <div className="text-slate-400 text-xs leading-snug">{t.features[0]} und mehr</div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
