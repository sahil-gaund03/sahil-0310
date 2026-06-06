import React from 'react';

interface LegalSectionProps {
  title: string;
  content: string | string[];
}

export const LegalSection: React.FC<LegalSectionProps> = ({ title, content }) => {
  return (
    <div className="flex flex-col gap-2.5">
      <h3 className="font-display font-medium text-[16px] md:text-[18px] tracking-[-0.02em] leading-snug text-white/95 uppercase border-b border-white/5 pb-1">
        {title}
      </h3>
      {Array.isArray(content) ? (
        <div className="flex flex-col gap-2">
          {content.map((paragraph, index) => (
            <p key={index} className="text-white/[0.68] font-body text-[14px] md:text-[15px] leading-[1.65]">
              {paragraph}
            </p>
          ))}
        </div>
      ) : (
        <p className="text-white/[0.68] font-body text-[14px] md:text-[15px] leading-[1.65]">
          {content}
        </p>
      )}
    </div>
  );
};
