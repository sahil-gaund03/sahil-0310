# Sahil Gaund | AI Nexus Portfolio

A premium, futuristic, recruiter-optimized portfolio website featuring interactive Three.js cosmic shaders, glassmorphism HUD modules, clean Neuform-grade typography hierarchies, and complete legal attributions.

## 🌌 Core Features
- **Holographic Particle Universe**: Interactive WebGL Three.js background canvas with customizable particle shaders (Nebula, Torus, Lattice, Vortex modes).
- **Holographic HUD Controllers**: Live simulations for color cycling, capture diagnostics, and simulated camera/audio feeds.
- **Project & Certification Archives**: Displays 20 completed data analytics/machine learning projects and 27 credentials (including verified IBM SkillsBuild badges and Forage simulations).
- **GitHub command center**: Live terminal shell log simulation showcasing repositories and source directories.
- **Premium typography**: Inter Display headings, Google Sans Flex body, and JetBrains Mono small metadata HUD tags.
- **Legal Compliance Suite**: Fully integrated Privacy Policy, Terms, Disclaimer, Cookie Policy, License, and Attributions Hub.

## 🛠️ Technology Stack
- **Core**: React 18, TypeScript, Vite
- **WebGL Rendering**: Three.js, React Three Fiber (fallback native canvas)
- **Styling & Motion**: Tailwind CSS, Framer Motion, Lucide Icons

## 📂 Pages Index
- **`/` (Home)**: Center hero text, interactive particle shader configuration controller, quick system stats.
- **`/about`**: Profile summary, core focus areas, and learning timeline phases.
- **`/projects`**: Flat repository list filtered by category tags.
- **`/skills`**: Glowing interactive skill category cards.
- **`/certifications`**: Verification portal categorizing main credentials and virtual simulation badges.
- **`/github`**: Telemetry log emulator with link nodes to source folders.
- **`/resume`**: Printable resume layout with direct PDF download integration.
- **`/achievements`**: Milestone timeline representing academic/hackathon accomplishments.
- **`/contact`**: Data signal form validated with length constraints (`maxLength` safeguards) and toast statuses.
- **`/legal`**: Central policy gate linking to all detailed compliance documents.

## 🚀 Installation & Local Development

### 1. Clone & Setup
```bash
# Clone the repository
git clone https://github.com/sahil-gaund03/sahil-os-portfolio.git

# Enter workspace
cd sahil-os-portfolio

# Install packages
npm install
```

### 2. Run dev server
```bash
npm run dev
```
Open `http://localhost:5173` in your web browser.

### 3. Production Build
```bash
# Compile and build production assets
npm run build

# Preview production bundle locally
npm run preview
```

## 🔒 Security & Deployment Notes
- **Vercel Routing**: Configured rewrite rules in `vercel.json` to handle client-side route refreshes correctly.
- **Netlify Routing**: Includes redirections via `public/_redirects`.
- **Form Safeguards**: Implements strict `maxLength` attributes on Name (80), Email (120), Subject (120), and Message (1000) inputs to block buffer overflows.
- **No Secrets**: Zero hardcoded private credentials or API keys exist in the frontend bundle. Future integrations should pull values from `.env.local` using `import.meta.env.VITE_` variables.

## 📄 License & Attribution
Original design elements and branding content belong to Sahil Gaund. Source codes for projects are subject to their respective repository licenses. See `/legal` or [LICENSE](/license) for details.
