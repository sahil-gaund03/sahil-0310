import React from 'react';
import { Github } from 'lucide-react';
import { Project } from '../../data/projects';
import { GlassCard } from '../ui/GlassCard';

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const isAstro = project.title.toLowerCase().includes('astro');
  const isNASA = project.tags.some(tag => tag.toLowerCase().includes('nasa'));
  
  return (
    <GlassCard 
      className="h-full flex flex-col justify-between"
      glow={project.featured}
      glowColor={isAstro || isNASA ? 'rgba(45, 212, 191, 0.15)' : 'rgba(129, 140, 248, 0.15)'}
    >
      <div>
        {/* Header: Category and Featured Badge */}
        <div className="flex justify-between items-center mb-4">
          <span className="text-[10px] font-mono font-semibold tracking-[0.12em] text-indigo-400 uppercase bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
            {project.category}
          </span>
          {project.featured && (
            <span className="text-[10px] font-mono font-semibold tracking-[0.12em] text-emerald-400 uppercase bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 flex items-center gap-1">
              <span className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
              FEATURED
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="text-[20px] md:text-[22px] font-display font-medium tracking-[-0.025em] leading-[1.15] text-white/95 mb-2 group-hover:text-white transition-colors">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-[15px] md:text-[16px] text-white/[0.64] leading-[1.65] font-body font-normal mb-4">
          {project.description}
        </p>
      </div>

      {/* Footer: Tags and Link */}
      <div>
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tags.map((tag) => (
            <span 
              key={tag} 
              className="text-[10px] font-mono font-semibold tracking-[0.12em] uppercase text-white/[0.42] bg-white/5 px-2 py-0.5 rounded border border-white/5"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex justify-between items-center border-t border-white/5 pt-4">
          <span className="text-[8px] font-mono text-white/20 tracking-[0.14em]">
            ID: PX-{project.id.padStart(3, '0')}
          </span>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-mono tracking-[0.14em] text-indigo-400 hover:text-indigo-300 transition-colors group"
          >
            <span>GITHUB NODE</span>
            <Github className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
          </a>
        </div>
      </div>
    </GlassCard>
  );
};
