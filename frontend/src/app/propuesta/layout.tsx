import { ProposalHeader } from '@/features/proposal/components/ProposalHeader';
import { ProposalFooter } from '@/features/proposal/components/ProposalFooter';

export default function ProposalLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-white">
      <ProposalHeader />
      <main id="contenido" className="flex-1">
        {children}
      </main>
      <ProposalFooter />
    </div>
  );
}
