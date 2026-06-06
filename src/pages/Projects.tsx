import React, { useState } from 'react';
import { PageShell } from '../components/layout/PageShell';
import { SectionHeader } from '../components/ui/SectionHeader';
import { ProjectCard } from '../components/cards/ProjectCard';
import { projects } from '../data/projects';
import { motion, AnimatePresence } from 'framer-motion';

export const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  
  const filters = [
    'All',
    'Featured',
    'AI/ML',
    'Data Analytics',
    'Space-Tech',
    'NLP/Security',
    'Finance',
    'Healthcare',
    'Web/SaaS'
  ];

  const filteredProjects = activeFilter === 'All'
    ? projects
    : activeFilter === 'Featured'
      ? projects.filter(p => p.featured)
      : projects.filter(p => p.category === activeFilter);

  return (
    <PageShell>
      <SectionHeader 
        title="Project Archive" 
        subtitle="SAHIL.OS // REPOSITORIES" 
      />

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-10 select-none">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-4 py-2 rounded-xl text-[13px] font-display font-medium tracking-[0] transition-all duration-300 border ${
              activeFilter === filter
                ? 'bg-indigo-500/10 border-indigo-500/30 text-white shadow-[0_0_15px_rgba(129,140,248,0.15)]'
                : 'bg-transparent border-white/5 text-white/50 hover:text-white hover:bg-white/5'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Project Grid */}
      <motion.div 
        layout 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              layout
              key={project.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Empty State */}
      {filteredProjects.length === 0 && (
        <div className="text-center py-20 border border-dashed border-white/5 rounded-2xl bg-black/15 backdrop-blur-md select-none">
          <p className="text-sm font-mono text-white/30 tracking-widest uppercase">
            NO REPOSITORIES DETECTED IN CATEGORY: {activeFilter.toUpperCase()}
          </p>
        </div>
      )}
    </PageShell>
  );
};
