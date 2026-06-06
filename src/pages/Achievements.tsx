import React from 'react';
import { PageShell } from '../components/layout/PageShell';
import { SectionHeader } from '../components/ui/SectionHeader';
import { AchievementCard } from '../components/cards/AchievementCard';
import { achievements } from '../data/achievements';

export const Achievements: React.FC = () => {
  return (
    <PageShell>
      <SectionHeader 
        title="Achievement Timeline" 
        subtitle="SAHIL.OS // MILESTONES" 
      />

      <div className="max-w-3xl mx-auto relative pl-8 border-l border-white/10 flex flex-col gap-10 py-6 select-none text-left">
        
        {/* Glowing vertical line overlay */}
        <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500 via-cyan-400 to-transparent shadow-[0_0_8px_rgba(129,140,248,0.5)] pointer-events-none"></div>

        {achievements.map((item) => (
          <div key={item.id} className="relative">
            {/* Timeline node */}
            <div className="absolute -left-[37px] top-6 w-[11px] h-[11px] rounded-full bg-[#030305] border border-white/20 flex items-center justify-center z-10">
              <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 shadow-[0_0_8px_#818cf8] animate-pulse" />
            </div>
            
            {/* Node pulse ring */}
            <div className="absolute -left-[42px] top-[21px] w-[21px] h-[21px] rounded-full border border-indigo-500/20 animate-ping opacity-25 pointer-events-none" />

            <AchievementCard achievement={item} />
          </div>
        ))}
      </div>
    </PageShell>
  );
};
