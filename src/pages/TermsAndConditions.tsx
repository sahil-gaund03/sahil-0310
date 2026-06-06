import React from 'react';
import { LegalPageLayout } from '../components/legal/LegalPageLayout';
import { LegalSection } from '../components/legal/LegalSection';
import { legalPages } from '../data/legalPages';

export const TermsAndConditions: React.FC = () => {
  const pageData = legalPages.find(p => p.id === 'terms-and-conditions')!;

  return (
    <LegalPageLayout
      title={pageData.title}
      subtitle="SAHIL.OS // CONDITIONS AGREEMENT"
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
export default TermsAndConditions;
