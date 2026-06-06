import React from 'react';
import { motion } from 'framer-motion';

interface PageShellProps {
  children: React.ReactNode;
  className?: string;
}

export const PageShell: React.FC<PageShellProps> = ({ children, className = '' }) => {
  return (
    <motion.main
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`relative z-10 w-full min-h-screen pt-28 pb-16 px-4 md:px-6 flex flex-col items-center ${className}`}
    >
      <div className="w-full max-w-7xl mx-auto flex-grow">
        {children}
      </div>
    </motion.main>
  );
};
