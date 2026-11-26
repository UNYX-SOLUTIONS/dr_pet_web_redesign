import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const SECTIONS = [
  { href: '#soluciones', label: 'Soluciones' },
  { href: '#beneficios', label: 'Beneficios' },
  { href: '#cotizador', label: 'Cotizador' },
  { href: '#integraciones', label: 'VetPraxis' },
  { href: '#ruta', label: 'Ruta' },
  { href: '#condiciones', label: 'Condiciones' },
];

export function ProposalHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-brand-blue-900/95 text-white backdrop-blur-md print:hidden">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/propuesta" className="flex items-center gap-3" aria-label="Propuesta UNYX">
          <Image
            src="/images/brand/unyx-logo.png"
            alt="UNYX Solutions"
            width={1401}
            height={1401}
            priority
            className="h-10 w-10 rounded-full ring-1 ring-white/15"
          />
          <span className="hidden flex-col leading-none sm:flex">
            <span className="text-sm font-black tracking-[0.18em] text-white">UNYX</span>
            <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-white/45">
              Solutions
            </span>
          </span>
          <span className="h-5 w-px bg-white/25" aria-hidden="true" />
          <span className="text-sm font-semibold text-white/80">Dr. Pet</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Secciones de la propuesta">
          {SECTIONS.map((section) => (
            <a
              key={section.href}
              href={section.href}
              className="rounded-full px-3 py-2 text-sm font-semibold text-white/70 transition-colors hover:bg-white/10 hover:text-white"
            >
              {section.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button variant="accent" size="sm" asChild>
            <a href="#cotizador">Armar paquete</a>
          </Button>
          <Button variant="inverse" size="sm" asChild className="hidden sm:inline-flex">
            <Link href="/">
              Sitio
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>

      <nav
        className="container-page flex gap-1 overflow-x-auto pb-3 lg:hidden"
        aria-label="Secciones de la propuesta en móvil"
      >
        {SECTIONS.map((section) => (
          <a
            key={section.href}
            href={section.href}
            className="shrink-0 rounded-full border border-white/10 px-3 py-1.5 text-xs font-semibold text-white/75 transition-colors hover:bg-white/10 hover:text-white"
          >
            {section.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
