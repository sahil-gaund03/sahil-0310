import React, { useState } from 'react';
import { PageShell } from '../components/layout/PageShell';
import { SectionHeader } from '../components/ui/SectionHeader';
import { CertificateCard } from '../components/cards/CertificateCard';
import { certifications } from '../data/certifications';
import { internships } from '../data/internships';
import { GlassCard } from '../components/ui/GlassCard';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, ExternalLink, Search } from 'lucide-react';

// Inline InternshipCard component to render simulation completions beautifully
const InternshipCard: React.FC<{ internship: any }> = ({ internship }) => {
  return (
    <GlassCard 
      className="h-full flex flex-col justify-between text-left"
      glow
      glowColor="rgba(251, 146, 60, 0.12)"
    >
      <div>
        <div className="flex justify-between items-center mb-4">
          <span className="text-[10px] font-mono font-semibold tracking-[0.12em] text-white/[0.42] uppercase bg-white/5 px-2 py-0.5 rounded border border-white/5">
            VIRTUAL INTERNSHIP
          </span>
          <span className="text-[10px] font-mono font-semibold tracking-[0.12em] text-orange-400 uppercase bg-orange-500/10 px-2 py-0.5 rounded border border-orange-500/20 flex items-center gap-1">
            <Award className="w-3 h-3 text-orange-400" />
            SIMULATION
          </span>
        </div>

        <h3 className="text-[18px] md:text-[20px] font-display font-medium tracking-[-0.025em] leading-[1.15] text-white/95 mb-1">
          {internship.title}
        </h3>

        <span className="text-xs text-white/40 font-body block font-normal mb-3">
          via {internship.issuer} / Forage
        </span>

        <div className="text-[13px] text-white/[0.64] leading-relaxed font-body mb-4">
          <span className="text-white/30 font-mono text-[9px] uppercase tracking-wider block mb-1">Tasks Completed:</span>
          <ul className="list-disc pl-4 space-y-1">
            {internship.tasks.map((task: string, i: number) => (
              <li key={i}>{task}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-4 border-t border-white/5 pt-4">
        <div className="flex justify-between items-center text-[10px] font-mono tracking-[0.14em] mb-2 text-white/30">
          <span>DATE:</span>
          <span>{internship.date}</span>
        </div>
        
        <div className="flex justify-between items-center text-[10px] font-mono tracking-[0.14em] mb-3 text-white/30">
          <span>VERIFICATION CODE:</span>
          <span className="text-orange-400 font-semibold">{internship.verificationCode}</span>
        </div>

        <a
          href={internship.verificationUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 w-full mt-2 py-1.5 rounded-lg border border-white/10 hover:border-indigo-500/50 hover:bg-indigo-500/5 text-[10px] font-mono tracking-[0.14em] text-white/70 hover:text-white transition-all duration-300"
        >
          <span>VERIFY CREDENTIAL</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </GlassCard>
  );
};

export const Certifications: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filters = [
    'All',
    'IBM',
    'AI/ML',
    'Data Analytics',
    'Cloud',
    'Programming',
    'Virtual Internships'
  ];

  const matchesSearch = (text: string) => text.toLowerCase().includes(searchQuery.toLowerCase());

  // Filter certifications
  const filteredCerts = certifications.filter(c => {
    if (searchQuery && !matchesSearch(c.title) && !matchesSearch(c.issuer)) return false;
    
    if (activeFilter === 'IBM') {
      return c.category === 'IBM Verified' || c.issuer.includes('IBM') || c.issuer.includes('Cognitive Class');
    }
    if (activeFilter === 'AI/ML') {
      return c.category === 'AI/ML' || (c.category === 'IBM Verified' && (c.title.includes('Machine Learning') || c.title.includes('Data Science')));
    }
    if (activeFilter === 'Data Analytics') {
      return c.category === 'Data Analytics' || (c.category === 'IBM Verified' && (c.title.includes('Data Analysis') || c.title.includes('Data Visualization') || c.title.includes('Data Science')));
    }
    if (activeFilter === 'Cloud') return c.category === 'Cloud';
    if (activeFilter === 'Programming') return c.category === 'Programming';
    if (activeFilter === 'Virtual Internships') return false;
    
    return true;
  });

  // Filter internships
  const filteredInternships = internships.filter(i => {
    if (searchQuery && !matchesSearch(i.title) && !matchesSearch(i.issuer) && !i.tasks.some(t => matchesSearch(t))) return false;
    
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Virtual Internships') return true;
    
    // Cross-match internships to technical tabs
    if (activeFilter === 'AI/ML' && i.issuer === 'TATA') return true;
    if (activeFilter === 'Data Analytics' && i.issuer === 'Deloitte') return true;
    if (activeFilter === 'Programming' && i.issuer === 'Commonwealth Bank') return true;
    
    return false;
  });

  const isSearchOrFiltered = activeFilter !== 'All' || searchQuery.trim() !== '';

  return (
    <PageShell>
      <SectionHeader 
        title="Certification Archive" 
        subtitle="SAHIL.OS // CREDENTIALS" 
      />

      {/* Toolbar: Search Input and Filters */}
      <div className="flex flex-col gap-6 mb-10 select-none text-left">
        {/* Search */}
        <div className="relative w-full max-w-md">
          <Search className="absolute left-[18px] top-1/2 -translate-y-1/2 w-4 h-4 text-white/35 pointer-events-none z-10" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search certifications or issuers..."
            className="w-full h-[52px] bg-[rgba(10,10,12,0.72)] backdrop-blur-[20px] border border-white/[0.08] focus:border-indigo-500/40 focus:shadow-[0_0_20px_rgba(129,140,248,0.15)] rounded-[18px] pl-12 pr-[18px] text-[13px] font-display text-white placeholder-white/35 outline-none transition-all duration-300 shadow-[inset_0_1px_2px_rgba(255,255,255,0.05)]"
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => {
                setActiveFilter(filter);
              }}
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
      </div>

      {/* Grid Layouts */}
      <div className="w-full">
        <AnimatePresence mode="wait">
          {isSearchOrFiltered ? (
            /* Flat Grid Mode when Filter/Search is Active */
            <motion.div
              key="flat-grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {/* Render Matching Certs */}
              {filteredCerts.map((cert, idx) => (
                <motion.div key={'c-' + cert.title + idx} layout>
                  <CertificateCard certification={cert} />
                </motion.div>
              ))}
              
              {/* Render Matching Internships */}
              {filteredInternships.map((internship, idx) => (
                <motion.div key={'i-' + internship.title + idx} layout>
                  <InternshipCard internship={internship} />
                </motion.div>
              ))}

              {filteredCerts.length === 0 && filteredInternships.length === 0 && (
                <div className="col-span-full text-center py-20 border border-dashed border-white/5 rounded-2xl bg-black/15">
                  <p className="text-sm font-mono text-white/30 tracking-widest uppercase">
                    NO CREDENTIALS MATCHING SEARCH QUERY
                  </p>
                </div>
              )}
            </motion.div>
          ) : (
            /* Structured Sections Mode when All and No Search */
            <motion.div
              key="structured-sections"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col gap-12"
            >
              {/* 1. Featured Verified IBM Certificates */}
              <div>
                <h3 className="text-xs font-mono font-semibold tracking-[0.14em] text-indigo-400 uppercase mb-6 flex items-center gap-2 text-left">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
                  Featured Verified IBM Certificates
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {certifications.filter(c => c.category === 'IBM Verified').map((cert, idx) => (
                    <CertificateCard key={'ibm-' + idx} certification={cert} />
                  ))}
                </div>
              </div>

              {/* 2. AI / ML Certificates */}
              <div>
                <h3 className="text-xs font-mono font-semibold tracking-[0.14em] text-indigo-400 uppercase mb-6 flex items-center gap-2 text-left">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                  AI / ML Credentials
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {certifications.filter(c => c.category === 'AI/ML').map((cert, idx) => (
                    <CertificateCard key={'ai-' + idx} certification={cert} />
                  ))}
                </div>
              </div>

              {/* 3. Data Analytics Certificates */}
              <div>
                <h3 className="text-xs font-mono font-semibold tracking-[0.14em] text-indigo-400 uppercase mb-6 flex items-center gap-2 text-left">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                  Data Analytics Credentials
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {certifications.filter(c => c.category === 'Data Analytics').map((cert, idx) => (
                    <CertificateCard key={'da-' + idx} certification={cert} />
                  ))}
                </div>
              </div>

              {/* 4. Cloud Certificates */}
              <div>
                <h3 className="text-xs font-mono font-semibold tracking-[0.14em] text-indigo-400 uppercase mb-6 flex items-center gap-2 text-left">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                  Cloud & Cognitive Infrastructure
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {certifications.filter(c => c.category === 'Cloud').map((cert, idx) => (
                    <CertificateCard key={'cloud-' + idx} certification={cert} />
                  ))}
                </div>
              </div>

              {/* 5. Programming Certificates */}
              <div>
                <h3 className="text-xs font-mono font-semibold tracking-[0.14em] text-indigo-400 uppercase mb-6 flex items-center gap-2 text-left">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                  Software Development & Algorithms
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {certifications.filter(c => c.category === 'Programming').map((cert, idx) => (
                    <CertificateCard key={'prog-' + idx} certification={cert} />
                  ))}
                </div>
              </div>

              {/* 6. Virtual Internships */}
              <div>
                <h3 className="text-xs font-mono font-semibold tracking-[0.14em] text-indigo-400 uppercase mb-6 flex items-center gap-2 text-left">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse" />
                  Virtual Job Simulations
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {internships.map((internship, idx) => (
                    <InternshipCard key={'intern-' + idx} internship={internship} />
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageShell>
  );
};
