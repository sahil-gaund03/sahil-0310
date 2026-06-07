import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Linkedin } from 'lucide-react';
import { links } from '../data/links';
import { PageShell } from '../components/layout/PageShell';

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const [simName, setSimName] = useState('NEBULA CLOUD');
  const [activeMode, setActiveMode] = useState(0);
  const [mobileControlsOpen, setMobileControlsOpen] = useState(false);

  // Sync React states with window operations if they are called
  useEffect(() => {
    const modeTimer = setInterval(() => {
      const simModeEl = document.getElementById('sim-mode');
      if (simModeEl && simModeEl.innerText !== simName) {
        setSimName(simModeEl.innerText);
      }
    }, 200);

    return () => clearInterval(modeTimer);
  }, [simName]);

  const handleModeChange = (idx: number) => {
    setActiveMode(idx);
    if ((window as any).setMode) {
      (window as any).setMode(idx);
    }
    const names = ['NEBULA CLOUD', 'QUANTUM TORUS', 'CYBER LATTICE', 'WARP VORTEX'];
    setSimName(names[idx]);
  };

  const handleCycleColor = (idx: number) => {
    if ((window as any).cycleColor) {
      (window as any).cycleColor(idx);
    }
  };

  return (
    <PageShell className="min-h-[100vh] min-h-[100dvh] flex flex-col justify-center pt-24 pb-[180px] md:pb-[160px]">
      
      {/* Main Hero Container */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center max-w-5xl mx-auto px-4 my-auto select-none">
        
        {/* Decorative Top Pill */}
        <div className="mb-6 flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 px-3.5 py-1.5 rounded-full backdrop-blur-md animate-pulse">
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
          <span className="text-[10px] font-mono text-indigo-300 tracking-[0.14em] uppercase">
            AI PORTFOLIO INTERFACE ACTIVE
          </span>
        </div>

        {/* Heading */}
        <h1 className="text-[clamp(38px,11vw,52px)] sm:text-[clamp(52px,7vw,70px)] md:text-[clamp(64px,7vw,92px)] font-display font-medium tracking-[-0.045em] leading-[1.04] text-transparent bg-clip-text bg-gradient-to-b from-white via-white/95 to-white/40 pb-2">
          Building Intelligent Systems<br className="hidden md:block" /> with Data, AI & Space-Tech
        </h1>
        
        {/* Subtitle */}
        <p className="mt-6 text-[clamp(15px,1.4vw,18px)] text-white/[0.68] max-w-[760px] font-body font-normal leading-[1.65] tracking-normal px-4">
          I’m Sahil Gaund, an AI/ML and Data Analytics learner building real-world machine learning systems, analytics dashboards, and futuristic AI-powered web experiences.
        </p>

        {/* CTA Actions */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto px-6">
          <button 
            onClick={() => navigate('/projects')}
            className="group relative w-full sm:w-auto px-8 py-3.5 rounded-full bg-white text-black hover:bg-white/90 transition-all duration-300 flex items-center justify-center gap-2.5 overflow-hidden shadow-lg"
          >
            <span className="text-sm font-medium">View Projects</span>
            <ArrowRight className="w-4 h-4 text-black/70 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button 
            onClick={() => navigate('/certifications')}
            className="group relative w-full sm:w-auto px-8 py-3.5 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 flex items-center justify-center gap-2.5 overflow-hidden shadow-lg"
          >
            <span className="text-sm font-medium text-white/90">View Credentials</span>
          </button>
          
          <a
            href={links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-3.5 rounded-full border border-orange-500/40 text-white/80 hover:text-white hover:bg-orange-500/5 hover:border-orange-500/70 transition-all duration-300 text-sm font-medium flex items-center justify-center gap-2 shadow-[0_0_15px_-5px_rgba(249,115,22,0.15)]"
          >
            <span>Connect on LinkedIn</span>
            <Linkedin className="w-4 h-4 text-white/70" />
          </a>
        </div>
      </div>

      {/* BOTTOM HUD OVERLAYS */}
      <div className="absolute bottom-6 left-6 right-6 z-20 flex flex-col md:flex-row justify-between items-stretch md:items-end gap-6 pointer-events-none select-none">
        
        {/* Left Side: Stats Readout (Desktop only) */}
        <div className="hidden md:flex flex-col gap-2 pointer-events-auto">
          <div className="sci-panel p-4 rounded-xl border border-white/5 w-64 backdrop-blur-xl flex flex-col gap-2 bg-black/45">
            <div className="flex items-center gap-2 mb-1 border-b border-white/5 pb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
              <span className="text-[10px] font-mono tracking-[0.12em] font-semibold text-white/50 uppercase">HUD STATS READOUT</span>
            </div>
            <div className="flex flex-col gap-1.5 text-[10px] font-mono tracking-[0.12em] text-white/70">
              <div className="flex justify-between"><span className="text-white/35">SIM MODE:</span> <span id="sim-mode" className="text-[#818cf8] font-semibold">{simName}</span></div>
              <div className="flex justify-between"><span className="text-white/35">CERTIFICATES:</span> <span>27 VERIFIED</span></div>
              <div className="flex justify-between"><span className="text-white/35">GITHUB NODES:</span> <span>20+ ACTIVE</span></div>
              <div className="flex justify-between"><span className="text-white/35">CORE FIELDS:</span> <span>AI/ML + DATA</span></div>
              <div className="flex justify-between"><span className="text-white/35">TECH STACK:</span> <span>PY | ML | VIZ</span></div>
            </div>
          </div>
        </div>

        {/* Center: Mode Selectors (Desktop/Tablet) */}
        <div className="hidden md:block pointer-events-auto z-10">
          <div className="sci-panel p-3 rounded-xl backdrop-blur-xl border border-white/5 bg-black/45 w-72">
            <div className="flex items-center gap-2 mb-2.5 px-1">
              <span className="w-1 h-1 rounded-full bg-[#818cf8]" />
              <span className="text-[10px] font-mono tracking-[0.12em] uppercase font-semibold text-white/50">Simulation</span>
            </div>
            
            <div className="grid grid-cols-2 gap-1.5">
              {[
                { name: 'Nebula', key: '01' },
                { name: 'Torus', key: '02' },
                { name: 'Lattice', key: '03' },
                { name: 'Vortex', key: '04' }
              ].map((mode, i) => (
                <button 
                  key={mode.name}
                  onClick={() => handleModeChange(i)} 
                  className={`relative flex items-center justify-between px-2.5 py-1.5 rounded-lg transition-all border text-left ${
                    activeMode === i 
                      ? 'bg-white/5 border-indigo-500/30 shadow-[0_0_10px_rgba(129,140,248,0.15)]' 
                      : 'bg-transparent border-transparent hover:bg-white/5 hover:border-white/5'
                  }`}
                >
                  <span className={`text-[10px] font-medium transition-colors ${
                    activeMode === i ? 'text-white' : 'text-white/60'
                  }`}>{mode.name}</span>
                  <span className="text-[9px] font-mono text-white/20">{mode.key}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Colors, Small text & Mobile Control Trigger */}
        <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-end gap-4 pointer-events-auto">
          
          {/* Mobile HUD Controls Toggler */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setMobileControlsOpen(!mobileControlsOpen)}
              className="px-3.5 py-1.5 rounded-full border border-white/10 bg-black/40 backdrop-blur-md text-[10px] font-mono text-white/70 hover:text-white"
            >
              {mobileControlsOpen ? 'CLOSE HUD' : 'HUD CONTROLS'}
            </button>
          </div>

          <div className="flex items-center md:items-end gap-3">
            {/* Palette Switcher */}
            <div className="sci-panel p-1.5 rounded-full flex md:flex-col flex-row gap-2 bg-black/45 border border-white/5">
              <button 
                onClick={() => handleCycleColor(0)} 
                className="w-5.5 h-5.5 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 ring-1 ring-white/10 hover:scale-110 transition-transform duration-300"
                title="Indigo / Teal Mode"
              />
              <button 
                onClick={() => handleCycleColor(1)} 
                className="w-5.5 h-5.5 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-600 ring-1 ring-white/10 hover:scale-110 transition-transform duration-300"
                title="Pink / Blue Mode"
              />
              <button 
                onClick={() => handleCycleColor(2)} 
                className="w-5.5 h-5.5 rounded-full bg-gradient-to-br from-orange-400 to-rose-600 ring-1 ring-white/10 hover:scale-110 transition-transform duration-300"
                title="Orange / Rose Mode"
              />
            </div>
            
            {/* Subtle Right text */}
            <div className="hidden md:block text-[9px] font-mono tracking-[0.14em] text-right text-white/25 leading-tight select-none">
              <p>INTERACTION ENGINE V3.0</p>
              <p className="mt-0.5 font-semibold text-white/35">SAHIL GAUND</p>
            </div>
          </div>

          {/* Tiny text for Mobile/Tablet */}
          <div className="block md:hidden text-[8px] font-mono tracking-[0.12em] text-right text-white/25 leading-tight select-none">
            <p>SAHIL GAUND // V3.0</p>
          </div>
        </div>

      </div>

      {/* Mobile Drawer Overlay */}
      {mobileControlsOpen && (
        <div className="md:hidden fixed inset-x-4 bottom-24 z-30 sci-panel p-4 rounded-xl border border-white/5 bg-black/85 backdrop-blur-2xl flex flex-col gap-4 animate-fade-in pointer-events-auto">
          
          {/* Stats */}
          <div className="flex flex-col gap-1 text-[9px] font-mono tracking-[0.12em] text-white/70 border-b border-white/5 pb-3">
            <div className="flex justify-between"><span className="text-white/35">SIM MODE:</span> <span className="text-[#818cf8] font-semibold">{simName}</span></div>
            <div className="flex justify-between"><span className="text-white/35">CERTIFICATES:</span> <span>27 VERIFIED</span></div>
            <div className="flex justify-between"><span className="text-white/35">GITHUB NODES:</span> <span>20+ ACTIVE</span></div>
          </div>

          {/* Modes */}
          <div className="flex flex-col gap-2">
            <span className="text-[9px] font-mono tracking-[0.12em] uppercase font-semibold text-white/50 text-left">Simulation Mode</span>
            <div className="grid grid-cols-2 gap-1.5">
              {[
                { name: 'Nebula', key: '01' },
                { name: 'Torus', key: '02' },
                { name: 'Lattice', key: '03' },
                { name: 'Vortex', key: '04' }
              ].map((mode, i) => (
                <button 
                  key={mode.name}
                  onClick={() => {
                    handleModeChange(i);
                  }} 
                  className={`relative flex items-center justify-between px-2.5 py-1.5 rounded-lg transition-all border text-left ${
                    activeMode === i 
                      ? 'bg-white/5 border-indigo-500/30 shadow-[0_0_10px_rgba(129,140,248,0.15)]' 
                      : 'bg-transparent border-transparent'
                  }`}
                >
                  <span className="text-[9px] font-medium text-white">{mode.name}</span>
                  <span className="text-[8px] font-mono text-white/20">{mode.key}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

    </PageShell>
  );
};
export default Home;
