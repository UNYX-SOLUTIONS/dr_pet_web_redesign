import { Info } from 'lucide-react';
import { PHASES } from '../data/proposal.data';

export function ProposalRoadmap() {
  return (
    <section id="ruta" className="scroll-mt-24 bg-white py-16 lg:py-24">
      <div className="container-page">
        <div className="max-w-3xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/10 bg-brand-blue-light px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            Ruta de implementación
          </div>
          <h2 className="text-3xl font-black tracking-tight text-primary sm:text-4xl lg:text-5xl">
            Primero validar, luego construir
          </h2>
          <p className="mt-3 text-base leading-relaxed text-brand-gray/75 sm:text-lg">
            El orden protege la inversión: ninguna integración se compromete hasta confirmar el
            acceso técnico y el flujo real de atención.
          </p>
        </div>

        <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {PHASES.map((phase, index) => (
            <li
              key={phase.title}
              className="flex flex-col rounded-3xl border border-brand-gray-200 bg-canvas p-5"
            >
              <span className="text-3xl font-black leading-none text-primary/15">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-3 text-lg font-black leading-tight text-primary">{phase.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-gray/70">{phase.description}</p>
              <ul className="mt-4 space-y-2 border-t border-brand-gray-200/70 pt-4">
                {phase.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs text-brand-gray-600">
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <p className="mt-6 flex items-start gap-2 text-xs leading-relaxed text-brand-gray-500">
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          La duración y el orden se confirman después del diagnóstico técnico con VetPraxis y de
          aprobar el alcance definitivo.
        </p>
      </div>
    </section>
  );
}
