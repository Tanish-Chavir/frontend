import React from 'react';
import { motion } from 'framer-motion';

export const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseStyle = "relative inline-flex items-center justify-center px-6 py-2.5 text-sm font-medium transition-all duration-200 rounded-lg overflow-hidden outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-primary-600 hover:bg-primary-500 text-white shadow-[0_0_15px_rgba(124,58,237,0.5)] hover:shadow-[0_0_25px_rgba(124,58,237,0.7)]",
    secondary: "bg-surface hover:bg-surfaceHover text-slate-200 border border-border",
    gradient: "text-white border-gradient hover:shadow-[0_0_20px_rgba(139,92,246,0.4)]",
    ghost: "bg-transparent hover:bg-white/5 text-slate-300 hover:text-white"
  };

  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      className={`${baseStyle} ${variants[variant]} ${className}`}
      {...props}
    >
      {variant === 'gradient' && (
        <div className="absolute inset-0 bg-gradient-to-r from-primary-600 via-secondary-600 to-accent-600 opacity-80 hover:opacity-100 transition-opacity -z-10" />
      )}
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </motion.button>
  );
};
