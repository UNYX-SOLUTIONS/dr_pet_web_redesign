'use client';

import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import {
  Bot,
  Check,
  CheckCheck,
  Copy,
  Globe,
  Info,
  MessageSquare,
  Minus,
  Monitor,
  Plus,
  RotateCcw,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { INTEGRAL_SELECTION, PACKAGE_PRESETS, PRICING, WEB_OPTIONS } from '../data/proposal.data';
import { buildSummaryText, calculateEstimate, formatUsd } from '../lib/estimate';
import type { PackagePreset, PackageSelection, WebOptionId } from '../types/proposal.types';

type CopyState = 'idle' | 'ok' | 'error';

interface ToggleCardProps {
  checked: boolean;
  onToggle: () => void;
  icon: LucideIcon;
  title: string;
  detail: string;
  price: string;
  children?: ReactNode;
}

function ToggleCard({
  checked,
  onToggle,
  icon: Icon,
  title,
  detail,
  price,
  children,
}: ToggleCardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl border p-4 transition-all',
        checked ? 'border-primary bg-brand-blue-light/40' : 'border-brand-gray-200 bg-white'
      )}
    >
      <label className="flex cursor-pointer items-start gap-3 rounded-xl focus-within:ring-2 focus-within:ring-ring">
        <input type="checkbox" checked={checked} onChange={onToggle} className="sr-only" />
        <span
          className={cn(
            'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border',
            checked ? 'border-primary bg-primary text-white' : 'border-brand-gray-300 bg-white'
          )}
          aria-hidden="true"
        >
          {checked && <Check className="h-3.5 w-3.5" />}
        </span>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-primary">
          <Icon className="h-4 w-4" aria-hidden="true" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-black text-brand-gray-700">{title}</span>
          <span className="mt-0.5 block text-xs leading-relaxed text-brand-gray-500">{detail}</span>
          <span className="mt-1 block text-xs font-bold text-primary">{price}</span>
        </span>
      </label>

      {checked && children ? (
        <div className="mt-3 border-t border-brand-gray-200 pt-3">{children}</div>
      ) : null}
    </div>
  );
}

