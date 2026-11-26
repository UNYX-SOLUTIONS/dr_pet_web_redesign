import { ArrowDown } from 'lucide-react';
import { BENEFITS, SOLUTIONS } from '../data/proposal.data';

const SOLUTION_NAMES = new Map(SOLUTIONS.map((solution) => [solution.id, solution.name]));

export function ProposalBenefits() {
  return (
    <section id="beneficios" className="scroll-mt-24 bg-canvas-alt py-16 lg:py-24">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/10 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
              <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
              Resultados esperados
            </div>
            <h2 className="text-3xl font-black tracking-tight text-primary sm:text-4xl lg:text-5xl">
              Qué cambia para Dr. Pet
            </h2>
            <p className="mt-3 text-base leading-relaxed text-brand-gray/75 sm:text-lg">
              La propuesta no reemplaza la operación clínica: la ordena, la extiende y la hace más
              predecible en los momentos donde hoy se pierde tiempo o seguimiento.
            </p>
          </div>

          <a
            href="#cotizador"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-primary transition-colors hover:text-brand-blue-deep"
          >
            Ver el impacto en el presupuesto
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <article
                key={benefit.title}
                className="flex flex-col rounded-3xl border border-brand-gray-200/80 bg-white p-6 shadow-sm transition-shadow hover:shadow-card"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-blue-light text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-black text-primary">{benefit.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-brand-gray/75">
                  {benefit.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {benefit.solutions.map((id) => (
                    <span
                      key={id}
                      className="rounded-full bg-canvas px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-brand-gray-500"
                    >
                      {SOLUTION_NAMES.get(id)}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
