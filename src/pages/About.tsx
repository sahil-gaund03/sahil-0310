import React from 'react';
import { PageShell } from '../components/layout/PageShell';
import { SectionHeader } from '../components/ui/SectionHeader';
import { GlassCard } from '../components/ui/GlassCard';
import { Cpu, BarChart2, Code, Rocket, Shield, Layout, Target, BookOpen, Search, Briefcase } from 'lucide-react';

export const About: React.FC = () => {
  const careerFocus = [
    {
      title: "AI/ML Engineering",
      desc: "Developing and deploying predictive models, classification systems, and machine learning pipelines using Python and Scikit-learn.",
      icon: <Cpu className="w-5 h-5 text-indigo-400" />
    },
    {
      title: "Data Analytics",
      desc: "Extracting actionable insights from complex datasets via statistical testing, data cleaning, exploratory analysis, and data storytelling.",
      icon: <BarChart2 className="w-5 h-5 text-cyan-400" />
    },
    {
      title: "Python Development",
      desc: "Writing modular backend scripts, algorithm implementations from scratch, APIs, and automation routines in clean Python syntax.",
      icon: <Code className="w-5 h-5 text-pink-400" />
    },
    {
      title: "Space-Tech Projects",
      desc: "Integrating orbital mechanics and astronomy datasets with NASA telemetry APIs, creating 3D visuals and habitability scoring systems.",
      icon: <Rocket className="w-5 h-5 text-teal-400" />
    },
    {
      title: "NLP / Security Projects",
      desc: "Building natural language processing classifiers for spam detection and anomaly engines like ScamShield to filter fraud patterns.",
      icon: <Shield className="w-5 h-5 text-rose-400" />
    },
    {
      title: "Dashboard Development",
      desc: "Structuring responsive interfaces, data visualization readouts, and interactive web elements that serve analytics models.",
      icon: <Layout className="w-5 h-5 text-orange-400" />
    }
  ];

  const timelineItems = [
    {
      title: "B.Sc. IT Student",
      desc: "Acquiring structural database skills, computer science fundamentals, and basic software engineering patterns.",
      icon: <BookOpen className="w-4 h-4 text-pink-400" />
    },
    {
      title: "Core Programming & Data Science",
      desc: "Mastering Python scripting and standard analysis libraries like Pandas, NumPy, Matplotlib, and Seaborn.",
      icon: <Code className="w-4 h-4 text-indigo-400" />
    },
    {
      title: "Machine Learning Implementation",
      desc: "Building customer churn prediction classifiers, spam filters, and financial risk default calculators from scratch.",
      icon: <Cpu className="w-4 h-4 text-cyan-400" />
    },
    {
      title: "Credential Archive Verification",
      desc: "Earning verified badges from IBM SkillsBuild, Cognitive Class, AWS foundations, and Google Cloud generatives.",
      icon: <Target className="w-4 h-4 text-emerald-400" />
    },
    {
      title: "Seeking Internship Opportunities",
      desc: "Actively looking for AI/ML, Data Science, or Python Developer internships to solve real industrial product challenges.",
      icon: <Briefcase className="w-4 h-4 text-orange-400" />
    }
  ];

  return (
    <PageShell>
      <SectionHeader 
        title="About Sahil Gaund" 
        subtitle="SAHIL.OS // PROFILE INDEX" 
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* Left 2 Columns: Main Info and Focus */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          {/* Profile Card */}
          <GlassCard glow glowColor="rgba(129, 140, 248, 0.08)">
            <h3 className="text-[11px] font-mono font-semibold tracking-[0.12em] text-white/[0.42] mb-4 uppercase">
              // PROFILE SUMMARY
            </h3>
            <p className="text-[16px] text-white/[0.64] font-body leading-[1.65] tracking-normal font-normal">
              Sahil Gaund is a B.Sc. IT student focused on AI/ML, Data Analytics, Python, Machine Learning, Data Visualization, and futuristic AI-powered web projects. He builds real-world projects using Python, machine learning models, dashboards, APIs, and modern frontend design. He is passionate about combining computer science theory with practical implementations.
            </p>
          </GlassCard>

          {/* Mission & Vision */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <GlassCard hoverEffect={false}>
              <h4 className="text-[11px] font-mono font-semibold tracking-[0.12em] text-indigo-400 uppercase mb-2 flex items-center gap-2">
                <Target className="w-4 h-4" /> Core Mission
              </h4>
              <p className="text-[16px] text-white/[0.64] font-body leading-[1.65] tracking-normal font-normal">
                To translate complex raw telemetry data into intuitive, predictive models and visually engaging interfaces that expand human analytics capabilities.
              </p>
            </GlassCard>
            
            <GlassCard hoverEffect={false}>
              <h4 className="text-[11px] font-mono font-semibold tracking-[0.12em] text-cyan-400 uppercase mb-2 flex items-center gap-2">
                <Search className="w-4 h-4" /> Focus Objective
              </h4>
              <p className="text-[16px] text-white/[0.64] font-body leading-[1.65] tracking-normal font-normal">
                Applying rigorous scientific data cleaning, statistical modeling, and NLP classifiers to solve real financial risk, space, and security needs.
              </p>
            </GlassCard>
          </div>

          {/* Career Focus Cards */}
          <div>
            <h3 className="text-[11px] font-mono font-semibold tracking-[0.12em] text-white/[0.42] mb-6 uppercase">
              // CORE FOCUS AREAS
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {careerFocus.map((focus) => (
                <GlassCard key={focus.title} className="flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                      {focus.icon}
                    </div>
                    <h4 className="text-[16px] md:text-[18px] font-display font-medium tracking-[-0.025em] leading-[1.15] text-white/90 uppercase">{focus.title}</h4>
                  </div>
                  <p className="text-[16px] text-white/[0.64] font-body leading-[1.65] tracking-normal font-normal">{focus.desc}</p>
                </GlassCard>
              ))}
            </div>
          </div>
        </div>

        {/* Right 1 Column: Timeline */}
        <div className="flex flex-col gap-6">
          <GlassCard glow glowColor="rgba(45, 212, 191, 0.08)" className="p-6">
            <h3 className="text-[11px] font-mono font-semibold tracking-[0.12em] text-white/[0.42] mb-6 uppercase">
              // LEARNING TIMELINE
            </h3>
            
            <div className="relative pl-6 border-l border-white/10 flex flex-col gap-8 text-left">
              {timelineItems.map((item, i) => (
                <div key={item.title} className="relative">
                  {/* Timeline bullet */}
                  <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-[#030305] border border-white/20 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 shadow-[0_0_8px_#818cf8]" />
                  </div>
                  
                  <span className="text-[10px] font-mono font-semibold text-indigo-400 tracking-[0.12em] uppercase block mb-1">
                    PHASE 0{i + 1}
                  </span>
                  <h4 className="text-[15px] md:text-[16px] font-display font-medium tracking-[-0.025em] leading-[1.15] text-white/90 uppercase mb-1">
                    {item.title}
                  </h4>
                  <p className="text-[14px] md:text-[15px] text-white/[0.64] font-body leading-[1.65] tracking-normal font-normal">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

      </div>
    </PageShell>
  );
};
