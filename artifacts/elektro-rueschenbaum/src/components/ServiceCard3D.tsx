import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Link } from "wouter";

interface ServiceCard3DProps {
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  icon: React.ComponentType<any>;
  badge?: string;
  href?: string;
}

export function ServiceCard3D({ title, description, imageSrc, imageAlt, icon: Icon, badge, href }: ServiceCard3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    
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

  const CardContent = (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="relative w-full rounded-2xl bg-card border border-border shadow-xl hover:shadow-[0_0_30px_rgba(245,158,11,0.2)] transition-shadow duration-300 overflow-hidden cursor-pointer group flex flex-col h-full"
    >
      <div className="relative h-48 w-full overflow-hidden" style={{ transform: "translateZ(30px)" }}>
        <img 
          src={imageSrc} 
          alt={imageAlt} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 group-hover:brightness-110" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
        
        {badge && (
          <div className="absolute top-4 left-4 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full shadow-lg">
            {badge}
          </div>
        )}
        
        <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm border border-border flex items-center justify-center text-primary shadow-lg">
          <Icon className="w-5 h-5" />
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-1" style={{ transform: "translateZ(40px)" }}>
        <h3 className="text-2xl font-heading font-bold mb-3 group-hover:text-primary transition-colors">{title}</h3>
        <p className="text-muted-foreground text-sm flex-1 leading-relaxed">{description}</p>
      </div>
      
      <div className="absolute inset-0 rounded-2xl border border-primary/0 group-hover:border-primary/50 transition-colors duration-300 pointer-events-none" />
    </motion.div>
  );

  if (href) {
    return (
      <div className="perspective-1000 h-full w-full">
        <Link href={href} className="block h-full w-full">
          {CardContent}
        </Link>
      </div>
    );
  }

  return <div className="perspective-1000 h-full w-full">{CardContent}</div>;
}
