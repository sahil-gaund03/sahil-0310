import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

// Layout
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { ParticleBackground } from './components/three/ParticleBackground';

// Pages
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Projects } from './pages/Projects';
import { Skills } from './pages/Skills';
import { Certifications } from './pages/Certifications';
import { GitHub } from './pages/GitHub';
import { Resume } from './pages/Resume';
import { Achievements } from './pages/Achievements';
import { Contact } from './pages/Contact';

// Legal Pages
import { Legal } from './pages/Legal';
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { TermsAndConditions } from './pages/TermsAndConditions';
import { Disclaimer } from './pages/Disclaimer';
import { CookiePolicy } from './pages/CookiePolicy';
import { License } from './pages/License';
import { Credits } from './pages/Credits';

export const App: React.FC = () => {
  const location = useLocation();

  return (
    <div className="relative min-h-screen text-white overflow-x-hidden select-none bg-[#030305] font-sans flex flex-col">
      
      {/* Three.js Interactive Particle Background (Persistent across pages) */}
      <ParticleBackground />

      {/* Global Sci-Fi Aesthetic Overlays */}
      <div className="scanlines pointer-events-none fixed inset-0 z-40 opacity-[0.16] md:opacity-30 mix-blend-overlay"></div>
      <div className="vignette pointer-events-none fixed inset-0 z-45 opacity-65 md:opacity-100"></div>

      {/* Navigation (Persistent) */}
      <Navbar />

      {/* Page Routing with Framer Motion transitions */}
      <div className="flex-grow flex flex-col z-10">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/certifications" element={<Certifications />} />
            <Route path="/github" element={<GitHub />} />
            <Route path="/resume" element={<Resume />} />
            <Route path="/achievements" element={<Achievements />} />
            <Route path="/contact" element={<Contact />} />
            
            {/* Legal Routes */}
            <Route path="/legal" element={<Legal />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
            <Route path="/disclaimer" element={<Disclaimer />} />
            <Route path="/cookie-policy" element={<CookiePolicy />} />
            <Route path="/license" element={<License />} />
            <Route path="/credits" element={<Credits />} />
          </Routes>
        </AnimatePresence>
      </div>

      {/* Footer (Persistent) */}
      <Footer />
    </div>
  );
};
export default App;
