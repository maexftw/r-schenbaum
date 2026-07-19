/**
 * HeroSection — "Electric Pulse" concept
 * Dark navy gradient + animated SVG circuit board traces + three service pillars
 * No video dependency. Pure code, maximum impact.
 */
import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ArrowRight, Phone, Award, ChevronDown } from "lucide-react";

/* ── Circuit animation canvas ───────────────────────────────────────────── */
function CircuitCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    let animId: number;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Circuit node grid
    const cols = 14;
    const rows = 9;
    type Node = { x: number; y: number; active: boolean; pulse: number };
    let nodes: Node[] = [];

    const buildNodes = () => {
      nodes = [];
      const W = canvas.width;
      const H = canvas.height;
      for (let r = 0; r <= rows; r++) {
        for (let c = 0; c <= cols; c++) {
          nodes.push({
            x: (c / cols) * W,
            y: (r / rows) * H,
            active: Math.random() > 0.45,
            pulse: Math.random() * Math.PI * 2,
          });
        }
      }
    };
    buildNodes();
    window.addEventListener("resize", buildNodes);

    // Traveling sparks
    type Spark = { fromIdx: number; toIdx: number; progress: number; speed: number; alpha: number };
    const sparks: Spark[] = [];

    const addSpark = () => {
      const fromIdx = Math.floor(Math.random() * nodes.length);
      const n = nodes[fromIdx];
      // pick a neighbor
      const col = fromIdx % (cols + 1);
      const row = Math.floor(fromIdx / (cols + 1));
      const neighbors: number[] = [];
      if (col > 0) neighbors.push(fromIdx - 1);
      if (col < cols) neighbors.push(fromIdx + 1);
      if (row > 0) neighbors.push(fromIdx - (cols + 1));
      if (row < rows) neighbors.push(fromIdx + (cols + 1));
      if (neighbors.length === 0) return;
      const toIdx = neighbors[Math.floor(Math.random() * neighbors.length)];
      if (nodes[fromIdx].active && nodes[toIdx].active) {
        sparks.push({ fromIdx, toIdx, progress: 0, speed: 0.012 + Math.random() * 0.018, alpha: 1 });
      }
    };

    let frame = 0;
    const draw = () => {
      animId = requestAnimationFrame(draw);
      frame++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const W = canvas.width;
      const H = canvas.height;

      // Edges between active neighboring nodes
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!n.active) continue;
        const col = i % (cols + 1);
        const row = Math.floor(i / (cols + 1));

        // right neighbor
        if (col < cols) {
          const j = i + 1;
          if (nodes[j].active) {
            const alpha = 0.09 + 0.06 * Math.sin(frame * 0.02 + n.pulse);
            ctx.strokeStyle = `rgba(0,156,223,${alpha})`;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
        // bottom neighbor
        if (row < rows) {
          const j = i + (cols + 1);
          if (nodes[j].active) {
            const alpha = 0.09 + 0.06 * Math.sin(frame * 0.018 + n.pulse + 1);
            ctx.strokeStyle = `rgba(0,156,223,${alpha})`;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      // Node dots
      for (const n of nodes) {
        if (!n.active) continue;
        const glow = 0.18 + 0.14 * Math.sin(frame * 0.025 + n.pulse);
        ctx.beginPath();
        ctx.arc(n.x, n.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,180,255,${glow})`;
        ctx.fill();
      }

      // Sparks
      if (frame % 8 === 0 && sparks.length < 18) addSpark();
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.progress += s.speed;
        if (s.progress >= 1) { sparks.splice(i, 1); continue; }
        const from = nodes[s.fromIdx];
        const to = nodes[s.toIdx];
        const sx = from.x + (to.x - from.x) * s.progress;
        const sy = from.y + (to.y - from.y) * s.progress;
        const fade = s.progress < 0.5 ? s.progress * 2 : 2 - s.progress * 2;
        // glow
        const grd = ctx.createRadialGradient(sx, sy, 0, sx, sy, 8);
        grd.addColorStop(0, `rgba(0,220,255,${0.9 * fade})`);
        grd.addColorStop(1, "rgba(0,156,223,0)");
        ctx.beginPath();
        ctx.arc(sx, sy, 8, 0, Math.PI * 2);
        ctx.fillStyle = grd;
        ctx.fill();
        // core
        ctx.beginPath();
        ctx.arc(sx, sy, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${0.95 * fade})`;
        ctx.fill();
      }
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("resize", buildNodes);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full opacity-100"
      style={{ mixBlendMode: "screen" }}
    />
  );
}

/* ── Background slideshow ───────────────────────────────────────────────── */
const SLIDES = [
  { src: "/img-haus.jpg",       label: "Einfamilienhaus" },
  { src: "/img-wallbox.jpg",    label: "Wallbox" },
  { src: "/img-pv.jpg",         label: "Photovoltaik" },
  { src: "/img-smarthome.jpg",  label: "Smart Home" },
  { src: "/img-zaehler.jpg",    label: "Zähleranlage" },
  { src: "/img-hero-home.jpg",  label: "Gebäudetechnik" },
];

// Ken-Burns direction alternates per slide so movement feels varied
const KB_VARIANTS = [
  { initial: { scale: 1.12, x: "2%",  y: "1%" },  animate: { scale: 1,    x: "0%",  y: "0%" } },
  { initial: { scale: 1.1,  x: "-2%", y: "0%" },  animate: { scale: 1.04, x: "0%",  y: "-1%" } },
  { initial: { scale: 1.08, x: "0%",  y: "2%" },  animate: { scale: 1.02, x: "-1%", y: "0%" } },
  { initial: { scale: 1.1,  x: "1%",  y: "-1%" }, animate: { scale: 1,    x: "-1%", y: "1%" } },
  { initial: { scale: 1.12, x: "-1%", y: "1%" },  animate: { scale: 1.03, x: "1%",  y: "0%" } },
  { initial: { scale: 1.08, x: "0%",  y: "-2%" }, animate: { scale: 1,    x: "0%",  y: "0%" } },
];

function HeroSlideshow() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setCurrent((c) => (c + 1) % SLIDES.length), 5500);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      {/* Slides */}
      <AnimatePresence mode="sync">
        {SLIDES.map((slide, i) =>
          i === current ? (
            <motion.div
              key={slide.src}
              className="absolute inset-0 overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.4, ease: "easeInOut" }}
            >
              <motion.div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url('${slide.src}')` }}
                initial={KB_VARIANTS[i % KB_VARIANTS.length].initial}
                animate={KB_VARIANTS[i % KB_VARIANTS.length].animate}
                transition={{ duration: 6.5, ease: "easeOut" }}
              />
            </motion.div>
          ) : null
        )}
      </AnimatePresence>

      {/* Dark overlay */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(160deg, rgba(4,17,31,0.82) 0%, rgba(7,32,56,0.75) 40%, rgba(10,45,74,0.70) 70%, rgba(4,17,31,0.88) 100%)",
        }}
      />

      {/* Slide indicator dots */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`rounded-full transition-all duration-500 ${
              i === current
                ? "w-6 h-1.5 bg-[#009CDF]"
                : "w-1.5 h-1.5 bg-white/30 hover:bg-white/50"
            }`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </>
  );
}

/* ── Typewriter effect ──────────────────────────────────────────────────── */
function Typewriter({ words }: { words: string[] }) {
  const [idx, setIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const target = words[idx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && displayed.length < target.length) {
      timeout = setTimeout(() => setDisplayed(target.slice(0, displayed.length + 1)), 55);
    } else if (!deleting && displayed.length === target.length) {
      timeout = setTimeout(() => setDeleting(true), 2200);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 28);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setIdx((i) => (i + 1) % words.length);
    }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, idx, words]);

  return (
    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00c6ff] to-[#009CDF]">
      {displayed}
      <span className="animate-pulse text-[#00c6ff]">|</span>
    </span>
  );
}

/* ── Main component ─────────────────────────────────────────────────────── */
export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100dvh] flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Crossfade background slideshow + overlay */}
      <HeroSlideshow />

      {/* Circuit board animation on top */}
      <CircuitCanvas />

      {/* Glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#009CDF]/8 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-72 h-72 bg-[#00c6ff]/6 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#009CDF]/4 rounded-full blur-[160px] pointer-events-none" />

      {/* Content */}
      <motion.div
        style={{ y: textY, opacity }}
        className="relative z-10 container mx-auto px-4 md:px-6 pt-28 pb-16 flex flex-col items-center text-center"
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#009CDF]/40 bg-[#009CDF]/10 text-[#00c6ff] text-sm font-semibold mb-8"
        >
          {/* Pulsing dot */}
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00c6ff] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00c6ff]" />
          </span>
          <Award className="w-4 h-4" />
          Meisterbetrieb · Dortmund & Umgebung · seit 1974
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-heading font-bold tracking-tight text-white leading-[1.08] mb-4 max-w-5xl"
        >
          Ihr Elektriker
          <br />
          für&nbsp;
          <Typewriter words={["Wallboxen.", "PV-Anlagen.", "Zähleranlagen.", "Smart Home.", "Dortmund."]} />
        </motion.h1>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="text-white/60 text-xl max-w-2xl mb-10 leading-relaxed"
        >
          Maßgeschneiderte Elektrolösungen für Ihr Zuhause und Ihren Betrieb.
          <br className="hidden sm:block" />
          Sauber. Zuverlässig. Persönlich.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.48 }}
          className="flex flex-col sm:flex-row gap-4 mb-16"
        >
          <Link
            href="/kontakt"
            className="group flex items-center justify-center gap-2 bg-[#009CDF] text-white px-9 py-4 rounded-full font-bold text-lg shadow-[0_0_32px_rgba(0,156,223,0.5)] hover:shadow-[0_0_48px_rgba(0,156,223,0.75)] hover:-translate-y-0.5 transition-all duration-300"
          >
            <ArrowRight className="w-5 h-5" />
            Jetzt anfragen
          </Link>
          <Link
            href="/leistungen"
            className="flex items-center justify-center gap-2 border border-white/20 text-white/80 hover:text-white hover:border-white/40 px-9 py-4 rounded-full font-bold text-lg transition-all duration-300 backdrop-blur-sm"
          >
            Leistungen entdecken
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>

      </motion.div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-white/30 text-xs"
      >
        <span>Scrollen</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
        >
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.div>

      {/* Floating phone button */}
      <a
        href="tel:023048499"
        className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-[#009CDF] text-white shadow-[0_4px_20px_rgba(0,156,223,0.5)] hover:scale-110 transition-transform"
      >
        <div className="absolute inset-0 rounded-full border-2 border-[#009CDF] animate-pulse-ring pointer-events-none" />
        <Phone className="w-5 h-5" />
      </a>
    </section>
  );
}
