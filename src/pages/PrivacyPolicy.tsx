import React from 'react';
import { LegalPageLayout } from '../components/legal/LegalPageLayout';
import { LegalSection } from '../components/legal/LegalSection';
import { legalPages } from '../data/legalPages';

export const PrivacyPolicy: React.FC = () => {
  const pageData = legalPages.find(p => p.id === 'privacy-policy')!;

  return (
    <LegalPageLayout
      title={pageData.title}
      subtitle="SAHIL.OS // PRIVACY INDEX"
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
export default PrivacyPolicy;
