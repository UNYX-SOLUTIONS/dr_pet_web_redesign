import type { Metadata } from 'next';
import { ProposalBenefits } from '@/features/proposal/components/ProposalBenefits';
import { ProposalConditions } from '@/features/proposal/components/ProposalConditions';
import { ProposalEstimator } from '@/features/proposal/components/ProposalEstimator';
import { ProposalFinalCta } from '@/features/proposal/components/ProposalFinalCta';
import { ProposalHero } from '@/features/proposal/components/ProposalHero';
import { ProposalIntegrations } from '@/features/proposal/components/ProposalIntegrations';
import { ProposalRoadmap } from '@/features/proposal/components/ProposalRoadmap';
import { SolutionExplorer } from '@/features/proposal/components/SolutionExplorer';

export const metadata: Metadata = {
  title: 'Propuesta de soluciones digitales',
  description:
    'Propuesta de UNYX Solutions para Dr. Pet: asesor virtual, CRM omnicanal, web y Smart Lobby integrados a VetPraxis.',
  robots: {
    index: false,
    follow: false,
  },
  alternates: {
    canonical: '/propuesta',
  },
};

export default function ProposalPage() {
  return (
    <>
      <ProposalHero />
      <SolutionExplorer />
      <ProposalBenefits />
      <ProposalEstimator />
      <ProposalIntegrations />
      <ProposalRoadmap />
      <ProposalConditions />
      <ProposalFinalCta />
    </>
  );
}
