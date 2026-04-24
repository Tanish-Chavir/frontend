import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

export const Card = ({ children, className = '', hover = false, spotlight = true, ...props }) => {
  const cardRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!cardRef.current || !spotlight) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
    cardRef.current.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    cardRef.current.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      whileHover={hover ? { y: -5, scale: 1.01 } : {}}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className={`glass glass-spotlight rounded-2xl p-6 relative overflow-hidden transition-shadow duration-500 hover:shadow-[0_0_50px_-12px_rgba(139,92,246,0.3)] ${className}`}
      {...props}
    >
      {/* Subtle border shine */}
      <div className="absolute inset-0 rounded-2xl border border-white/5 pointer-events-none z-10" />
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent z-10" />
      
      <div className="relative z-20">
        {children}
      </div>
    </motion.div>
  );
};
