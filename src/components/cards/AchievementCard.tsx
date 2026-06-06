import React from 'react';
import { Award, Briefcase, Globe, BookOpen, Calendar } from 'lucide-react';
import { Achievement } from '../../data/achievements';
import { GlassCard } from '../ui/GlassCard';

interface AchievementCardProps {
  achievement: Achievement;
}

export const AchievementCard: React.FC<AchievementCardProps> = ({ achievement }) => {
  const getIcon = () => {
    switch (achievement.icon) {
      case 'briefcase':
        return <Briefcase className="w-5 h-5 text-orange-400" />;
      case 'award':
        return <Award className="w-5 h-5 text-indigo-400" />;
      case 'globe':
        return <Globe className="w-5 h-5 text-teal-400" />;
      case 'book-open':
        return <BookOpen className="w-5 h-5 text-pink-400" />;
      default:
        return <Award className="w-5 h-5 text-white" />;
    }
  };

  const getGlowColor = () => {
    switch (achievement.category) {
      case 'Internship':
        return 'rgba(251, 146, 60, 0.12)';
      case 'Certification':
        return 'rgba(129, 140, 248, 0.12)';
      case 'Project':
        return 'rgba(45, 212, 191, 0.12)';
      case 'Academic':
        return 'rgba(244, 114, 182, 0.12)';
      default:
        return 'rgba(255, 255, 255, 0.12)';
    }
  };

  return (
    <GlassCard 
      className="flex flex-col md:flex-row items-start gap-4 p-6 relative border-l-2 border-l-indigo-500/50"
      glow
      glowColor={getGlowColor()}
    >
      {/* Icon Area */}
      <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shadow-lg">
        {getIcon()}
      </div>

      {/* Content Area */}
      <div className="flex-grow">
        {/* Meta Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span className="text-[10px] font-mono tracking-[0.12em] text-indigo-400 uppercase bg-indigo-500/10 px-2.5 py-0.5 rounded border border-indigo-500/25">
            {achievement.category}
          </span>
          <span className="text-[10px] font-mono tracking-[0.12em] text-white/35 flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-white/20" />
            {achievement.date}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-[20px] md:text-[22px] font-display font-medium tracking-[-0.025em] leading-[1.15] text-white/95 mb-1.5">
          {achievement.title}
        </h3>

        {/* Description */}
        <p className="text-[16px] text-white/[0.64] leading-[1.65] font-body font-normal">
          {achievement.description}
        </p>
      </div>
    </GlassCard>
  );
};
