import React from 'react';
import { PageShell } from '../components/layout/PageShell';
import { SectionHeader } from '../components/ui/SectionHeader';
import { GlassCard } from '../components/ui/GlassCard';
import { Github, Folder, ShieldAlert, Cpu, Orbit, BarChart } from 'lucide-react';
import { links } from '../data/links';

export const GitHub: React.FC = () => {
  const stats = [
    { label: "Repositories", val: "20+" },
    { label: "Active Fields", val: "AI / ML" },
    { label: "Telemetry Node", val: "Online" },
    { label: "Target Host", val: "github.com" }
  ];

  const categories = [
    {
      title: "Machine Learning (src/machine-learning/)",
      icon: <Cpu className="w-4 h-4 text-indigo-400" />,
      projects: [
        { name: "bank-customer-churn-prediction", desc: "Predictive model for banking customer churn with full visualizations." },
        { name: "smart-loan-risk-system", desc: "Machine learning model to evaluate default risks in loan datasets." },
        { name: "fraud-detection", desc: "Anomaly detection system highlighting fraudulent transaction patterns." },
        { name: "Ml_algorithm", desc: "Core algorithms coded from scratch including regressions & classifiers." }
      ]
    },
    {
      title: "Data Analytics (src/data-analytics/)",
      icon: <BarChart className="w-4 h-4 text-cyan-400" />,
      projects: [
        { name: "Website-Data-Analysis-Project", desc: "SQL & Python scripts parsing website engagement & conversion metrics." },
        { name: "Google-Search-Analysis", desc: "Trend tracking and query popularity analysis on search volumes." },
        { name: "Diwali-Sales-Exploratory-Data-Analysis", desc: "EDA of festival consumer purchasing behaviors." },
        { name: "Netflix-data-analysis", desc: "Trends, release frequencies, ratings, and genre distributions analysis." },
        { name: "Exploratory-Data-Analysis", desc: "Foundational repositories containing standard cleaning & modeling notebooks." }
      ]
    },
    {
      title: "Space-Tech (src/space-tech/)",
      icon: <Orbit className="w-4 h-4 text-teal-400" />,
      projects: [
        { name: "AstroVision", desc: "NASA API portal, conversational AI orbital planner, and interactive 3D canvas." },
        { name: "nasa-space-dashboard", desc: "Visualizer dashboard loading celestial coordinates and NASA dataset telemetries." },
        { name: "cosmos", desc: "Data processing scripts targeted at stellar datasets." }
      ]
    },
    {
      title: "NLP / Security (src/nlp-security/)",
      icon: <ShieldAlert className="w-4 h-4 text-rose-400" />,
      projects: [
        { name: "AI-Spam-Detection-System", desc: "Natural Language Processing classifier filtering spam email bodies." },
        { name: "scamshield", desc: "Security AI model protecting systems from malicious scam inputs." }
      ]
    }
  ];

  return (
    <PageShell>
      <SectionHeader 
        title="GitHub Command Center" 
        subtitle="SAHIL.OS // TELEMETRY NODE" 
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* Left Column: Stats & Command Panel */}
        <div className="flex flex-col gap-6">
          <GlassCard glow glowColor="rgba(129, 140, 248, 0.08)" className="p-6">
            <div className="flex flex-col items-center text-center mb-6">
              <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shadow-inner mb-4">
                <Github className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-[16px] font-display font-medium text-white uppercase tracking-tight">
                sahil-gaund03
              </h3>
              <span className="text-[10px] font-mono font-semibold text-white/[0.42] tracking-[0.12em] uppercase mt-1">
                CORE SYSTEM DEVELOPER
              </span>
            </div>

            {/* Quick stats grid */}
            <div className="grid grid-cols-2 gap-3 border-t border-white/5 pt-6 select-none">
              {stats.map((stat) => (
                <div key={stat.label} className="sci-panel px-3 py-2 rounded-lg text-left bg-white/5 border border-white/5">
                  <span className="text-[9px] font-mono font-semibold text-white/[0.42] tracking-[0.12em] uppercase block mb-1">
                    {stat.label}
                  </span>
                  <span className="text-[15px] md:text-[16px] font-display font-medium tracking-[-0.02em] text-white/90">
                    {stat.val}
                  </span>
                </div>
              ))}
            </div>

            <a
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 w-full h-[46px] rounded-xl border border-white/10 bg-indigo-500/10 hover:bg-indigo-500/20 font-display font-medium text-[14px] tracking-[-0.005em] text-white hover:text-white flex items-center justify-center gap-2 transition-all duration-300 shadow-lg shadow-black/20"
            >
              <Github className="w-4 h-4" />
              <span>ACCESS GITHUB NODE</span>
            </a>
          </GlassCard>

          {/* Sci-Fi Status Terminal */}
          <GlassCard hoverEffect={false} className="p-4 bg-black/40">
            <h4 className="text-[10px] font-mono font-semibold tracking-[0.12em] text-indigo-400 uppercase mb-3">// CONSOLE STREAM</h4>
            <div className="flex flex-col gap-1.5 font-mono text-[9px] text-white/40 leading-tight">
              <p>&gt; Connection request to github.com...</p>
              <p className="text-emerald-400">&gt; Status: 200 OK</p>
              <p>&gt; Loading repository directories...</p>
              <p>&gt; Categorization filters applied successfully.</p>
              <p className="text-indigo-400">&gt; Node sahil-gaund03 active.</p>
            </div>
          </GlassCard>
        </div>

        {/* Right 2 Columns: Category directories */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          {categories.map((cat) => (
            <GlassCard key={cat.title} className="p-6">
              <h3 className="border-b border-white/5 pb-3 mb-5 flex items-center gap-2.5 text-left">
                {cat.icon}
                <span className="font-display font-medium text-[18px] md:text-[20px] tracking-[-0.025em] leading-[1.15] text-white/95 uppercase">
                  {cat.title.split(' (')[0]}
                  {cat.title.includes(' (') && (
                    <span className="font-mono text-[10px] font-medium tracking-[0.12em] text-white/35 normal-case ml-2">
                      ({cat.title.split(' (')[1]}
                    </span>
                  )}
                </span>
              </h3>
              
              <div className="flex flex-col gap-4">
                {cat.projects.map((proj) => (
                  <div key={proj.name} className="group border-b border-white/5 pb-4 last:border-b-0 last:pb-0 text-left">
                    <div className="flex items-center gap-2 mb-1.5">
                      <Folder className="w-3.5 h-3.5 text-indigo-400/60 group-hover:text-indigo-400 transition-colors animate-pulse" />
                      <a 
                        href={`${links.github}/${proj.name}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[12px] font-mono font-semibold text-white/85 tracking-tight group-hover:text-indigo-400 hover:underline transition-colors"
                      >
                        {proj.name}
                      </a>
                    </div>
                    <p className="text-[14px] md:text-[15px] text-white/[0.64] font-body leading-[1.65] pl-5.5">
                      {proj.desc}
                    </p>
                  </div>
                ))}
              </div>
            </GlassCard>
          ))}
        </div>

      </div>
    </PageShell>
  );
};
