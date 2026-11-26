import Image from 'next/image';
import Link from 'next/link';
import { PROPOSAL_META } from '../data/proposal.data';

export function ProposalFooter() {
  return (
    <footer className="border-t border-white/10 bg-brand-gray-900 py-10 text-white/70 print:hidden">
      <div className="container-page flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <Image
              src="/images/brand/unyx-logo.png"
              alt="UNYX Solutions"
              width={1401}
              height={1401}
              className="h-12 w-12 rounded-full ring-1 ring-white/15"
            />
            <p className="text-sm font-black uppercase tracking-[0.22em] text-accent">
              {PROPOSAL_META.provider}
            </p>
          </div>
          <p className="max-w-xl text-sm leading-relaxed">
            Propuesta preliminar para {PROPOSAL_META.client} · {PROPOSAL_META.version} ·{' '}
            {PROPOSAL_META.period}. Documento no indexado, preparado para revisión del cliente.
          </p>
        </div>

        <div className="flex flex-col gap-2 text-sm md:items-end">
          <a
            href="#contenido"
            className="font-semibold text-white transition-colors hover:text-accent"
          >
            Volver al inicio de la propuesta
          </a>
          <Link href="/" className="text-white/60 transition-colors hover:text-white">
            Ver el sitio Dr. Pet
          </Link>
        </div>
      </div>
    </footer>
  );
}
