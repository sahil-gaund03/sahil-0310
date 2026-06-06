import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Mail } from 'lucide-react';
import { PageShell } from '../layout/PageShell';
import { SectionHeader } from '../ui/SectionHeader';
import { GlassCard } from '../ui/GlassCard';
import { GlowButton } from '../ui/GlowButton';
import { links } from '../../data/links';

interface LegalPageLayoutProps {
  title: string;
  subtitle: string;
  lastUpdated: string;
  children: React.ReactNode;
}

export const LegalPageLayout: React.FC<LegalPageLayoutProps> = ({
  title,
  subtitle,
  lastUpdated,
  children
}) => {
  const navigate = useNavigate();

  return (
    <PageShell className="pt-20 pb-16">
      <div className="max-w-4xl mx-auto px-4">
        {/* Navigation Header */}
        <div className="mb-6 flex justify-start">
          <GlowButton
            onClick={() => navigate('/legal')}
            variant="hud"
            className="px-4 py-2 border border-white/5 bg-white/5 hover:bg-white/10"
            icon={<ArrowLeft className="w-4 h-4 text-white/70" />}
          >
            LEGAL HUB
          </GlowButton>
        </div>

        {/* Page Title */}
        <SectionHeader 
          title={title} 
          subtitle={subtitle}
          className="mb-8"
        />

        {/* Content Sheet */}
        <GlassCard hoverEffect={false} className="p-6 md:p-10 border border-white/5 bg-black/45 text-left relative overflow-hidden mb-8">
          {/* Subtle grid background */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none opacity-20"></div>
          
          <div className="relative z-10">
            {/* Meta updated info */}
            <div className="flex justify-between items-center border-b border-white/10 pb-4 mb-6">
              <span className="text-[10px] font-mono font-semibold tracking-[0.12em] text-[#818cf8] uppercase">
                DOCUMENT STATUS // VERIFIED
              </span>
              <span className="text-[10px] font-mono text-white/40 tracking-[0.12em] uppercase">
                LAST UPDATED: {lastUpdated}
              </span>
            </div>

            {/* Document Content */}
            <div className="flex flex-col gap-6 font-body text-[15px] leading-[1.7] text-white/[0.68] font-normal">
              {children}
            </div>

            {/* Info Notice */}
            <div className="border-t border-white/5 pt-6 mt-8">
              <p className="text-[10px] font-mono text-white/30 italic text-center select-none">
                “This page is provided for transparency and general informational purposes. It is not legal advice.”
              </p>
            </div>
          </div>
        </GlassCard>

        {/* Contact Banner */}
        <GlassCard hoverEffect={false} className="p-6 flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="text-left">
            <h4 className="text-[10px] font-mono font-semibold tracking-[0.12em] text-[#818cf8] uppercase mb-1">
              SYSTEM CONTACT GATEWAY
            </h4>
            <p className="text-xs text-white/[0.62] font-body leading-relaxed font-normal">
              For security reports or data inquiries, please initiate correspondence with the network operator.
            </p>
          </div>
          <a
            href={`mailto:${links.email}`}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/10 hover:border-indigo-500/50 hover:bg-indigo-500/5 text-xs font-mono tracking-widest text-white transition-all duration-300 shadow-md"
          >
            <Mail className="w-4 h-4 text-white/70" />
            <span>TRANSMIT SIGNAL</span>
          </a>
        </GlassCard>
      </div>
    </PageShell>
  );
};
