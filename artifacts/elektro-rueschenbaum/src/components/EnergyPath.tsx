import React, { useRef, useState, useEffect } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import { Sun, Zap, BatteryCharging, Car } from "lucide-react";

export function EnergyPath() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [pathLength, setPathLength] = useState(0);

  useEffect(() => {
    if (pathRef.current) {
      setPathLength(pathRef.current.getTotalLength());
    }
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const pathProgress = useTransform(scrollYProgress, [0, 1], [1, 0]);
  
  // Opacities for the 4 stations based on scroll segments
  const op1 = useTransform(scrollYProgress, [0, 0.1, 0.2], [0, 1, 1]);
  const op2 = useTransform(scrollYProgress, [0.2, 0.35, 0.45], [0, 1, 1]);
  const op3 = useTransform(scrollYProgress, [0.45, 0.6, 0.7], [0, 1, 1]);
  const op4 = useTransform(scrollYProgress, [0.7, 0.85, 0.95], [0, 1, 1]);

  return (
    <div ref={containerRef} className="relative h-[300vh] w-full bg-card/20">
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden">
        
        <div className="text-center mb-16 px-4">
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">Der Weg des Stroms</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Von der Sonne bis in Ihr E-Auto. Alles perfekt aufeinander abgestimmt.
          </p>
        </div>

        <div className="relative w-full max-w-5xl px-4 h-64 flex items-center">
          {/* Background Path */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none" viewBox="0 0 900 200">
            <path
              d="M 50 100 Q 200 100, 316 100 T 583 100 T 850 100"
              fill="none"
              stroke="rgba(245, 158, 11, 0.1)"
              strokeWidth="4"
            />
            <motion.path
              ref={pathRef}
              d="M 50 100 Q 200 100, 316 100 T 583 100 T 850 100"
              fill="none"
              stroke="rgba(245, 158, 11, 1)"
              strokeWidth="4"
              strokeDasharray={pathLength}
              style={{ strokeDashoffset: useTransform(pathProgress, p => p * pathLength) }}
              className="drop-shadow-[0_0_10px_rgba(245,158,11,0.8)]"
            />
          </svg>

          {/* Stations */}
          <div className="absolute inset-0 flex justify-between items-center px-[5%] w-full h-full">
            <motion.div style={{ opacity: op1 }} className="flex flex-col items-center relative z-10 w-32 -mt-8">
              <div className="w-16 h-16 rounded-full bg-background border-2 border-primary flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(245,158,11,0.3)] text-primary">
                <Sun className="w-8 h-8" />
              </div>
              <h3 className="font-heading font-bold text-center">PV-Module</h3>
              <p className="text-xs text-muted-foreground text-center mt-1">Sonnenenergie einfangen</p>
            </motion.div>

            <motion.div style={{ opacity: op2 }} className="flex flex-col items-center relative z-10 w-32 -mt-8">
              <div className="w-16 h-16 rounded-full bg-background border-2 border-primary flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(245,158,11,0.3)] text-primary">
                <Zap className="w-8 h-8" />
              </div>
              <h3 className="font-heading font-bold text-center">Wechselrichter</h3>
              <p className="text-xs text-muted-foreground text-center mt-1">Gleichstrom wandeln</p>
            </motion.div>

            <motion.div style={{ opacity: op3 }} className="flex flex-col items-center relative z-10 w-32 -mt-8">
              <div className="w-16 h-16 rounded-full bg-background border-2 border-primary flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(245,158,11,0.3)] text-primary">
                <BatteryCharging className="w-8 h-8" />
              </div>
              <h3 className="font-heading font-bold text-center">Zählerschrank</h3>
              <p className="text-xs text-muted-foreground text-center mt-1">Sicher verteilen</p>
            </motion.div>

            <motion.div style={{ opacity: op4 }} className="flex flex-col items-center relative z-10 w-32 -mt-8">
              <div className="w-16 h-16 rounded-full bg-background border-2 border-primary flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(245,158,11,0.3)] text-primary">
                <Car className="w-8 h-8" />
              </div>
              <h3 className="font-heading font-bold text-center">Wallbox</h3>
              <p className="text-xs text-muted-foreground text-center mt-1">E-Auto laden</p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
