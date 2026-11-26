import { ArrowRight, Check, Sparkles } from 'lucide-react';
import {
  ARCHITECTURE_ITEMS,
  INTEGRATION_LAYER_ITEMS,
  PROPOSAL_META,
  TRUST_ITEMS,
} from '../data/proposal.data';

export function ProposalHero() {
  return (
    <section className="relative overflow-hidden bg-brand-blue-900 text-white">
      <div
        className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-brand-blue-500/30 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 top-40 h-[420px] w-[420px] rounded-full bg-accent/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:26px_26px]"
        aria-hidden="true"
      />

      <div className="container-page relative grid gap-12 py-16 lg:grid-cols-12 lg:items-center lg:py-24">
        <div className="lg:col-span-7">
          <div className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-white/80">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            Propuesta comercial · {PROPOSAL_META.version} · {PROPOSAL_META.period}
          </div>

          <h1 className="max-w-3xl text-balance text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Una capa digital para{' '}
            <span className="relative isolate inline-block text-accent">
              cuidar mejor
              <svg
                className="absolute -bottom-2 left-0 -z-10 h-3 w-full text-white/25"
                viewBox="0 0 250 20"
                preserveAspectRatio="none"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M3 14 C 50 4, 150 18, 247 8 C 210 17, 90 20, 3 14 Z" />
              </svg>
            </span>{' '}
            a cada paciente.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75 sm:text-xl">
            Cuatro soluciones modulares de UNYX que se integran a VetPraxis para automatizar la
            atención, ordenar la sala de espera y abrir nuevos canales de contacto y venta.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#soluciones"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-base font-black text-accent-foreground shadow-buttercup transition-all hover:-translate-y-0.5 hover:bg-brand-yellow-hover"
            >
              Explorar soluciones
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </a>
            <a
              href="#cotizador"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-base font-bold text-white transition-colors hover:bg-white/10"
            >
              <Sparkles className="h-5 w-5 text-accent" aria-hidden="true" />
              Armar el paquete
            </a>
          </div>

          <p className="mt-6 text-sm text-white/55">
            Precios referenciales en USD + IVA · Documento preliminar sujeto a validación técnica.
          </p>
        </div>

        <div className="lg:col-span-5">
          <div className="relative rounded-[2rem] border border-white/15 bg-white/[0.06] p-6 shadow-2xl backdrop-blur-sm sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-white/60">
                Arquitectura propuesta
              </h2>
              <span className="rounded-full bg-accent/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-accent">
                Modular
              </span>
            </div>

            <ul className="mt-6 space-y-2.5">
              {ARCHITECTURE_ITEMS.map((item) => {
                const Icon = item.icon;

                return (
                  <li
                    key={item.label}
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-brand-blue-900/60 px-4 py-3"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-bold leading-tight">{item.label}</span>
                      <span className="block text-xs text-white/60">{item.detail}</span>
                    </span>
                    <Check className="ml-auto h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  </li>
                );
              })}
            </ul>

            <div className="mt-6 rounded-2xl border border-dashed border-white/20 p-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/50">
                Capa de integración
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {INTEGRATION_LAYER_ITEMS.map((item) => {
                  const Icon = item.icon;

                  return (
                    <span
                      key={item.label}
                      className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-white/85"
                    >
                      <Icon className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      {item.label} · {item.detail}
                    </span>
                  );
                })}
              </div>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-white/50">
              VetPraxis conserva la historia clínica y la agenda. UNYX agrega la capa de atención,
              automatización y experiencia.
            </p>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10 bg-brand-blue-900/80">
        <div className="container-page grid grid-cols-2 gap-4 py-6 lg:grid-cols-4">
          {TRUST_ITEMS.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.label} className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-accent">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-bold leading-tight text-white">{item.label}</p>
                  <p className="text-xs text-white/55">{item.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
