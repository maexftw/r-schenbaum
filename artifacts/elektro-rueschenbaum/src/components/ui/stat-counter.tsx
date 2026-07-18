import { useEffect, useRef } from "react";
import { motion, useInView, useSpring, useTransform } from "framer-motion";

export function StatCounter({ 
  value, 
  label, 
  suffix = "", 
  delay = 0 
}: { 
  value: number; 
  label: string;
  suffix?: string;
  delay?: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  
  const springValue = useSpring(0, {
    stiffness: 50,
    damping: 20,
    duration: 2000,
  });

  useEffect(() => {
    if (isInView) {
      setTimeout(() => {
        springValue.set(value);
      }, delay * 1000);
    }
  }, [isInView, value, springValue, delay]);

  const displayValue = useTransform(springValue, (current) => 
    Math.round(current)
  );

  return (
    <div ref={ref} className="flex flex-col items-center justify-center p-6 border border-border bg-card rounded-xl shadow-lg relative overflow-hidden group">
      <div className="absolute inset-0 bg-primary/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-2 flex items-center gap-1 relative z-10">
        <motion.span>{displayValue}</motion.span>
        {suffix && <span className="text-primary">{suffix}</span>}
      </div>
      <p className="text-sm md:text-base text-muted-foreground font-medium text-center relative z-10">
        {label}
      </p>
    </div>
  );
}
