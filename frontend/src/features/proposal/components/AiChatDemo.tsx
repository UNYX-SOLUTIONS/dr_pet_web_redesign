'use client';

import { useState } from 'react';
import { Bot, ShieldCheck } from 'lucide-react';
import { AI_EXCHANGES } from '../data/proposal.data';
import { cn } from '@/lib/utils';

export function AiChatDemo() {
  const [active, setActive] = useState(0);
  const exchange = AI_EXCHANGES[active];

  return (
    <div className="mt-10 grid gap-6 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary/70">
          Demo de conversación
        </p>
        <h4 className="mt-2 text-headline-sm text-primary">Así respondería Dr. Pet AI</h4>
        <p className="mt-2 text-sm leading-relaxed text-brand-gray/70">
          Selecciona una pregunta frecuente para ver el tipo de respuesta y derivación que se
          configuraría con los protocolos de Dr. Pet.
        </p>

        <div className="mt-4 space-y-2">
          {AI_EXCHANGES.map((item, index) => (
            <button
              key={item.question}
              type="button"
              onClick={() => setActive(index)}
              aria-pressed={active === index}
              className={cn(
                'w-full rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition-all',
                active === index
                  ? 'border-primary bg-brand-blue-light text-primary shadow-sm'
                  : 'border-brand-gray-200 bg-white text-brand-gray-600 hover:border-primary/30 hover:text-primary'
              )}
            >
              {item.question}
            </button>
          ))}
        </div>
      </div>

      <div className="lg:col-span-8">
        <div className="overflow-hidden rounded-3xl border border-brand-gray-200 bg-canvas shadow-card">
          <div className="flex items-center gap-3 border-b border-brand-gray-200 bg-white px-5 py-3.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-white">
              <Bot className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-black text-primary">Dr. Pet AI</p>
              <p className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-600">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                Respuestas basadas en conocimiento aprobado
              </p>
            </div>
          </div>

          <div className="space-y-4 px-4 py-6 sm:px-6" aria-live="polite">
            <div className="flex justify-end">
              <p className="max-w-[85%] rounded-2xl rounded-br-md bg-primary px-4 py-2.5 text-sm text-white">
                {exchange.question}
              </p>
            </div>

            <div className="flex items-start gap-2.5">
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <Bot className="h-4 w-4" aria-hidden="true" />
              </span>
              <p className="max-w-[85%] rounded-2xl rounded-bl-md border border-brand-gray-200 bg-white px-4 py-2.5 text-sm leading-relaxed text-brand-gray-700">
                {exchange.answer}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2 border-t border-brand-gray-200 bg-brand-yellow-tint/60 px-5 py-3">
            <ShieldCheck
              className="mt-0.5 h-4 w-4 shrink-0 text-brand-gray-600"
              aria-hidden="true"
            />
            <p className="text-[11px] leading-relaxed text-brand-gray-600">
              Demostración ilustrativa. Los textos finales, protocolos y criterios de derivación se
              aprueban con Dr. Pet antes de la activación.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
