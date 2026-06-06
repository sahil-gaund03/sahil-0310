import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, ArrowRight } from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';
import { GlowButton } from '../ui/GlowButton';

interface LegalHubCardProps {
  title: string;
  route: string;
  description: string;
  lastUpdated: string;
}

export const LegalHubCard: React.FC<LegalHubCardProps> = ({
  title,
  route,
  description,
  lastUpdated
}) => {
  const navigate = useNavigate();

  return (
    <GlassCard 
      className="h-full flex flex-col justify-between p-6 text-left relative"
      glow
      glowColor="rgba(129, 140, 248, 0.1)"
    >
      <div>
        <div className="flex justify-between items-center mb-4">
          <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
            <FileText className="w-4.5 h-4.5 text-[#818cf8]" />
          </div>
          <span className="text-[9px] font-mono text-white/30 tracking-[0.12em] uppercase">
            UPDATED: {lastUpdated}
          </span>
        </div>

        <h3 className="text-[18px] md:text-[20px] font-display font-medium tracking-[-0.025em] leading-[1.15] text-white/95 mb-2 uppercase">
          {title}
        </h3>

        <p className="text-[14px] text-white/[0.64] leading-[1.6] font-body font-normal mb-6">
          {description}
        </p>
      </div>

      <div className="mt-auto pt-4 border-t border-white/5">
        <GlowButton
          onClick={() => navigate(route)}
          variant="hud"
          className="w-full flex justify-between items-center group/btn"
          icon={<ArrowRight className="w-4 h-4 text-white/70 group-hover/btn:text-white transition-transform group-hover/btn:translate-x-0.5" />}
        >
          OPEN POLICY
        </GlowButton>
      </div>
    </GlassCard>
  );
};
