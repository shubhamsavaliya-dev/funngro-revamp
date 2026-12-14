import React from 'react';
import { Hero } from '../components/Hero';
import { ImpactStrip } from '../components/ImpactStrip';
import { BentoGrid } from '../components/BentoGrid';
import { DualAudienceToggle } from '../components/DualAudienceToggle';

interface AboutPageProps {
  onOpenDownload: (mode?: 'teen' | 'company') => void;
  onGoToPlatform: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onOpenDownload,
  onGoToPlatform,
}) => {
  return (
    <div>
      <Hero
        onStartTeen={() => onOpenDownload('teen')}
        onHireTalent={() => onOpenDownload('company')}
      />
      <ImpactStrip />
      <BentoGrid onExplorePlatform={onGoToPlatform} />
      <DualAudienceToggle onAction={(mode) => onOpenDownload(mode)} />
    </div>
  );
};
