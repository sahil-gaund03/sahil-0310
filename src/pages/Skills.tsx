import React from 'react';
import { PageShell } from '../components/layout/PageShell';
import { SectionHeader } from '../components/ui/SectionHeader';
import { GlassCard } from '../components/ui/GlassCard';
import { skillCategories } from '../data/skills';
import { motion } from 'framer-motion';

export const Skills: React.FC = () => {
  const getGlowColor = (cat: string) => {
    switch (cat.toLowerCase()) {
      case 'programming':
        return 'rgba(96, 165, 250, 0.12)'; // Blue
      case 'data science':
        return 'rgba(45, 212, 191, 0.12)'; // Teal
      case 'machine learning':
        return 'rgba(129, 140, 248, 0.12)'; // Indigo
      case 'tools & platforms':
        return 'rgba(251, 146, 60, 0.12)'; // Orange
      case 'special focus':
        return 'rgba(16, 185, 129, 0.12)'; // Emerald
      default:
        return 'rgba(255, 255, 255, 0.12)';
    }
  };

  const getBorderHover = (cat: string) => {
    switch (cat.toLowerCase()) {
      case 'programming':
        return 'hover:border-blue-500/50 hover:shadow-[0_0_10px_rgba(59,130,246,0.15)]';
      case 'data science':
        return 'hover:border-teal-500/50 hover:shadow-[0_0_10px_rgba(45,212,191,0.15)]';
      case 'machine learning':
        return 'hover:border-indigo-500/50 hover:shadow-[0_0_10px_rgba(129,140,248,0.15)]';
      case 'tools & platforms':
        return 'hover:border-orange-500/50 hover:shadow-[0_0_10px_rgba(249,115,22,0.15)]';
      case 'special focus':
        return 'hover:border-emerald-500/50 hover:shadow-[0_0_10px_rgba(16,185,129,0.15)]';
      default:
        return 'hover:border-white/25';
    }
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
  };

  return (
    <PageShell>
      <SectionHeader 
        title="Technical Stack" 
        subtitle="SAHIL.OS // STACK INDEX" 
      />

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {skillCategories.map((group) => (
          <motion.div key={group.category} variants={cardVariants} className="h-full">
            <GlassCard 
              className="h-full flex flex-col p-6"
              glow
              glowColor={getGlowColor(group.category)}
            >
              {/* Category Title */}
              <h3 className="border-b border-white/5 pb-3 mb-5 flex justify-between items-baseline">
                <span className="font-display font-medium text-[20px] md:text-[22px] tracking-[-0.025em] leading-[1.15] text-white/95 uppercase">{group.category}</span>
                <span className="font-mono text-[9px] font-medium tracking-[0.12em] text-white/30 uppercase">GROUP_0{skillCategories.indexOf(group) + 1}</span>
              </h3>

              {/* Skill Chips */}
              <div className="flex flex-wrap gap-2.5">
                {group.skills.map((skill) => (
                  <div
                    key={skill}
                    className={`px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-[10px] md:text-[11px] font-mono font-semibold tracking-[0.12em] text-white/[0.64] uppercase select-none cursor-default transition-all duration-300 ${getBorderHover(group.category)} hover:text-white`}
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </motion.div>
    </PageShell>
  );
};
