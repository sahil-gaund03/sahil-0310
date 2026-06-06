import React from 'react';
import { LegalPageLayout } from '../components/legal/LegalPageLayout';
import { LegalSection } from '../components/legal/LegalSection';
import { legalPages } from '../data/legalPages';

export const Disclaimer: React.FC = () => {
  const pageData = legalPages.find(p => p.id === 'disclaimer')!;

  return (
    <LegalPageLayout
      title={pageData.title}
      subtitle="SAHIL.OS // SYSTEM DISCLAIMER"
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
export default Disclaimer;
