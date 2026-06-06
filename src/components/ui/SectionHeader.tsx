import React from 'react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle,
  className = ''
}) => {
  return (
    <div className={`mb-12 text-left relative select-none ${className}`}>
      {subtitle && (
        <span className="text-[10px] md:text-[11px] font-mono font-semibold tracking-[0.12em] text-white/[0.42] uppercase block mb-2">
          {subtitle}
        </span>
      )}
      <h2 className="text-[clamp(42px,5vw,72px)] font-display font-medium tracking-[-0.04em] text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60 leading-[1.04]">
        {title}
      </h2>
      <div className="w-16 h-px bg-gradient-to-r from-indigo-500 to-transparent mt-4 shadow-[0_0_8px_#818cf8]" />
    </div>
  );
};
