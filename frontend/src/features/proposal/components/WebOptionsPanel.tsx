'use client';

import { useState } from 'react';
import { Check, CreditCard, Info } from 'lucide-react';
import { WEB_OPTIONS } from '../data/proposal.data';
import { formatUsd } from '../lib/estimate';
import type { WebOptionId } from '../types/proposal.types';
import { cn } from '@/lib/utils';
import { WebMockup } from './WebMockup';

export function WebOptionsPanel() {
  const [optionId, setOptionId] = useState<WebOptionId>('landing');
  const option = WEB_OPTIONS.find((item) => item.id === optionId) ?? WEB_OPTIONS[0];
  const implementationTotal = option.implementation + option.datafastCertification;
  const firstYear = implementationTotal + option.annualService + option.datafastAnnual;
  const renewal = option.annualService + option.datafastAnnual;

  return (
    <div className="mt-10">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary/70">
            Comparativa web
          </p>
          <h4 className="mt-2 text-headline-sm text-primary">Dos alternativas excluyentes</h4>
        </div>
        <p className="text-xs font-semibold text-brand-gray-500">
          El e-commerce incluye la presencia digital de la Landing.
        </p>
      </div>

      <fieldset className="mt-4">
        <legend className="sr-only">Alternativa web</legend>
        <div className="grid gap-4 lg:grid-cols-2">
          {WEB_OPTIONS.map((item) => {
            const selected = item.id === optionId;

            return (
              <label
                key={item.id}
                className={cn(
                  'flex cursor-pointer flex-col gap-3 rounded-3xl border p-3 transition-all focus-within:ring-2 focus-within:ring-ring sm:p-4',
                  selected
                    ? 'border-primary bg-brand-blue-light/60 shadow-sm'
                    : 'border-brand-gray-200 bg-white hover:border-primary/30'
                )}
              >
                <input
                  type="radio"
                  name="web-option"
                  value={item.id}
                  checked={selected}
                  onChange={() => setOptionId(item.id)}
                  className="sr-only"
                />

                <WebMockup variant={item.id} />

                <span className="flex items-center justify-between gap-3 px-1">
                  <span className="text-base font-black text-primary">{item.name}</span>
                  <span
                    className={cn(
                      'flex h-5 w-5 items-center justify-center rounded-full border',
                      selected ? 'border-primary bg-primary text-white' : 'border-brand-gray-300'
                    )}
                    aria-hidden="true"
                  >
                    {selected && <Check className="h-3 w-3" />}
                  </span>
                </span>

                <span className="px-1 text-sm leading-relaxed text-brand-gray/75">
                  {item.tagline}
                </span>

                <span className="flex flex-wrap gap-1.5 px-1">
                  {(item.id === 'landing'
                    ? ['Contenido institucional', 'Contacto y agenda', 'Sin venta en línea']
                    : ['Catálogo y carrito', 'Pedidos y pagos', 'Incluye la Landing']
                  ).map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full bg-white px-2.5 py-1 text-[10px] font-bold text-brand-gray-600 ring-1 ring-brand-gray-200"
                    >
                      {chip}
                    </span>
                  ))}
                </span>

                <span className="px-1 text-sm font-bold text-brand-gray-700">
                  {formatUsd(item.implementation)} de implementación
                  {item.datafastCertification > 0
                    ? ` + ${formatUsd(item.datafastCertification)} certificación`
                    : ''}
                  {' · '}
                  {formatUsd(item.annualService + item.datafastAnnual)} / año
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <p className="mt-3 rounded-2xl bg-canvas px-4 py-3 text-xs leading-relaxed text-brand-gray-600">
        La Landing informa y dirige al contacto o a la agenda. El E-commerce conserva esa presencia
        y suma catálogo, carrito, pedidos y pagos con Datafast. No se pueden contratar ambas.
      </p>

      <div className="mt-5 grid gap-5 lg:grid-cols-12">
        <div className="rounded-3xl border border-brand-gray-200 bg-white p-6 lg:col-span-7">
          <p className="text-sm font-black text-primary">Qué incluye {option.name}</p>
          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {option.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2 text-sm text-brand-gray-700">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                {feature}
              </li>
            ))}
          </ul>
          <p className="mt-4 rounded-2xl bg-canvas px-4 py-3 text-xs leading-relaxed text-brand-gray-600">
            {option.includes}
          </p>
          <p className="mt-2 flex items-start gap-2 text-xs leading-relaxed text-amber-700">
            <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            {option.note}
          </p>
        </div>

        <div className="rounded-3xl bg-brand-blue-900 p-6 text-white lg:col-span-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/55">
            Inversión {option.name}
          </p>

          <dl className="mt-4 space-y-2.5 text-sm">
            <div className="flex items-baseline justify-between gap-3">
              <dt className="text-white/70">Implementación</dt>
              <dd className="font-bold">{formatUsd(option.implementation)}</dd>
            </div>
            {option.datafastCertification > 0 && (
              <div className="flex items-baseline justify-between gap-3">
                <dt className="text-white/70">Certificación Datafast</dt>
                <dd className="font-bold">{formatUsd(option.datafastCertification)}</dd>
              </div>
            )}
            <div className="flex items-baseline justify-between gap-3">
              <dt className="text-white/70">Servicio anual</dt>
              <dd className="font-bold">{formatUsd(option.annualService)}</dd>
            </div>
            {option.datafastAnnual > 0 && (
              <div className="flex items-baseline justify-between gap-3">
                <dt className="text-white/70">Conexión anual Datafast</dt>
                <dd className="font-bold">{formatUsd(option.datafastAnnual)}</dd>
              </div>
            )}
          </dl>

          <div className="mt-4 space-y-2 border-t border-white/15 pt-4">
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-sm text-white/70">Total primer año</span>
              <span className="text-2xl font-black text-accent">{formatUsd(firstYear)}</span>
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-sm text-white/70">Renovación anual</span>
              <span className="text-lg font-bold">{formatUsd(renewal)}</span>
            </div>
          </div>

          {option.datafastAnnual > 0 && (
            <p className="mt-4 flex items-start gap-2 rounded-2xl bg-white/10 px-4 py-3 text-xs leading-relaxed text-white/70">
              <CreditCard className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              Datafast suma $0,20 por transacción aprobada o negada, más cargos bancarios por
              confirmar. Sujeto a certificación y contratación del proveedor.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
