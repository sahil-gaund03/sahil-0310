import React, { useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, Terminal, Radio } from 'lucide-react';
import { StatusBadge } from '../ui/StatusBadge';
import { motion } from 'framer-motion';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const links = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Projects', path: '/projects' },
    { name: 'Skills', path: '/skills' },
    { name: 'Certifications', path: '/certifications' },
    { name: 'GitHub', path: '/github' },
    { name: 'Resume', path: '/resume' },
    { name: 'Achievements', path: '/achievements' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-40 p-4 md:p-6 pointer-events-none">
      <div className="max-w-7xl mx-auto flex flex-row justify-between items-center bg-[#050507]/72 backdrop-blur-[24px] border border-white/[0.08] h-16 px-6 rounded-2xl pointer-events-auto shadow-2xl shadow-black/50 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]">
        
        {/* Left Side: System Branding */}
        <Link to="/" className="flex items-center gap-2.5 group pointer-events-auto">
          <Terminal className="w-4 h-4 text-[#818cf8] group-hover:rotate-12 transition-transform duration-300" />
          <div className="flex flex-col text-left">
            <h1 className="text-[15px] font-display font-semibold tracking-[-0.02em] text-white uppercase leading-none">
              SAHIL<span className="text-[#818cf8]">.OS</span>
            </h1>
            <span className="text-[8px] md:text-[9px] font-mono font-medium text-white/35 tracking-[0.14em] uppercase flex items-center gap-1 leading-none mt-1">
              <Radio className="w-2 h-2 text-emerald-500 animate-pulse" />
              AI SYSTEM ONLINE
            </span>
          </div>
        </Link>

        {/* Center/Right: Desktop Links */}
        <div className="hidden lg:flex items-center gap-1">
          {links.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) => 
                  `px-3 py-1.5 rounded-lg text-[12px] font-display transition-all duration-300 relative ${
                    isActive 
                      ? 'font-semibold text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.35)] tracking-[0.035em] uppercase' 
                      : 'font-medium text-white/[0.58] hover:text-white hover:bg-white/[0.03] hover:drop-shadow-[0_0_6px_rgba(255,255,255,0.2)] tracking-[0.035em] uppercase'
                  }`
                }
              >
                {link.name}
                {isActive && (
                  <motion.span
                    layoutId="activeUnderline"
                    className="absolute bottom-[-4px] left-1.5 right-1.5 h-[1.5px] bg-gradient-to-r from-indigo-500 via-cyan-400 to-indigo-500 shadow-[0_0_8px_rgba(129,140,248,0.8),_0_0_3px_rgba(34,211,238,0.6)] rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </NavLink>
            );
          })}
        </div>

        {/* Right side status (Desktop) */}
        <div className="hidden xl:block">
          <StatusBadge label="SAHIL GAUND" statusText="AI / ML Engineer" dotColor="emerald" />
        </div>

        {/* Mobile menu button */}
        <div className="lg:hidden pointer-events-auto">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-white/60 hover:text-white transition-colors"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div className="mt-2 lg:hidden bg-[#050507]/85 backdrop-blur-2xl border border-white/[0.08] p-4 rounded-2xl flex flex-col gap-2 pointer-events-auto shadow-2xl animate-fade-in">
          {links.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`px-4 py-3 rounded-xl text-[12px] font-display uppercase transition-all flex justify-between items-center ${
                  isActive 
                    ? 'bg-white/[0.05] border border-white/[0.08] text-white font-semibold tracking-[0.035em] shadow-[inset_0_1px_1px_rgba(255,255,255,0.05),_0_0_15px_rgba(129,140,248,0.1)]' 
                    : 'text-white/60 hover:text-white hover:bg-white/5 font-medium tracking-[0.035em]'
                }`}
              >
                <span>{link.name}</span>
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-indigo-400 to-cyan-400 shadow-[0_0_8px_rgba(129,140,248,0.8)] animate-pulse" />
                )}
              </Link>
            );
          })}
          
          <div className="border-t border-white/5 pt-3 mt-1 flex justify-center">
            <StatusBadge label="Sahil Gaund" statusText="AI / ML Engineer" dotColor="emerald" />
          </div>
        </div>
      )}
    </nav>
  );
};
