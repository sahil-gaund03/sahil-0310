export interface LegalSection {
  title: string;
  content: string | string[];
}

export interface LegalPageData {
  id: string;
  title: string;
  route: string;
  description: string;
  lastUpdated: string;
  sections: LegalSection[];
}

export const legalPages: LegalPageData[] = [
  {
    id: "privacy-policy",
    title: "Privacy Policy",
    route: "/privacy-policy",
    description: "Information about how visitor data and contact signals are handled on this portfolio.",
    lastUpdated: "June 06, 2026",
    sections: [
      {
        title: "1. Introduction",
        content: "This Privacy Policy explains how this portfolio website (SAHIL.OS) handles visitor information. The site is committed to maintaining transparency regarding any data collected or transmitted."
      },
      {
        title: "2. Information Collected",
        content: [
          "When visiting this website, certain types of information may be collected or processed:",
          "• Sender Details: Your name, email address, transmission subject, and message payload when submitting the contact form.",
          "• Technical Diagnostics: Basic browser configuration, device classification, screen resolution, and connection logs processed by our hosting infrastructure.",
          "• Interaction Logs: Anonymous interactions with interface controls (such as simulation settings, cycle colors, and page transitions) to keep simulation state in sync."
        ]
      },
      {
        title: "3. How Information Is Used",
        content: [
          "Any information collected is used solely for standard web operations:",
          "• Processing and responding directly to inquiries broadcasted via the contact page.",
          "• Analyzing connection logs to preserve security and detect malicious telemetry inputs.",
          "• Evaluating portfolio interface performance across different viewport dimensions and devices."
        ]
      },
      {
        title: "4. Contact Form Data",
        content: "All communication signals submitted via the contact form are dispatched securely to the owner's recipient mailbox. These records are retained strictly for the purpose of carrying out correspondence and are not cataloged in third-party database tables."
      },
      {
        title: "5. Third-Party Links",
        content: "This portfolio contains node links to external platforms such as GitHub, LinkedIn, specific project hosts, and credential issuing authorities. Since these websites are outside the system domain, visitors are advised to review the respective privacy policies of those external networks."
      },
      {
        title: "6. Analytics",
        content: "No tracking scripts or behavior analytics systems are active on the website at this time. Should telemetry tracking tools be implemented in the future, this policy will be amended to describe the data collection mechanisms."
      },
      {
        title: "7. Cookies",
        content: "The core system does not place cookies on your local system. However, third-party embedded assets (such as Google Fonts or external resource integrations) may deploy tracking cookies standard to their service provision."
      },
      {
        title: "8. Data Sharing",
        content: "Personal information is never leased, sold, or distributed to advertising networks or external data processors."
      },
      {
        title: "9. Data Security",
        content: "Reasonable precautions are enforced to safeguard connection telemetry. However, no data transmission mechanism over the open internet is completely secure, and absolute security cannot be guaranteed."
      },
      {
        title: "10. User Rights",
        content: "You may request the correction or complete deletion of your contact form transmission history at any time by broadcasting a request using the direct communication nodes listed on this website."
      },
      {
        title: "11. Contact Info",
        content: "For inquiries regarding this policy or system telemetry operations, please contact the network operator directly at sahilgaund03@gmail.com."
      },
      {
        title: "12. Updates",
        content: "This policy is subject to updates over time. Revision dates will be incremented in the document metadata."
      }
    ]
  },
  {
    id: "terms-and-conditions",
    title: "Terms and Conditions",
    route: "/terms-and-conditions",
    description: "General rules, conditions of use, and portfolio operation guidelines.",
    lastUpdated: "June 06, 2026",
    sections: [
      {
        title: "1. Acceptance of Terms",
        content: "By accessing this portfolio website, you acknowledge that you have read, understood, and agreed to be bound by these Terms and Conditions."
      },
      {
        title: "2. Purpose of Website",
        content: "This portfolio is a personal showcase designed by Sahil Gaund to display academic achievements, machine learning models, data analytics dashboards, certification indexes, and technical skill matrices to recruiters, collaborators, and visitors."
      },
      {
        title: "3. Content Accuracy",
        content: "While reasonable efforts are made to verify the parameters of all projects, credentials, and text descriptions, the content is provided for informational showcase purposes. The owner assumes no liability for minor typographical errors or out-of-date telemetry references."
      },
      {
        title: "4. Project Information",
        content: "Many projects displayed in the index are learning prototypes, educational scripts, experimental algorithms, or academic submissions. They should be evaluated as demonstrations of engineering progress and are not guaranteed to operate as commercial-grade SaaS applications."
      },
      {
        title: "5. External Links",
        content: "Links directing traffic to GitHub repositories, Credly badges, Forage simulations, or external deployment sandboxes are provided for verification. The owner does not manage these third-party platforms and is not responsible for their availability or content."
      },
      {
        title: "6. Intellectual Property",
        content: "Original code structures, UI layout details, portfolio text, and branding designs remain the property of Sahil Gaund. All third-party logos, trademarked corporation names (such as IBM, AWS, Deloitte, TATA, Commonwealth Bank), open-source modules, and reference materials are the property of their respective owners."
      },
      {
        title: "7. Acceptable Use",
        content: "Visitors agree to use the site and its interactive Three.js components responsibly. Actions intended to overload system operations, deploy script injection payloads via form inputs, scrape data aggressively, or misrepresent the ownership of these credentials are prohibited."
      },
      {
        title: "8. No Guarantee",
        content: "This portfolio is hosted and rendered 'as-is' without warranties of uninterrupted uptime, layout stability, or compatibility with older browser engines."
      },
      {
        title: "9. Changes to Terms",
        content: "These Terms and Conditions may be adjusted or updated periodically to reflect changes in project scope or legal standard compliance."
      },
      {
        title: "10. Contact",
        content: "For questions about usage boundaries or terms, submit a signal via the communication node: sahilgaund03@gmail.com."
      }
    ]
  },
  {
    id: "disclaimer",
    title: "Disclaimer",
    route: "/disclaimer",
    description: "System disclaimers regarding model outputs, project limits, and certifications.",
    lastUpdated: "June 06, 2026",
    sections: [
      {
        title: "1. Portfolio Purpose",
        content: "This website serves strictly as a personal engineering portfolio, learning chronicle, and academic showcase. It is not an enterprise operational portal."
      },
      {
        title: "2. No Professional Advice",
        content: "All source files, machine learning prediction models, and analytics summaries presented in the archive (including medicalTransitions, ScamShield, and Smart Loan Default systems) are intended as academic case studies. They do not constitute financial, medical, cybersecurity, or legal advice."
      },
      {
        title: "3. Project Accuracy",
        content: "Any prediction outputs, trend charts, risk classifications, or simulation telemetry generated by these portfolio repositories are based on training datasets and should not be used as inputs for active operational environments or professional decision-making."
      },
      {
        title: "4. External Links Disclaimer",
        content: "External resources are linked solely for reference and verification. The portfolio operator does not endorse, curate, or assume liability for external information."
      },
      {
        title: "5. Credentials and Achievements",
        content: "Certifications, academic accomplishments, and virtual simulations are displayed accurately based on official completion documents. Verifiable links are provided where available to confirm credentials directly on issuer sites."
      },
      {
        title: "6. Limitation of Liability",
        content: "Under no circumstances shall the developer of this site be held liable for any direct, indirect, incidental, or consequential damages resulting from the use or inability to use the information, files, or scripts presented on this platform."
      }
    ]
  },
  {
    id: "cookie-policy",
    title: "Cookie Policy",
    route: "/cookie-policy",
    description: "Details regarding cookie usage, local storage tokens, and third-party embeds.",
    lastUpdated: "June 06, 2026",
    sections: [
      {
        title: "1. What Are Cookies",
        content: "Cookies are small text structures dispatched by a host domain and stored locally in browser directory files. They allow systems to remember preferences and track analytics."
      },
      {
        title: "2. Cookies Used by This Website",
        content: "The core portfolio website (SAHIL.OS) does not configure or save proprietary cookies on your browser. All session preferences (like simulation canvas modes) are handled dynamically in client memory state."
      },
      {
        title: "3. Third-Party Cookies",
        content: "Embedded assets, font loaders (like Google Fonts), video links, or external verification portals may set standard cookies to authenticate users, prevent fraud, or gather CDN performance diagnostics."
      },
      {
        title: "4. Analytics Cookies",
        content: "If analytics integrations are activated in future builds, they will use analytics cookies to aggregate metrics such as traffic paths, session length, and button triggers."
      },
      {
        title: "5. Managing Cookies",
        content: "Visitors can review, restrict, or wipe stored cookies at any time by adjusting their browser's security preferences or privacy controls."
      },
      {
        title: "6. Updates",
        content: "This Cookie Policy will be revised if local browser storage mechanisms or embedded telemetry tools are modified."
      }
    ]
  },
  {
    id: "license",
    title: "License / Usage Policy",
    route: "/license",
    description: "License terms for site files, templates, and individual projects.",
    lastUpdated: "June 06, 2026",
    sections: [
      {
        title: "1. Website Content",
        content: "All original texts, descriptive case studies, achievements databases, resume structures, custom CSS variables, and layout elements on this portfolio website are the intellectual property of Sahil Gaund and may not be copied or rehosted for commercial portfolios."
      },
      {
        title: "2. Code and Projects",
        content: "The repositories indexed on this website are hosted on GitHub and are subject to their own distinct license conditions (such as MIT, Apache 2.0, or General Public Licenses). Visitors are advised to inspect the LICENSE file within each GitHub repository before utilizing, distributing, or modifying code blocks."
      },
      {
        title: "3. Third-Party Libraries",
        content: "This site integrates open-source packages including React, Vite, TypeScript, Tailwind CSS, Framer Motion, Three.js, and Lucide React. These integrations comply with their respective open-source licenses provided by their respective maintainers."
      },
      {
        title: "4. Design References",
        content: "The visual design and HUD layouts are custom implementations built to look futuristic, mature, and clean. Visual structures may draw inspiration from industrial, premium SaaS, and system architecture blueprints."
      },
      {
        title: "5. Restrictions",
        content: "Visitors are strictly prohibited from copying Sahil Gaund's personal identifiers, education archives, or certification badges to represent them as their own credentials on external sites."
      },
      {
        title: "6. Permission",
        content: "For questions about re-using portfolio elements, collaborative research, or engineering inquiries, please contact the developer via email."
      }
    ]
  },
  {
    id: "credits",
    title: "Credits and Attributions",
    route: "/credits",
    description: "Credits for libraries, fonts, icons, frameworks, and credential platforms.",
    lastUpdated: "June 06, 2026",
    sections: [
      {
        title: "Open-Source Technologies",
        content: [
          "• React: The core declarative UI framework.",
          "• TypeScript: Type-safe system programming layer.",
          "• Vite: Next-generation fast frontend tooling build tool.",
          "• Tailwind CSS: Utility styling system for UI layouts.",
          "• Three.js: WebGL canvas library powering the holographic particle background.",
          "• Framer Motion: Fluid layout transformations and page transition physics.",
          "• Lucide React: Clean, vector-based interface icons."
        ]
      },
      {
        title: "Typography & Assets",
        content: [
          "• Google Fonts: Inter Display font (used for display, titles, and headers).",
          "• JetBrains Mono: Clean monospace technical typography (used for small HUD metadata labels, status readouts, stats, and telemetry metrics).",
          "• Space-Tech Data: Inspired by NASA Open API guidelines and orbital telemetry panels."
        ]
      },
      {
        title: "Credential Issuers & Academic Partners",
        content: [
          "• IBM SkillsBuild & Cognitive Class: Verified AI, ML, Data Science, and Cloud infrastructure modules.",
          "• AWS: Foundational cloud computing and hosting references.",
          "• Google Cloud: Generative AI, cloud infrastructure, and data analytics modules.",
          "• Simplilearn, HP LIFE, and LinkedIn Learning: Professional skill development courses.",
          "• Forage: Hosting virtual job simulation programs.",
          "• Deloitte, TATA, and Commonwealth Bank: Sponsoring virtual job simulation tasks in Data Analytics, GenAI, and Software Engineering."
        ]
      },
      {
        title: "Attribution Note",
        content: "All company names, corporate logos, platform titles, and verified trademarks belong strictly to their respective corporate owners and are utilized in this portfolio solely for credential validation and credit disclosure."
      }
    ]
  }
];
