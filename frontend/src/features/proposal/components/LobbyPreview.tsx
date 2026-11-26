import Image from 'next/image';
import { Clock, Monitor, Siren, Volume2 } from 'lucide-react';
import { LOBBY_EQUIPMENT } from '../data/proposal.data';
import { formatUsd } from '../lib/estimate';

const WAITING_TURNS = [
  { turn: 'A-015', service: 'Consulta general', wait: '6 min' },
  { turn: 'B-007', service: 'Vacunación', wait: '3 min' },
  { turn: 'A-016', service: 'Emergencia priorizada', wait: 'Ahora' },
];

const EQUIPMENT_TOTAL = LOBBY_EQUIPMENT.reduce((total, item) => total + item.price, 0);

function EquipmentVisuals() {
  return (
    <div className="mt-5 grid gap-4 sm:grid-cols-3">
      <div className="overflow-hidden rounded-2xl border border-brand-gray-200 bg-white">
        <div className="relative aspect-[4/3] bg-white">
          <Image
            src="/images/proposal/kiosco-smart-lobby.png"
            alt="Kiosco de autoservicio GP215B para registro de llegadas y turnos"
            fill
            sizes="(min-width: 1024px) 280px, (min-width: 640px) 30vw, 90vw"
            className="object-contain p-2"
          />
          <span className="absolute right-2 top-2 rounded-full bg-brand-gray-900/90 px-2 py-1 text-[9px] font-bold uppercase tracking-wide text-white">
            Impresora opcional
          </span>
        </div>
        <div className="border-t border-brand-gray-100 px-3 py-2.5">
          <p className="text-sm font-black text-brand-gray-700">Kiosco GP215B</p>
          <p className="text-xs text-brand-gray-500">
            Turno digital o impreso con impresora compatible.
          </p>
        </div>
      </div>

      <div className="flex flex-col overflow-hidden rounded-2xl border border-brand-gray-200 bg-brand-gray-900">
        <div className="flex flex-1 flex-col items-center justify-center p-4">
          <div className="w-full rounded-xl border-2 border-brand-gray-800 bg-gradient-to-br from-brand-blue-800 to-brand-gray-900 p-3 text-center shadow-lg">
            <p className="text-[8px] font-bold uppercase tracking-[0.2em] text-accent">Llamando</p>
            <p className="text-3xl font-black leading-none text-white">A-014</p>
            <p className="mt-1 text-[9px] font-semibold text-white/70">Consultorio 2</p>
          </div>
          <div className="mt-2 h-1.5 w-12 rounded-full bg-brand-gray-700" aria-hidden="true" />
        </div>
        <div className="border-t border-white/10 px-3 py-2.5">
          <p className="text-sm font-black text-white">Smart TV 43”</p>
          <p className="text-xs text-white/50">Pantalla de turnos, avisos y contenido.</p>
        </div>
      </div>

      <div className="flex flex-col overflow-hidden rounded-2xl border border-brand-gray-200 bg-gradient-to-b from-brand-gray-100 to-brand-gray-200">
        <div className="flex flex-1 items-center justify-center p-4">
          <div
            className="relative h-20 w-28 rounded-2xl bg-brand-gray-800 shadow-lg [background-image:radial-gradient(circle,#6B6B6B_1px,transparent_1px)] [background-size:6px_6px]"
            aria-hidden="true"
          >
            <span className="absolute left-2 top-2 h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span className="absolute bottom-2 right-2 flex h-6 w-6 items-center justify-center rounded-full bg-accent text-accent-foreground">
              <Volume2 className="h-3 w-3" />
            </span>
          </div>
        </div>
        <div className="border-t border-brand-gray-200 bg-white px-3 py-2.5">
          <p className="text-sm font-black text-brand-gray-700">Parlante activo</p>
          <p className="text-xs text-brand-gray-500">Anuncios por voz con tecnología local.</p>
        </div>
      </div>
    </div>
  );
}

