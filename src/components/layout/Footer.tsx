import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Linkedin, Cpu } from 'lucide-react';
import { links } from '../../data/links';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full z-20 border-t border-white/5 py-8 px-6 bg-black/35 backdrop-blur-md relative select-none">
      <div className="max-w-7xl mx-auto flex flex-col gap-6">
        
        {/* Main Row */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Left: Branding & Tech Info */}
          <div className="flex items-center gap-3">
            <Cpu className="w-4 h-4 text-white/30 animate-pulse" />
            <div className="flex flex-col text-left">
              <span className="text-[10px] font-mono text-white/45 tracking-widest uppercase">
                SAHIL.OS // SYSTEM STATUS
              </span>
              <span className="text-[9px] font-mono text-white/20">
                BUILD: R-2026.06.06 // OPTIMIZED FOR RECRUITERS
              </span>
            </div>
          </div>

          {/* Center: Copyright */}
          <div className="text-[10px] font-mono text-white/40 tracking-wider text-center">
            © {new Date().getFullYear()} Sahil Gaund. Built with AI, Data & Code.
          </div>

          {/* Right: Social Links */}
          <div className="flex items-center gap-4">
            <a
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-lg border border-white/5 bg-white/5 flex items-center justify-center text-white/50 hover:text-white hover:border-white/10 hover:bg-white/10 transition-all duration-300"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-lg border border-white/5 bg-white/5 flex items-center justify-center text-white/50 hover:text-white hover:border-white/10 hover:bg-white/10 transition-all duration-300"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-white/5" />

        {/* Legal Row */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-[9.5px] font-mono text-white/35">
          <div className="flex flex-wrap justify-center sm:justify-start gap-x-5 gap-y-2 uppercase tracking-wider">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms-and-conditions" className="hover:text-white transition-colors">Terms & Conditions</Link>
            <Link to="/disclaimer" className="hover:text-white transition-colors">Disclaimer</Link>
            <Link to="/cookie-policy" className="hover:text-white transition-colors">Cookie Policy</Link>
            <Link to="/license" className="hover:text-white transition-colors">License</Link>
            <Link to="/credits" className="hover:text-white transition-colors">Credits</Link>
            <Link to="/legal" className="text-[#818cf8] hover:text-indigo-300 transition-colors font-semibold">Legal Hub</Link>
          </div>
          <span className="text-white/20 select-none">
            SECURE TERMINAL CONSOLE ACTIVE
          </span>
        </div>

      </div>
    </footer>
  );
};
