import React from 'react';
import { motion } from 'framer-motion';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
  onClick?: () => void;
  glow?: boolean;
  glowColor?: string;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = '',
  hoverEffect = true,
  onClick,
  glow = false,
  glowColor = 'rgba(129, 140, 248, 0.15)'
}) => {
  const cardContent = (
    <div
      onClick={onClick}
      className={`sci-panel p-5 rounded-xl border border-white/5 backdrop-blur-xl relative overflow-hidden ${
        onClick ? 'cursor-pointer' : ''
      } ${className}`}
      style={
        glow
          ? {
              boxShadow: `0 0 20px ${glowColor}, inset 0 0 15px rgba(255, 255, 255, 0.02)`,
              borderColor: 'rgba(255, 255, 255, 0.15)'
            }
          : undefined
      }
    >
      {/* Subtle grid background asset in the glass */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none opacity-40"></div>
      
      <div className="relative z-10">{children}</div>
    </div>
  );

  if (hoverEffect) {
    return (
      <motion.div
        whileHover={{
          y: -4,
          boxShadow: glow 
            ? `0 12px 30px ${glowColor}`
            : '0 12px 30px rgba(0, 0, 0, 0.8), 0 0 20px rgba(255, 255, 255, 0.03)',
          borderColor: 'rgba(255, 255, 255, 0.12)'
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        {cardContent}
      </motion.div>
    );
  }

  return cardContent;
};
