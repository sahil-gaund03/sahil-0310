import React from 'react';
import { LegalPageLayout } from '../components/legal/LegalPageLayout';
import { LegalSection } from '../components/legal/LegalSection';
import { legalPages } from '../data/legalPages';

export const CookiePolicy: React.FC = () => {
  const pageData = legalPages.find(p => p.id === 'cookie-policy')!;

  return (
    <LegalPageLayout
      title={pageData.title}
      subtitle="SAHIL.OS // COOKIE TELEMETRY"
      lastUpdated={pageData.lastUpdated}
    >
      {pageData.sections.map((section, idx) => (
        <LegalSection
          key={idx}
          title={section.title}
          content={section.content}
        />
      ))}
    </LegalPageLayout>
  );
};
export default CookiePolicy;
