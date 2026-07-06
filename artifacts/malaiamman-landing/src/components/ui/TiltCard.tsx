import React, { useRef, useState, useEffect } from "react";
import { cn } from "@/lib/utils";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  imageSrc?: string;
  title: string;
}

export function TiltCard({ children, className, imageSrc, title }: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  // Fallback for touch devices - tilt based on scroll position could be done, 
  // but a simple tap effect is better for mobile
  
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -15; // Max 15deg rotation
    const rotateY = ((x - centerX) / centerX) * 15;
    
    setRotation({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotation({ x: 0, y: 0 });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  return (
    <div 
      className={cn("perspective-1000 w-full h-full", className)}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      data-testid={`card-product-${title.replace(/\s+/g, '-').toLowerCase()}`}
    >
      <div
        ref={cardRef}
        className={cn(
          "w-full h-full relative preserve-3d transition-transform duration-200 ease-out rounded-xl border border-border/50 overflow-hidden bg-card/40 backdrop-blur-sm group",
          !isHovered && "duration-500 ease-in-out"
        )}
        style={{
          transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
        }}
      >
        {/* Glow effect that follows mouse */}
        <div 
          className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{
            background: isHovered ? `radial-gradient(circle at ${rotation.y * 5 + 50}% ${-rotation.x * 5 + 50}%, hsla(43, 100%, 50%, 0.15) 0%, transparent 60%)` : '',
          }}
        />

        {/* Content with 3D translation */}
        <div 
          className="absolute inset-0 z-10 p-6 flex flex-col items-center justify-center transform-gpu transition-transform duration-200"
          style={{
            transform: isHovered ? 'translateZ(30px)' : 'translateZ(0px)',
          }}
        >
          {children}
        </div>
        
        {/* Border highlight */}
        <div className="absolute inset-0 border border-primary/20 rounded-xl pointer-events-none group-hover:border-primary/50 transition-colors duration-300"></div>
      </div>
    </div>
  );
}
