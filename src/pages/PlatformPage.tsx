import React from 'react';
import { ProcessTimeline } from '../components/ProcessTimeline';
import { CategoryExplorer } from '../components/CategoryExplorer';
import { LeadershipSection } from '../components/LeadershipSection';
import { FaqAccordion } from '../components/FaqAccordion';
import { ClosingBanner } from '../components/ClosingBanner';

interface PlatformPageProps {
  onOpenDownload: (mode?: 'teen' | 'company') => void;
}

export const PlatformPage: React.FC<PlatformPageProps> = ({ onOpenDownload }) => {
  return (
    <div>
      <ProcessTimeline />
      <CategoryExplorer onSelectGig={() => onOpenDownload('teen')} />
      <LeadershipSection />
      <FaqAccordion />
      <ClosingBanner onOpenDownload={() => onOpenDownload('teen')} />
    </div>
  );
};
