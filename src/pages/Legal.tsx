import React from 'react';
import { PageShell } from '../components/layout/PageShell';
import { SectionHeader } from '../components/ui/SectionHeader';
import { LegalHubCard } from '../components/legal/LegalHubCard';
import { legalPages } from '../data/legalPages';
import { ShieldCheck } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';

export const Legal: React.FC = () => {
  return (
    <PageShell className="pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeader
          title="Legal Archive"
          subtitle="SAHIL.OS // SYSTEM POLICIES"
        />

        {/* Intro Hub Banner */}
        <GlassCard hoverEffect={false} className="p-6 border border-white/5 bg-black/45 mb-10 flex flex-col md:flex-row gap-6 justify-between items-center text-left relative overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none opacity-20"></div>
          <div className="flex gap-4 items-start relative z-10">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center flex-shrink-0 shadow-lg">
              <ShieldCheck className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
              <h3 className="font-display font-medium text-[16px] md:text-[18px] tracking-[-0.02em] leading-snug text-white/95 uppercase mb-1">
                Security & Disclosure Index
              </h3>
              <p className="text-sm text-white/[0.64] font-body leading-relaxed font-normal max-w-2xl">
                Important policies, disclaimers, usage terms, and attribution information for this portfolio website. These guidelines are compiled to comply with recruiter transparency, software licensing, and general system compliance guidelines.
              </p>
            </div>
          </div>
          <span className="text-[10px] font-mono tracking-[0.14em] text-white/20 uppercase relative z-10 flex-shrink-0 flex items-center gap-1.5 bg-white/5 px-2.5 py-1 rounded border border-white/5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            GATEWAY ONLINE
          </span>
        </GlassCard>

        {/* Legal Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {legalPages.map((page) => (
            <LegalHubCard
              key={page.id}
              title={page.title}
              route={page.route}
              description={page.description}
              lastUpdated={page.lastUpdated}
            />
          ))}
        </div>
      </div>
    </PageShell>
  );
};
export default Legal;
