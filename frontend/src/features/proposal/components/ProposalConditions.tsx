import { Check, Info, X } from 'lucide-react';
import {
  BUDGET_CONTROL,
  CONSUMPTION_NOTES,
  MONTHLY_INCLUDES,
  NOT_INCLUDED,
  PAYMENT_TERMS,
  PROPOSAL_META,
  WEB_INCLUDES,
} from '../data/proposal.data';

export function ProposalConditions() {
  return (
    <section id="condiciones" className="scroll-mt-24 bg-canvas-alt py-16 lg:py-24">
      <div className="container-page">
        <div className="max-w-3xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/10 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            Cobertura y condiciones
          </div>
          <h2 className="text-3xl font-black tracking-tight text-primary sm:text-4xl lg:text-5xl">
            Qué cubre la mensualidad y qué no
          </h2>
          <p className="mt-3 text-base leading-relaxed text-brand-gray/75 sm:text-lg">
            La mensualidad financia la operación estable de lo contratado. Las ampliaciones,
            integraciones y equipos adicionales se cotizan aparte para evitar costos ocultos.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <div className="rounded-3xl border border-brand-gray-200 bg-white p-6">
              <h3 className="text-lg font-black text-primary">
                Dr. Pet AI, Kommo CRM y Smart Lobby
              </h3>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-brand-gray-400">
                Incluido en la mensualidad fija
              </p>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {MONTHLY_INCLUDES.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-brand-gray-700">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-brand-gray-200 bg-white p-6">
              <h3 className="text-lg font-black text-primary">Dr. Pet Web</h3>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-brand-gray-400">
                Incluido en la anualidad anticipada
              </p>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {WEB_INCLUDES.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-brand-gray-700">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-amber-200 bg-amber-50/60 p-6">
              <h3 className="text-lg font-black text-brand-gray-800">Fuera de alcance</h3>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-amber-700/80">
                Se cotiza por separado
              </p>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {NOT_INCLUDED.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-brand-gray-700">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-3xl bg-brand-blue-900 p-6 text-white">
              <h3 className="text-lg font-black">Forma de pago propuesta</h3>
              <ol className="mt-4 space-y-3">
                {PAYMENT_TERMS.map((term) => (
                  <li key={term.title} className="border-l-2 border-accent/60 pl-4">
                    <p className="text-sm font-bold text-white">{term.title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-white/60">{term.detail}</p>
                  </li>
                ))}
              </ol>
              <p className="mt-5 rounded-2xl bg-white/10 px-4 py-3 text-[11px] leading-relaxed text-white/60">
                Condiciones sugeridas, pendientes de aprobación. Definir SLA, horas de soporte,
                exportación de datos y condiciones de salida antes de firmar.
              </p>
            </div>

            <div className="rounded-3xl border border-brand-gray-200 bg-white p-6">
              <h3 className="text-base font-black text-primary">Control presupuestario</h3>
              <ul className="mt-3 space-y-2.5">
                {BUDGET_CONTROL.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-brand-gray-700">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-5 overflow-hidden rounded-3xl border border-brand-gray-200 bg-white">
          <div className="border-b border-brand-gray-100 px-5 py-4">
            <h3 className="text-base font-black text-primary">Licencias y consumos adicionales</h3>
          </div>
          <ul className="divide-y divide-brand-gray-100">
            {CONSUMPTION_NOTES.map((note) => (
              <li
                key={note.concept}
                className="flex flex-col gap-1 px-5 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <p className="shrink-0 text-sm font-bold text-brand-gray-700">{note.concept}</p>
                <p className="text-xs leading-relaxed text-brand-gray-500 sm:text-right">
                  {note.detail}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 flex items-start gap-3 rounded-3xl bg-brand-yellow-tint p-5">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-brand-gray-600" aria-hidden="true" />
          <div className="space-y-2 text-sm leading-relaxed text-brand-gray-700">
            <p>
              <strong>{PROPOSAL_META.disclaimer}</strong>
            </p>
            <p className="text-xs text-brand-gray-600">
              Smart Lobby se presenta con el escenario B referencial; el precio final depende del
              escenario y del equipamiento. Datafast está sujeto a certificación y contratación del
              proveedor. Los presupuestos de IA y WhatsApp no forman parte de la mensualidad fija.
              No se han definido descuentos comerciales.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