export function LobbyPreview() {
  return (
    <div className="mt-10">
      <div className="grid gap-5 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-3xl bg-brand-gray-900 p-5 text-white shadow-xl sm:p-7">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Monitor className="h-5 w-5 text-accent" aria-hidden="true" />
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-white/70">
                  Sala de espera · Sede Urdesa
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                En operación
              </span>
            </div>

            <div className="mt-6 rounded-3xl border border-accent/40 bg-gradient-to-br from-brand-blue-800 to-brand-gray-900 p-6 text-center">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
                Llamando
              </p>
              <p className="mt-1 text-6xl font-black leading-none tracking-tight">A-014</p>
              <p className="mt-3 text-lg font-bold text-white/90">Pase al consultorio 2</p>
              <p className="mt-1 text-sm text-white/55">Dra. Vicuña · Consulta general</p>
            </div>

            <div className="mt-4 rounded-2xl bg-white/5 px-4 py-3">
              <p className="flex items-center gap-2 text-sm text-white/80">
                <Volume2 className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                Anuncio por voz: «Turno A-014, consultorio 2»
              </p>
            </div>

            <div className="mt-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/45">
                Próximos turnos
              </p>
              <ul className="mt-3 divide-y divide-white/10">
                {WAITING_TURNS.map((item) => (
                  <li key={item.turn} className="flex items-center gap-3 py-2.5">
                    <span className="w-16 text-base font-black text-accent">{item.turn}</span>
                    <span className="flex-1 text-sm text-white/70">{item.service}</span>
                    <span className="text-xs font-semibold text-white/50">{item.wait}</span>
                    {item.turn === 'A-016' && (
                      <Siren className="h-4 w-4 text-red-400" aria-hidden="true" />
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="rounded-3xl border border-brand-gray-200 bg-white p-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary/70">
              Lo que ve el equipo
            </p>
            <ul className="mt-3 space-y-3 text-sm text-brand-gray-700">
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                Tiempos de espera y atención por consultorio.
              </li>
              <li className="flex items-start gap-2.5">
                <Siren className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                Emergencias priorizadas por personal autorizado.
              </li>
              <li className="flex items-start gap-2.5">
                <Monitor className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                Pantalla con turnos, avisos y contenido institucional.
              </li>
            </ul>
          </div>

          <div className="rounded-3xl bg-brand-yellow-tint p-5">
            <p className="text-sm font-black text-brand-gray-700">Interfaz referencial</p>
            <p className="mt-1.5 text-xs leading-relaxed text-brand-gray-600">
              El flujo real se ajusta al proceso de Dr. Pet y a las funciones disponibles en
              VetPraxis para evitar el doble registro.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-5 rounded-3xl border border-brand-gray-200 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary/70">
              Equipamiento por sucursal
            </p>
            <h4 className="mt-1 text-headline-sm text-primary">Kiosco, pantalla y audio</h4>
          </div>
          <p className="text-xs font-semibold text-brand-gray-500">
            Equipos + instalación · escenario B referencial
          </p>
        </div>

        <EquipmentVisuals />

        <div className="mt-5 grid gap-4 lg:grid-cols-12">
          <ul className="divide-y divide-brand-gray-100 lg:col-span-8">
            {LOBBY_EQUIPMENT.map((item) => {
              const Icon = item.icon;

              return (
                <li key={item.id} className="flex items-center gap-3 py-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-blue-light text-primary">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold text-brand-gray-700">{item.name}</p>
                    <p className="text-xs text-brand-gray-500">{item.detail}</p>
                  </div>
                  <span className="shrink-0 text-sm font-bold text-brand-gray-700">
                    {formatUsd(item.price)}
                  </span>
                </li>
              );
            })}
          </ul>

          <div className="flex flex-col justify-center rounded-2xl bg-brand-blue-900 p-5 text-white lg:col-span-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/55">
              Total equipamiento
            </p>
            <p className="mt-1 text-3xl font-black text-accent">{formatUsd(EQUIPMENT_TOTAL)}</p>
            <p className="mt-1 text-xs text-white/55">+ IVA · una sucursal</p>
            <p className="mt-3 border-t border-white/15 pt-3 text-[11px] leading-relaxed text-white/60">
              Puedes incluirlo o excluirlo en el cotizador con el interruptor de equipamiento.
            </p>
          </div>
        </div>

        <p className="mt-4 text-[11px] leading-relaxed text-brand-gray-500">
          El kiosco permite turno digital o impreso si dispone de impresora compatible. No incluye
          adecuaciones eléctricas o de red, papel térmico ni reposición de equipos. Validar ficha
          técnica, licencia de Windows, compatibilidad de impresión y reproducción automática de
          voz.
        </p>
      </div>
    </div>
  );
}
