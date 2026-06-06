import React from 'react';
import { ExternalLink, ShieldCheck } from 'lucide-react';
import { Certification } from '../../data/certifications';
import { GlassCard } from '../ui/GlassCard';

interface CertificateCardProps {
  certification: Certification;
}

export const CertificateCard: React.FC<CertificateCardProps> = ({ certification }) => {
  const isCredly = !!certification.verificationUrl && certification.verificationUrl.includes('credly.com');
  
  return (
    <GlassCard 
      className="h-full flex flex-col justify-between"
      glow={isCredly}
      glowColor="rgba(129, 140, 248, 0.12)"
    >
      <div>
        {/* Top Header Badge */}
        <div className="flex justify-between items-center mb-4">
          <span className="text-[10px] font-mono font-semibold tracking-[0.12em] text-white/[0.42] uppercase bg-white/5 px-2 py-0.5 rounded border border-white/5">
            {certification.category}
          </span>
          {isCredly && (
            <span className="text-[10px] font-mono font-semibold tracking-[0.12em] text-emerald-400 uppercase bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-emerald-400" />
              VERIFIED
            </span>
          )}
        </div>

        {/* Certificate Title */}
        <h3 className="text-[18px] md:text-[20px] font-display font-medium tracking-[-0.025em] leading-[1.15] text-white/95 mb-1">
          {certification.title}
        </h3>

        {/* Issuer */}
        <span className="text-xs text-white/40 font-body block font-normal mb-3">
          via {certification.issuer}
        </span>
      </div>

      {/* Footer Details */}
      <div className="mt-4 border-t border-white/5 pt-4">
        {certification.date && (
          <div className="flex justify-between items-center text-[10px] font-mono tracking-[0.14em] mb-2 text-white/30">
            <span>ISSUED:</span>
            <span>{certification.date}</span>
          </div>
        )}

        {certification.verificationUrl ? (
          <a
            href={certification.verificationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 w-full mt-2 py-1.5 rounded-lg border border-white/10 hover:border-indigo-500/50 hover:bg-indigo-500/5 text-[10px] font-mono tracking-[0.14em] text-white/70 hover:text-white transition-all duration-300"
          >
            <span>VERIFY CREDENTIAL</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        ) : (
          <div className="text-[9px] font-mono tracking-[0.14em] text-white/20 text-center py-2 italic border border-dashed border-white/5 rounded-lg">
            Syllabus verification archive loaded
          </div>
        )}
      </div>
    </GlassCard>
  );
};
