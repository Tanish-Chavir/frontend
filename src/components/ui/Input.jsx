import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const Input = React.forwardRef(({ label, error, className = '', ...props }, ref) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label className="block text-sm font-medium text-slate-300 mb-1.5">
          {label}
        </label>
      )}
      <div className="relative">
        <input
          ref={ref}
          onFocus={(e) => {
            setIsFocused(true);
            if (props.onFocus) props.onFocus(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            if (props.onBlur) props.onBlur(e);
          }}
          className={`w-full bg-surface/50 border ${
            error ? 'border-red-500/50 focus:border-red-500' : 'border-border focus:border-primary-500/50'
          } rounded-lg px-4 py-2.5 text-slate-100 placeholder:text-slate-500 outline-none transition-colors backdrop-blur-sm`}
          {...props}
        />
        
        {/* Animated focus ring */}
        <AnimatePresence>
          {isFocused && !error && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute -inset-[2px] rounded-lg border border-primary-500/30 pointer-events-none -z-10 shadow-[0_0_10px_rgba(139,92,246,0.2)]"
            />
          )}
        </AnimatePresence>
      </div>
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-1.5 text-sm text-red-400"
        >
          {error}
        </motion.p>
      )}
    </div>
  );
});

Input.displayName = 'Input';
