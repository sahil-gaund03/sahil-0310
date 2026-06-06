import React from 'react';
import { PageShell } from '../components/layout/PageShell';
import { SectionHeader } from '../components/ui/SectionHeader';
import { GlassCard } from '../components/ui/GlassCard';
import { GlowButton } from '../components/ui/GlowButton';
import { Download, Mail, Github, Linkedin, Calendar, GraduationCap, Code2, Award, Briefcase } from 'lucide-react';
import { links } from '../data/links';

export const Resume: React.FC = () => {
  const handleDownload = () => {
    // Open the uploaded PDF in a new tab
    window.open('/Sahil_Gaund_Resume.pdf', '_blank');
  };

  return (
    <PageShell>
      <SectionHeader 
        title="Resume Interface" 
        subtitle="SAHIL.OS // RECRUITER MODE" 
      />

      {/* Download Header Alert */}
      <GlassCard glow glowColor="rgba(251, 146, 60, 0.08)" className="mb-8 flex flex-col sm:flex-row justify-between items-center gap-6 p-6">
        <div className="text-left">
          <h3 className="text-xs font-mono font-semibold tracking-[0.14em] text-white/50 uppercase mb-1">
            // INTERACTIVE RESUME PRINTING NODE
          </h3>
          <p className="text-xs text-white/[0.62] font-body leading-relaxed font-normal">
            Verifying credential arrays and compiler signatures. Toggle printable layout via the interface trigger.
          </p>
        </div>
        <GlowButton 
          onClick={handleDownload}
          variant="hud"
          icon={<Download className="w-4 h-4 text-white/70" />}
        >
          DOWNLOAD RESUME
        </GlowButton>
      </GlassCard>

      {/* Main Resume sheet */}
      <div className="sci-panel rounded-2xl p-6 md:p-10 border border-white/5 bg-black/45 text-left max-w-4xl mx-auto shadow-2xl relative overflow-hidden">
        {/* Subtle grid background */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none opacity-20"></div>
        
        {/* Profile header */}
        <div className="border-b border-white/10 pb-6 mb-8 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h2 className="text-[26px] md:text-[32px] font-display font-medium tracking-[-0.035em] text-white uppercase leading-none mb-2.5">
                SAHIL GAUND
              </h2>
              <span className="text-[10px] md:text-[11px] font-mono font-semibold tracking-[0.12em] text-[#818cf8] uppercase">
                AI / ML ENGINEER | DATA ANALYST | PYTHON DEVELOPER
              </span>
            </div>
            
            {/* Contact quick links */}
            <div className="flex flex-col gap-1.5 font-mono text-[10px] text-white/50">
              <span className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-white/30" />
                {links.email}
              </span>
              <a href={links.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white transition-colors">
                <Github className="w-3.5 h-3.5 text-white/30" />
                github.com/sahil-gaund03
              </a>
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white transition-colors">
                <Linkedin className="w-3.5 h-3.5 text-white/30" />
                linkedin.com/in/sahilgaund03
              </a>
            </div>
          </div>
        </div>

        {/* Resume Content Sections */}
        <div className="flex flex-col gap-8 relative z-10">
          
          {/* Summary */}
          <div>
            <h3 className="text-[11px] font-mono font-semibold tracking-[0.12em] text-indigo-400 uppercase mb-3 border-b border-white/5 pb-1.5 flex items-center gap-2">
              <Code2 className="w-4 h-4" /> 01 // Professional Summary
            </h3>
            <p className="text-[14px] md:text-[15px] text-white/[0.64] font-body leading-[1.65] font-normal">
              AI/ML and Data Analytics learner skilled in Python, Machine Learning, Data Visualization, and project-based development. Experienced in building machine learning projects, analytics dashboards, and AI-powered portfolio systems. Highly focused on translating complex datasets into actionable outcomes and predictive analytics.
            </p>
          </div>

          {/* Education */}
          <div>
            <h3 className="text-[11px] font-mono font-semibold tracking-[0.12em] text-indigo-400 uppercase mb-3 border-b border-white/5 pb-1.5 flex items-center gap-2">
              <GraduationCap className="w-4 h-4" /> 02 // Academic Credentials
            </h3>
            <div className="flex justify-between items-start gap-4">
              <div>
                <h4 className="text-[15px] md:text-[16px] font-display font-medium text-white/95">
                  Bachelor of Science in Information Technology (B.Sc. IT)
                </h4>
                <span className="text-[13px] md:text-[14px] text-white/[0.62] font-body block mt-1 leading-[1.65] font-normal">
                  Focusing on software development, analytics, database architectures, and algorithms.
                </span>
              </div>
              <span className="text-[10px] font-mono font-semibold text-white/30 tracking-[0.12em] flex-shrink-0">
                ONGOING
              </span>
            </div>
          </div>

          {/* Core Skills Summary */}
          <div>
            <h3 className="text-[11px] font-mono font-semibold tracking-[0.12em] text-indigo-400 uppercase mb-3 border-b border-white/5 pb-1.5 flex items-center gap-2">
              <Code2 className="w-4 h-4" /> 03 // Technical Skill Matrix
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[13px] md:text-[14px]">
              <div>
                <span className="text-[10px] font-mono font-semibold text-white/40 block mb-1 uppercase tracking-[0.12em]">// LANGUAGES & PLATFORMS:</span>
                <p className="text-white/[0.64] font-body leading-[1.65] font-normal">Python, SQL, C++, HTML, CSS, JavaScript, Git, GitHub, VS Code</p>
              </div>
              <div>
                <span className="text-[10px] font-mono font-semibold text-white/40 block mb-1 uppercase tracking-[0.12em]">// DATA SCIENCE & ML:</span>
                <p className="text-white/[0.64] font-body leading-[1.65] font-normal">Pandas, NumPy, Matplotlib, Seaborn, Scikit-learn, Predictives, NLP Classifiers</p>
              </div>
            </div>
          </div>

          {/* Job Simulations */}
          <div>
            <h3 className="text-[11px] font-mono font-semibold tracking-[0.12em] text-indigo-400 uppercase mb-3 border-b border-white/5 pb-1.5 flex items-center gap-2">
              <Briefcase className="w-4 h-4" /> 04 // Virtual Job Simulations
            </h3>
            <div className="flex flex-col gap-5">
              {[
                {
                  title: "Data Analytics Job Simulation",
                  company: "Deloitte",
                  date: "April 2026",
                  tasks: "Data analysis, Forensic technology, data processing diagnostics."
                },
                {
                  title: "GenAI Powered Data Analytics Job Simulation",
                  company: "TATA",
                  date: "March 2026",
                  tasks: "Exploratory data analysis and risk profiling, predicting delinquency with AI models, data storytelling."
                },
                {
                  title: "Introduction to Software Engineering Job Simulation",
                  company: "Commonwealth Bank",
                  date: "February 2026",
                  tasks: "Created websites, resolved financial cybersecurity cases, stylised web hosts, and drafted hosting proposals."
                }
              ].map((sim) => (
                <div key={sim.title} className="flex justify-between items-start gap-4">
                  <div>
                    <h4 className="text-[15px] md:text-[16px] font-display font-medium text-white/95">
                      {sim.title} — <span className="text-orange-400 font-mono text-[12px] font-medium tracking-wide">{sim.company}</span>
                    </h4>
                    <p className="text-[13px] md:text-[14px] text-white/[0.62] font-body leading-[1.65] mt-1 font-normal">
                      <span className="text-white/40">Tasks Completed:</span> {sim.tasks}
                    </p>
                  </div>
                  <span className="text-[10px] font-mono text-white/30 flex-shrink-0 flex items-center gap-1 mt-1">
                    <Calendar className="w-3.5 h-3.5 text-white/20" />
                    {sim.date}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Featured Projects Summary */}
          <div>
            <h3 className="text-[11px] font-mono font-semibold tracking-[0.12em] text-indigo-400 uppercase mb-3 border-b border-white/5 pb-1.5 flex items-center gap-2">
              <Award className="w-4 h-4" /> 05 // Selected Repositories
            </h3>
            <div className="flex flex-col gap-4">
              {[
                {
                  name: "AstroVision ExoLab AI",
                  desc: "A full-stack astronomy platform combining NASA telemetry APIs, habitability scoring engines, conversational AI assistants, and interactive 3D visualizations."
                },
                {
                  name: "NASA Space Dashboard",
                  desc: "Interactive data visualization dashboard using NASA APIs to display space exploration metrics and celestial coordinates."
                },
                {
                  name: "Bank Customer Churn Prediction",
                  desc: "A machine learning project focused on behavioral customer churn predictions in banking, utilizing predictive models & notebooks."
                }
              ].map((p) => (
                <div key={p.name} className="text-left">
                  <h4 className="text-[14px] md:text-[15px] font-mono font-semibold text-white/90">
                    {p.name}
                  </h4>
                  <p className="text-[13px] md:text-[14px] text-white/[0.62] font-body leading-[1.65] mt-1 font-normal">
                    {p.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </PageShell>
  );
};
