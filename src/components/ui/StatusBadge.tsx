import React from 'react';

interface StatusBadgeProps {
  label: string;
  statusText?: string;
  dotColor?: 'emerald' | 'blue' | 'orange' | 'pink' | 'red';
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  label,
  statusText,
  dotColor = 'emerald',
  className = ''
}) => {
  const dotColorClasses = {
    emerald: 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]',
    blue: 'bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.8)]',
    orange: 'bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.8)]',
    pink: 'bg-pink-500 shadow-[0_0_8px_rgba(236,72,153,0.8)]',
    red: 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]'
  };

  const pingColorClasses = {
    emerald: 'bg-emerald-400',
    blue: 'bg-blue-400',
    orange: 'bg-orange-400',
    pink: 'bg-pink-400',
    red: 'bg-red-400'
  };

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      <div className="relative w-2 h-2">
        <div className={`absolute inset-0 rounded-full status-dot-ping opacity-25 ${pingColorClasses[dotColor]}`}></div>
        <div className={`absolute inset-0 rounded-full ${dotColorClasses[dotColor]}`}></div>
      </div>
      <div className="flex flex-col">
        <span className="text-[10px] md:text-xs font-semibold tracking-[0.14em] text-white/90 font-mono uppercase">{label}</span>
        {statusText && (
          <span className="text-[8px] md:text-[9px] font-mono text-white/40 tracking-[0.18em] uppercase">{statusText}</span>
        )}
      </div>
    </div>
  );
};
