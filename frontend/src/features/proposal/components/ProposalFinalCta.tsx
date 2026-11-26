import { ArrowRight, Check, FileText, Sparkles } from 'lucide-react';
import { PROPOSAL_META } from '../data/proposal.data';

const NEXT_STEPS = [
  'Confirmar el plan de VetPraxis, módulos activos, API y entorno de pruebas.',
  'Elegir la alternativa web: Landing Page o E-commerce.',
  'Definir sucursales, escenario de Smart Lobby y equipamiento disponible.',
  'Acordar presupuestos de IA y WhatsApp y el mecanismo de alertas.',
];

export function ProposalFinalCta() {
  return (
    <section className="relative overflow-hidden bg-brand-blue-900 py-16 text-white lg:py-20">
      <div
        className="pointer-events-none absolute -right-20 top-0 h-80 w-80 rounded-full bg-accent/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-20 bottom-0 h-80 w-80 rounded-full bg-brand-blue-500/25 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-page relative grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-white/75">
            <Sparkles className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            Siguiente paso
          </div>
          <h2 className="mt-4 max-w-2xl text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Validemos el alcance y convertimos la propuesta en un plan.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
            La propuesta está diseñada para avanzar por etapas: primero se confirma qué funciones de
            VetPraxis ya resuelven la operación y luego se activa solo lo que agrega valor real.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href="#cotizador"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-base font-black text-accent-foreground shadow-buttercup transition-all hover:-translate-y-0.5 hover:bg-brand-yellow-hover"
            >
              Revisar el paquete
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </a>
            <a
              href="#soluciones"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-base font-bold text-white transition-colors hover:bg-white/10"
            >
              Volver a soluciones
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-[2rem] border border-white/15 bg-white/[0.06] p-6 backdrop-blur-sm">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-white/60">
              <FileText className="h-4 w-4 text-accent" aria-hidden="true" />
              Antes de cerrar la propuesta
            </div>
            <ul className="mt-4 space-y-3">
              {NEXT_STEPS.map((step) => (
                <li
                  key={step}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-white/80"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                    <Check className="h-3 w-3" aria-hidden="true" />
                  </span>
                  {step}
                </li>
              ))}
            </ul>
            <p className="mt-5 border-t border-white/15 pt-4 text-[11px] leading-relaxed text-white/45">
              {PROPOSAL_META.provider} · {PROPOSAL_META.version} · {PROPOSAL_META.period}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
