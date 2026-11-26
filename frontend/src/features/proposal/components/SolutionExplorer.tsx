'use client';

import { useState } from 'react';
import { ArrowRight, Check, MessageCircle, Sparkles } from 'lucide-react';
import { SOLUTIONS } from '../data/proposal.data';
import type { SolutionId } from '../types/proposal.types';
import { cn } from '@/lib/utils';
import { AiChatDemo } from './AiChatDemo';
import { LobbyPreview } from './LobbyPreview';
import { WebOptionsPanel } from './WebOptionsPanel';

const CRM_CHANNELS = ['WhatsApp', 'Instagram', 'Facebook', 'TikTok', 'Correo'];

function CrmChannels() {
  return (
    <div className="mt-10 rounded-3xl border border-brand-gray-200 bg-white p-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary/70">
            Canales
          </p>
          <h4 className="mt-2 text-headline-sm text-primary">Una sola bandeja de atención</h4>
        </div>
        <p className="text-xs font-semibold text-brand-gray-500">
          Según conectores, permisos y planes disponibles.
        </p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {CRM_CHANNELS.map((channel, index) => (
          <span
            key={channel}
            className={cn(
              'inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold',
              index === 0
                ? 'border-primary bg-brand-blue-light text-primary'
                : 'border-brand-gray-200 bg-canvas text-brand-gray-700'
            )}
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            {channel}
          </span>
        ))}
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {[
          ['Contactos y embudos', 'Cada conversación con responsable y estado.'],
          ['Automatizaciones', 'Seguimientos y recordatorios con consentimiento.'],
          ['Reportes', 'Volumen, respuesta y evolución de la atención.'],
        ].map(([title, detail]) => (
          <div key={title} className="rounded-2xl bg-canvas px-4 py-3">
            <p className="text-sm font-black text-brand-gray-700">{title}</p>
            <p className="mt-1 text-xs leading-relaxed text-brand-gray-500">{detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SolutionExplorer() {
  const [active, setActive] = useState<SolutionId>('ai');
  const solution = SOLUTIONS.find((item) => item.id === active) ?? SOLUTIONS[0];
  const Icon = solution.icon;

  return (
    <section id="soluciones" className="scroll-mt-24 bg-white py-16 lg:py-24">
      <div className="container-page">
        <div className="max-w-3xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/10 bg-brand-blue-light px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            Portafolio de soluciones
          </div>
          <h2 className="text-3xl font-black tracking-tight text-primary sm:text-4xl lg:text-5xl">
            Cuatro módulos, un mismo estándar de atención
          </h2>
          <p className="mt-3 text-base leading-relaxed text-brand-gray/75 sm:text-lg">
            Cada solución funciona por separado, pero se potencia cuando se combinan. Explora qué
            incluye cada una y qué cambia para Dr. Pet.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Soluciones de la propuesta"
          className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {SOLUTIONS.map((item) => {
            const TabIcon = item.icon;
            const selected = item.id === active;

            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`tab-${item.id}`}
                aria-selected={selected}
                aria-controls={`panel-${item.id}`}
                onClick={() => setActive(item.id)}
                className={cn(
                  'flex items-center gap-3 rounded-2xl border p-4 text-left transition-all',
                  selected
                    ? 'border-primary bg-brand-blue-900 text-white shadow-lg'
                    : 'border-brand-gray-200 bg-white text-brand-gray-700 hover:border-primary/30 hover:bg-brand-blue-light/30'
                )}
              >
                <span
                  className={cn(
                    'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl',
                    selected
                      ? 'bg-accent text-accent-foreground'
                      : 'bg-brand-blue-light text-primary'
                  )}
                >
                  <TabIcon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-black leading-tight">{item.name}</span>
                  <span
                    className={cn(
                      'mt-0.5 block text-xs',
                      selected ? 'text-white/60' : 'text-brand-gray-500'
                    )}
                  >
                    {item.kicker}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <div
          key={active}
          role="tabpanel"
          id={`panel-${active}`}
          aria-labelledby={`tab-${active}`}
          className="mt-6 animate-fade-in rounded-[2rem] border border-brand-gray-200 bg-canvas p-5 sm:p-8 lg:p-10"
        >
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-primary shadow-sm">
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                {solution.badge}
              </div>
              <h3 className="mt-3 text-2xl font-black tracking-tight text-primary sm:text-3xl">
                {solution.name}
              </h3>
              <p className="mt-1 text-sm font-bold uppercase tracking-[0.14em] text-brand-gray-500">
                {solution.kicker}
              </p>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-brand-gray-700">
                {solution.summary}
              </p>

              <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.18em] text-primary/70">
                Qué incluye
              </p>
              <ul className="mt-3 grid gap-2.5">
                {solution.capabilities.map((capability) => (
                  <li
                    key={capability}
                    className="flex items-start gap-2.5 text-sm text-brand-gray-700"
                  >
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    {capability}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-brand-blue-900 p-6 text-white">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/55">
                  Inversión
                </p>
                <p className="mt-2 text-2xl font-black text-accent">{solution.investment}</p>
                <p className="text-sm font-semibold text-white/70">{solution.recurring}</p>

                <div className="mt-4 space-y-2 border-t border-white/15 pt-4 text-xs leading-relaxed text-white/55">
                  <p>Valores en USD + IVA.</p>
                  <p>
                    {active === 'crm'
                      ? 'Licencias Kommo de $30 por usuario/mes aparte.'
                      : active === 'lobby'
                        ? 'El equipamiento se cotiza por sucursal.'
                        : active === 'web'
                          ? 'Alternativas excluyentes: Landing o E-commerce.'
                          : 'OpenAI API y WhatsApp se facturan por consumo.'}
                  </p>
                </div>

                <a
                  href="#cotizador"
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-black text-accent-foreground transition-colors hover:bg-brand-yellow-hover"
                >
                  Incluir en el cotizador
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-4 rounded-3xl bg-brand-yellow-tint p-5">
                <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-brand-gray-600">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Qué gana Dr. Pet
                </p>
                <ul className="mt-3 space-y-2">
                  {solution.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-start gap-2 text-sm leading-relaxed text-brand-gray-700"
                    >
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                        aria-hidden="true"
                      />
                      {outcome}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {active === 'ai' && <AiChatDemo />}
          {active === 'crm' && <CrmChannels />}
          {active === 'web' && <WebOptionsPanel />}
          {active === 'lobby' && <LobbyPreview />}
        </div>
      </div>
    </section>
  );
}