export function ProposalEstimator() {
  const [selection, setSelection] = useState<PackageSelection>(INTEGRAL_SELECTION);
  const [copyState, setCopyState] = useState<CopyState>('idle');
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const estimate = calculateEstimate(selection);

  useEffect(
    () => () => {
      if (resetTimer.current) clearTimeout(resetTimer.current);
    },
    []
  );

  const toggleSolution = (key: 'ai' | 'crm' | 'lobby') => {
    setSelection((current) => ({ ...current, [key]: !current[key] }));
  };

  const changeUsers = (delta: number) => {
    setSelection((current) => ({
      ...current,
      kommoUsers: Math.min(10, Math.max(1, current.kommoUsers + delta)),
    }));
  };

  const applyPreset = (preset: PackagePreset) => {
    setSelection(preset.selection);
    setCopyState('idle');
  };

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryText(selection, estimate));
      setCopyState('ok');
    } catch {
      setCopyState('error');
    }

    if (resetTimer.current) clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => setCopyState('idle'), 2600);
  };

  const isEmpty = estimate.initialLines.length === 0 && estimate.annualLines.length === 0;

  return (
    <section id="cotizador" className="scroll-mt-24 bg-white py-16 lg:py-24">
      <div className="container-page">
        <div className="max-w-3xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/10 bg-brand-blue-light px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            Cotizador interactivo
          </div>
          <h2 className="text-3xl font-black tracking-tight text-primary sm:text-4xl lg:text-5xl">
            Arma el paquete que Dr. Pet necesita
          </h2>
          <p className="mt-3 text-base leading-relaxed text-brand-gray/75 sm:text-lg">
            Activa o desactiva soluciones y observa cómo cambia la inversión inicial, la mensualidad
            y el total del primer año. Los valores reproducen la propuesta referencial v3.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs font-bold uppercase tracking-[0.16em] text-brand-gray-400">
            Presets
          </span>
          {PACKAGE_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => applyPreset(preset)}
              title={preset.description}
              className="rounded-full border border-brand-gray-200 bg-white px-3.5 py-1.5 text-xs font-bold text-brand-gray-600 transition-colors hover:border-primary/30 hover:bg-brand-blue-light/40 hover:text-primary"
            >
              {preset.label}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <div className="rounded-3xl border border-brand-gray-200 bg-canvas p-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary/70">
                1. Soluciones
              </p>

              <div className="mt-4 space-y-3">
                <ToggleCard
                  checked={selection.ai}
                  onToggle={() => toggleSolution('ai')}
                  icon={Bot}
                  title="Dr. Pet AI"
                  detail="Asesor virtual 24/7 con plataforma de conocimiento incluida."
                  price={`+ ${formatUsd(PRICING.ai.implementation)} implementación · ${formatUsd(PRICING.ai.monthly)} / mes`}
                />

                <ToggleCard
                  checked={selection.crm}
                  onToggle={() => toggleSolution('crm')}
                  icon={MessageSquare}
                  title="Dr. Pet CRM"
                  detail="Kommo: canales centralizados, embudos y automatizaciones."
                  price={`+ ${formatUsd(PRICING.crm.implementation)} implementación · ${formatUsd(PRICING.crm.monthly)} / mes`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-bold text-brand-gray-700">Licencias Kommo</p>
                      <p className="text-[11px] text-brand-gray-500">
                        {formatUsd(PRICING.crm.licensePerUser)} por usuario / mes ·{' '}
                        {formatUsd(selection.kommoUsers * PRICING.crm.licensePerUser)} / mes
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => changeUsers(-1)}
                        disabled={selection.kommoUsers <= 1}
                        aria-label="Quitar usuario"
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-brand-gray-200 bg-white text-brand-gray-600 transition-colors hover:border-primary/40 hover:text-primary disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <span
                        className="w-8 text-center text-sm font-black text-brand-gray-700"
                        aria-live="polite"
                      >
                        {selection.kommoUsers}
                      </span>
                      <button
                        type="button"
                        onClick={() => changeUsers(1)}
                        disabled={selection.kommoUsers >= 10}
                        aria-label="Agregar usuario"
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-brand-gray-200 bg-white text-brand-gray-600 transition-colors hover:border-primary/40 hover:text-primary disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </ToggleCard>

                <ToggleCard
                  checked={selection.lobby}
                  onToggle={() => toggleSolution('lobby')}
                  icon={Monitor}
                  title="Smart Lobby"
                  detail="Turnos, pantalla de sala, llamados y anuncios por voz."
                  price={`+ ${formatUsd(PRICING.lobby.implementation)} implementación · ${formatUsd(PRICING.lobby.monthly)} / mes`}
                >
                  <label className="flex cursor-pointer items-start gap-2.5">
                    <input
                      type="checkbox"
                      checked={selection.lobbyEquipment}
                      onChange={() =>
                        setSelection((current) => ({
                          ...current,
                          lobbyEquipment: !current.lobbyEquipment,
                        }))
                      }
                      className="mt-0.5 h-4 w-4 accent-primary"
                    />
                    <span>
                      <span className="block text-xs font-bold text-brand-gray-700">
                        Incluir equipamiento e instalación (+ {formatUsd(PRICING.lobby.equipment)})
                      </span>
                      <span className="block text-[11px] leading-relaxed text-brand-gray-500">
                        Kiosco, Smart TV 43”, parlante, accesorios e instalación por sucursal.
                      </span>
                    </span>
                  </label>
                </ToggleCard>
              </div>
            </div>

            <div className="rounded-3xl border border-brand-gray-200 bg-canvas p-5">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary/70">
                  2. Alternativa web
                </p>
                <p className="text-[11px] font-semibold text-brand-gray-400">
                  Landing y E-commerce son excluyentes.
                </p>
              </div>

              <div className="mt-4 space-y-2.5">
                {WEB_OPTIONS.map((option) => {
                  const checked = selection.web === option.id;
                  const annualTotal = option.annualService + option.datafastAnnual;
                  const price =
                    option.id === 'landing'
                      ? `${formatUsd(option.implementation)} + ${formatUsd(annualTotal)} / año`
                      : `${formatUsd(option.implementation)} + ${formatUsd(option.datafastCertification)} + ${formatUsd(annualTotal)} / año`;

                  return (
                    <label
                      key={option.id}
                      className={cn(
                        'flex cursor-pointer items-start gap-3 rounded-2xl border p-3.5 transition-all focus-within:ring-2 focus-within:ring-ring',
                        checked
                          ? 'border-primary bg-brand-blue-light/40'
                          : 'border-brand-gray-200 bg-white hover:border-primary/30'
                      )}
                    >
                      <input
                        type="radio"
                        name="web-selection"
                        value={option.id}
                        checked={checked}
                        onChange={() =>
                          setSelection((current) => ({
                            ...current,
                            web: option.id as WebOptionId,
                          }))
                        }
                        className="sr-only"
                      />
                      <span
                        className={cn(
                          'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border',
                          checked ? 'border-primary bg-primary text-white' : 'border-brand-gray-300'
                        )}
                        aria-hidden="true"
                      >
                        {checked && <Check className="h-3 w-3" />}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-black text-brand-gray-700">
                          {option.name}
                        </span>
                        <span className="block text-xs leading-relaxed text-brand-gray-500">
                          {option.id === 'landing'
                            ? 'Presencia digital, contenidos y enlaces de contacto.'
                            : 'Catálogo, pedidos, panel y pagos con Datafast.'}
                        </span>
                      </span>
                      <span className="text-right text-xs font-bold text-primary">{price}</span>
                    </label>
                  );
                })}

                <label
                  className={cn(
                    'flex cursor-pointer items-center gap-3 rounded-2xl border p-3.5 transition-all focus-within:ring-2 focus-within:ring-ring',
                    selection.web === 'none'
                      ? 'border-primary bg-brand-blue-light/40'
                      : 'border-brand-gray-200 bg-white hover:border-primary/30'
                  )}
                >
                  <input
                    type="radio"
                    name="web-selection"
                    value="none"
                    checked={selection.web === 'none'}
                    onChange={() => setSelection((current) => ({ ...current, web: 'none' }))}
                    className="sr-only"
                  />
                  <span
                    className={cn(
                      'flex h-5 w-5 shrink-0 items-center justify-center rounded-full border',
                      selection.web === 'none'
                        ? 'border-primary bg-primary text-white'
                        : 'border-brand-gray-300'
                    )}
                    aria-hidden="true"
                  >
                    {selection.web === 'none' && <Check className="h-3 w-3" />}
                  </span>
                  <span className="flex items-center gap-2 text-sm font-bold text-brand-gray-600">
                    <Globe className="h-4 w-4 text-brand-gray-400" aria-hidden="true" />
                    Sin web por ahora
                  </span>
                </label>
              </div>
            </div>

            <div className="flex items-start gap-2 rounded-2xl bg-brand-yellow-tint px-4 py-3">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-gray-600" aria-hidden="true" />
              <p className="text-xs leading-relaxed text-brand-gray-600">
                Valores en USD + IVA. No incluyen consumos variables de OpenAI o WhatsApp, cargos
                bancarios de Datafast ni integraciones adicionales con VetPraxis.
              </p>
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="rounded-3xl border border-brand-gray-200 bg-white p-6 shadow-organic lg:sticky lg:top-24">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-lg font-black text-primary">Resumen del paquete</h3>
                <span className="rounded-full bg-brand-blue-light px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-primary">
                  v3 referencial
                </span>
              </div>

              <div className="mt-4 space-y-4" aria-live="polite">
                {isEmpty ? (
                  <p className="rounded-2xl bg-canvas px-4 py-6 text-center text-sm text-brand-gray-500">
                    Activa al menos una solución para ver la inversión.
                  </p>
                ) : (
                  <>
                    {estimate.initialLines.length > 0 && (
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-gray-400">
                          Inversión inicial
                        </p>
                        <ul className="mt-2 space-y-1.5">
                          {estimate.initialLines.map((line) => (
                            <li
                              key={line.id}
                              className="flex items-baseline justify-between gap-3 text-sm"
                            >
                              <span className="text-brand-gray-600">
                                {line.label}
                                {line.detail && (
                                  <span className="block text-[11px] text-brand-gray-400">
                                    {line.detail}
                                  </span>
                                )}
                              </span>
                              <span className="shrink-0 font-semibold text-brand-gray-700">
                                {formatUsd(line.amount)}
                              </span>
                            </li>
                          ))}
                        </ul>
                        <div className="mt-2 flex items-baseline justify-between gap-3 border-t border-brand-gray-100 pt-2 text-sm font-black text-brand-gray-700">
                          <span>Subtotal</span>
                          <span>{formatUsd(estimate.initialTotal)}</span>
                        </div>
                      </div>
                    )}

                    {(estimate.monthlyUnixLines.length > 0 ||
                      estimate.monthlyLicenseLines.length > 0) && (
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-gray-400">
                          Mensualidad
                        </p>
                        <ul className="mt-2 space-y-1.5">
                          {estimate.monthlyUnixLines.map((line) => (
                            <li
                              key={line.id}
                              className="flex items-baseline justify-between gap-3 text-sm text-brand-gray-600"
                            >
                              <span>{line.label}</span>
                              <span className="shrink-0 font-semibold">
                                {formatUsd(line.amount)}
                              </span>
                            </li>
                          ))}
                          {estimate.monthlyLicenseLines.map((line) => (
                            <li
                              key={line.id}
                              className="flex items-baseline justify-between gap-3 text-sm text-brand-gray-600"
                            >
                              <span>
                                {line.label}
                                {line.detail && (
                                  <span className="block text-[11px] text-brand-gray-400">
                                    {line.detail}
                                  </span>
                                )}
                              </span>
                              <span className="shrink-0 font-semibold">
                                {formatUsd(line.amount)}
                              </span>
                            </li>
                          ))}
                        </ul>
                        <div className="mt-2 flex items-baseline justify-between gap-3 border-t border-brand-gray-100 pt-2 text-sm font-black text-brand-gray-700">
                          <span>Total mensual</span>
                          <span>{formatUsd(estimate.monthlyTotal)}</span>
                        </div>
                      </div>
                    )}

                    {estimate.annualLines.length > 0 && (
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-gray-400">
                          Anualidad anticipada
                        </p>
                        <ul className="mt-2 space-y-1.5">
                          {estimate.annualLines.map((line) => (
                            <li
                              key={line.id}
                              className="flex items-baseline justify-between gap-3 text-sm text-brand-gray-600"
                            >
                              <span>
                                {line.label}
                                {line.detail && (
                                  <span className="block text-[11px] text-brand-gray-400">
                                    {line.detail}
                                  </span>
                                )}
                              </span>
                              <span className="shrink-0 font-semibold">
                                {formatUsd(line.amount)}
                              </span>
                            </li>
                          ))}
                        </ul>
                        <div className="mt-2 flex items-baseline justify-between gap-3 border-t border-brand-gray-100 pt-2 text-sm font-black text-brand-gray-700">
                          <span>Total anual</span>
                          <span>{formatUsd(estimate.annualTotal)}</span>
                        </div>
                      </div>
                    )}
                  </>
                )}

                <div className="rounded-2xl bg-brand-blue-900 p-4 text-white">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/55">
                    Total fijo primer año
                  </p>
                  <p className="mt-1 text-3xl font-black leading-none text-accent">
                    {formatUsd(estimate.firstYearTotal)}
                  </p>
                  <div className="mt-3 flex items-baseline justify-between gap-3 border-t border-white/15 pt-2 text-xs text-white/65">
                    <span>Renovación desde el año 2</span>
                    <span className="font-bold text-white">
                      {formatUsd(estimate.recurringYearTotal)}
                    </span>
                  </div>
                </div>

                {estimate.transactionFee !== null && (
                  <p className="text-[11px] leading-relaxed text-brand-gray-500">
                    Datafast: adicional $0,20 por transacción aprobada o negada, más cargos
                    bancarios por confirmar.
                  </p>
                )}
              </div>

              <div className="mt-5 flex flex-col gap-2">
                <Button type="button" onClick={copySummary} className="w-full" variant="default">
                  {copyState === 'ok' ? (
                    <CheckCheck className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  )}
                  {copyState === 'ok'
                    ? 'Resumen copiado'
                    : copyState === 'error'
                      ? 'No se pudo copiar'
                      : 'Copiar resumen del paquete'}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="w-full"
                  onClick={() => {
                    setSelection(INTEGRAL_SELECTION);
                    setCopyState('idle');
                  }}
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  Restablecer paquete integral
                </Button>
              </div>

              <p className="mt-3 text-[11px] leading-relaxed text-brand-gray-400">
                Valores + IVA. Consumos de OpenAI y WhatsApp no incluidos. Smart Lobby con escenario
                B referencial.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
