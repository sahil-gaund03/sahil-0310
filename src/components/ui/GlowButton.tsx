import React from 'react';
import { motion } from 'framer-motion';

interface GlowButtonProps {
  children: React.ReactNode;
  variant?: 'hud' | 'accent' | 'simple';
  className?: string;
  onClick?: () => void;
  icon?: React.ReactNode;
  type?: 'button' | 'submit';
}

export const GlowButton: React.FC<GlowButtonProps> = ({
  children,
  variant = 'hud',
  className = '',
  onClick,
  icon,
  type = 'button'
}) => {
  const baseClasses = "relative px-6 py-3 rounded-full text-[14px] font-display font-medium tracking-[-0.005em] leading-none transition-all duration-300 flex items-center justify-center gap-2 overflow-hidden shadow-lg select-none";
  
  if (variant === 'accent') {
    return (
      <motion.button
        type={type}
        onClick={onClick}
        whileTap={{ scale: 0.98 }}
        className={`${baseClasses} border border-orange-500/40 text-white hover:text-white bg-orange-500/5 hover:bg-orange-600/10 hover:border-orange-500/70 shadow-[0_0_15px_-5px_rgba(249,115,22,0.15)] hover:shadow-[0_0_20px_-5px_rgba(249,115,22,0.3)] ${className}`}
      >
        {children}
        {icon}
        {/* Shimmer Effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full hover:animate-[shimmer_1.5s_infinite]"></div>
      </motion.button>
    );
  }

  if (variant === 'simple') {
    return (
      <motion.button
        type={type}
        onClick={onClick}
        whileTap={{ scale: 0.98 }}
        className={`px-4 py-2 rounded-md border border-white/10 hover:border-white/20 text-[14px] font-display font-medium tracking-[-0.005em] leading-none text-white/60 hover:text-white hover:bg-white/5 transition-all ${className}`}
      >
        {children}
      </motion.button>
    );
  }

  // Default 'hud' button
  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileTap={{ scale: 0.98 }}
      className={`${baseClasses} bg-black/40 backdrop-blur-sm border border-white/10 hover:border-indigo-500/50 hover:shadow-[0_0_15px_rgba(129,140,248,0.2)] text-white/90 hover:text-white ${className}`}
    >
      <span className="relative z-10 flex items-center gap-2">
        {children}
        {icon}
      </span>
      {/* Glint Shimmer */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full hover:animate-[shimmer_1.5s_infinite]"></div>
    </motion.button>
  );
};
