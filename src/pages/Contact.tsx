import React from 'react';
import { PageShell } from '../components/layout/PageShell';
import { SectionHeader } from '../components/ui/SectionHeader';
import { GlassCard } from '../components/ui/GlassCard';
import { ContactForm } from '../components/forms/ContactForm';
import { Github, Linkedin, Mail, FileText } from 'lucide-react';
import { links } from '../data/links';

export const Contact: React.FC = () => {
  const cards = [
    {
      title: "GITHUB REPOS",
      val: "sahil-gaund03",
      url: links.github,
      icon: <Github className="w-5 h-5 text-indigo-400" />
    },
    {
      title: "LINKEDIN NETWORK",
      val: "sahilgaund03",
      url: links.linkedin,
      icon: <Linkedin className="w-5 h-5 text-cyan-400" />
    },
    {
      title: "DIRECT MAIL",
      val: links.email,
      url: `mailto:${links.email}`,
      icon: <Mail className="w-5 h-5 text-pink-400" />
    },
    {
      title: "RESUME FILE",
      val: "Interactive Viewer Active",
      url: "/resume",
      icon: <FileText className="w-5 h-5 text-orange-400" />
    }
  ];

  return (
    <PageShell>
      <SectionHeader 
        title="Let’s Build Intelligent Systems" 
        subtitle="SAHIL.OS // COMMUNICATIONS" 
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* Left Column: Direct Links Cards */}
        <div className="flex flex-col gap-6 lg:col-span-1">
          <h3 className="text-[11px] font-mono font-semibold tracking-[0.12em] text-white/[0.42] uppercase mb-4 select-none text-left">
            // COMMUNICATIONS NODES
          </h3>
          
          {cards.map((c) => (
            <GlassCard key={c.title} className="p-5 flex items-center gap-4 text-left">
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0 shadow-lg">
                {c.icon}
              </div>
              <div className="flex-grow min-w-0">
                <span className="text-[9px] font-mono text-white/35 block tracking-[0.12em] uppercase select-none">
                  {c.title}
                </span>
                {c.url.startsWith('/') ? (
                  <span className="text-[13px] font-mono font-semibold text-white/85 hover:text-[#818cf8] transition-colors cursor-pointer truncate block">
                    {c.val}
                  </span>
                ) : (
                  <a
                    href={c.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[13px] font-mono font-semibold text-white/85 hover:text-[#818cf8] hover:underline transition-colors truncate block"
                  >
                    {c.val}
                  </a>
                )}
              </div>
            </GlassCard>
          ))}
          
          {/* Decorative Security Banner */}
          <GlassCard hoverEffect={false} className="p-4 bg-black/40 text-left">
            <h4 className="text-[10px] font-mono font-semibold tracking-[0.12em] text-indigo-400 uppercase mb-2 flex items-center gap-1.5 select-none">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
              SECURE ENVELOPE PROTOCOL
            </h4>
            <p className="text-[11px] text-white/[0.62] font-body leading-relaxed">
              Transmission is encrypted using local client protocols. No analytical payloads are saved on secondary databases. Exposing external API tokens is bypassed.
            </p>
          </GlassCard>
        </div>

        {/* Right 2 Columns: Message Form */}
        <div className="lg:col-span-2">
          <GlassCard glow glowColor="rgba(129, 140, 248, 0.08)" className="p-6 md:p-8">
            <h3 className="text-[11px] font-mono font-semibold tracking-[0.12em] text-white/[0.42] uppercase mb-6 text-left select-none">
              // BROADCAST NEW SIGNAL
            </h3>
            <ContactForm />
          </GlassCard>
        </div>

      </div>
    </PageShell>
  );
};
