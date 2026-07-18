import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import React, { useRef } from "react";

export function Hero3DCard() {
  const ref = useRef<HTMLDivElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    
    const rect = ref.current.getBoundingClientRect();
    
    const width = rect.width;
    const height = rect.height;
    
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div 
      className="perspective-1000 w-full max-w-lg mx-auto relative z-10"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      ref={ref}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
        }}
        className="transform-style-3d w-full aspect-square md:aspect-[4/3] rounded-3xl relative flex items-center justify-center border border-primary/20 bg-card/40 backdrop-blur-sm shadow-[0_0_50px_rgba(245,158,11,0.1)] group"
      >
        {/* Glowing layers behind */}
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-primary/10 to-transparent -z-10 opacity-50" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-primary/20 blur-[80px] -z-10 rounded-full" />
        
        {/* Core elements */}
        <div className="relative transform-style-3d w-full h-full flex items-center justify-center">
          {/* Back element */}
          <motion.div 
            className="absolute inset-10 border border-primary/30 rounded-full border-dashed animate-spin-slow opacity-50"
            style={{ transform: "translateZ(-50px)" }}
          />
          
          {/* Middle element */}
          <motion.div 
            className="absolute inset-20 border border-primary/40 rounded-full border-dotted animate-spin-slow-reverse"
            style={{ transform: "translateZ(0px)" }}
          />
          
          {/* Front element: Floating Voltage Symbol */}
          <motion.div 
            className="relative flex items-center justify-center w-32 h-32 bg-background rounded-full border-2 border-primary shadow-[0_0_30px_rgba(245,158,11,0.3)] z-20"
            style={{ transform: "translateZ(80px)" }}
            animate={{ 
              y: [0, -10, 0], 
              boxShadow: [
                "0 0 30px rgba(245,158,11,0.3)",
                "0 0 50px rgba(245,158,11,0.6)",
                "0 0 30px rgba(245,158,11,0.3)"
              ]
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <svg 
              viewBox="0 0 24 24" 
              fill="none" 
              className="w-16 h-16 text-primary drop-shadow-[0_0_8px_rgba(245,158,11,0.8)]"
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" className="fill-primary/20" />
            </svg>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
