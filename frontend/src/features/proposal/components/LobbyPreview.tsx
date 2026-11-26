import { Clock, Monitor, Siren, Volume2 } from 'lucide-react';

const WAITING_TURNS = [
  { turn: 'A-015', service: 'Consulta general', wait: '6 min' },
  { turn: 'B-007', service: 'Vacunación', wait: '3 min' },
  { turn: 'A-016', service: 'Emergencia priorizada', wait: 'Ahora' },
];

export function LobbyPreview() {
  return (
    <div className="mt-10 grid gap-5 lg:grid-cols-12">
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
            El flujo real se ajusta al proceso de Dr. Pet y a las funciones disponibles en VetPraxis
            para evitar el doble registro.
          </p>
        </div>
      </div>
    </div>
  );
}
