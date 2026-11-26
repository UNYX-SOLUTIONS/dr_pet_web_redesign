import { CalendarCheck, CheckCheck, Info, MessageSquare, PawPrint, Workflow } from 'lucide-react';

const FLOW = [
  {
    icon: CalendarCheck,
    title: 'Cita registrada',
    detail: 'Vacuna y fecha en VetPraxis, cuando la integración con la agenda esté validada.',
  },
  {
    icon: Workflow,
    title: 'n8n activa la regla',
    detail: 'Detecta el recordatorio unos días antes y prepara los datos autorizados.',
  },
  {
    icon: MessageSquare,
    title: 'Kommo envía el mensaje',
    detail: 'Plantilla de WhatsApp con consentimiento y dentro de las políticas del canal.',
  },
  {
    icon: CheckCheck,
    title: 'La respuesta cierra el ciclo',
    detail: 'Confirmación o reprogramación visible para el equipo en el embudo.',
  },
];

export function CrmReminderDemo() {
  return (
    <div className="mt-10 grid gap-6 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <div className="mx-auto max-w-[340px] overflow-hidden rounded-[2rem] border border-brand-gray-200 bg-white shadow-organic">
          <div className="flex items-center gap-3 bg-primary px-4 py-3 text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15">
              <PawPrint className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-black leading-tight">Dr. Pet</p>
              <p className="truncate text-[10px] text-white/65">
                Recordatorios · Cuenta de empresa
              </p>
            </div>
            <span className="ml-auto rounded-full bg-white/15 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider">
              Auto
            </span>
          </div>

          <div className="space-y-3 bg-[#F1F5EF] px-4 py-5">
            <p className="mx-auto w-fit rounded-full bg-white/80 px-2.5 py-0.5 text-[9px] font-semibold text-brand-gray-500">
              Hoy
            </p>

            <div className="max-w-[92%] rounded-2xl rounded-tl-md border border-brand-gray-200 bg-white px-3.5 py-2.5 shadow-sm">
              <p className="text-[12px] leading-relaxed text-brand-gray-700">
                Hola, María 👋
                <br />
                Recuerda que <strong>Cockie</strong> tiene su segunda vacuna el día{' '}
                <strong>2 de diciembre</strong>. No dejes pasar el tiempo 🐾
              </p>
              <p className="mt-1.5 text-[12px] leading-relaxed text-brand-gray-600">
                Responde <strong>CONFIRMAR</strong> o <strong>REPROGRAMAR</strong>.
              </p>
              <div className="mt-1 flex items-center justify-end gap-1 text-[9px] text-brand-gray-400">
                09:02
                <CheckCheck className="h-3 w-3 text-sky-500" aria-hidden="true" />
              </div>
            </div>

            <div className="ml-auto flex max-w-[78%] justify-end">
              <p className="rounded-2xl rounded-tr-md bg-primary px-3.5 py-2 text-[12px] font-semibold text-white">
                CONFIRMAR ✅
              </p>
            </div>

            <div className="max-w-[92%] rounded-2xl rounded-tl-md border border-brand-gray-200 bg-white px-3.5 py-2.5 shadow-sm">
              <p className="text-[12px] leading-relaxed text-brand-gray-700">
                ¡Listo, María! Tu cita queda confirmada para el <strong>2 de diciembre</strong> a
                las <strong>10:00</strong> en Urdesa. Te esperamos con Cockie.
              </p>
              <div className="mt-1 flex items-center justify-end gap-1 text-[9px] text-brand-gray-400">
                09:03
                <CheckCheck className="h-3 w-3 text-sky-500" aria-hidden="true" />
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-1.5 pt-1">
              <span className="rounded-full bg-white px-2.5 py-1 text-[9px] font-bold text-brand-gray-500 ring-1 ring-brand-gray-200">
                Recordatorio de vacuna
              </span>
              <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[9px] font-bold text-emerald-700 ring-1 ring-emerald-200">
                Cita confirmada
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-7">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary/70">
          Automatización de seguimiento
        </p>
        <h4 className="mt-2 text-headline-sm text-primary">
          Recordatorios que sí llegan al propietario
        </h4>
        <p className="mt-2 text-sm leading-relaxed text-brand-gray/70">
          Kommo puede enviar recordatorios de citas, vacunas y controles sin sumar otra herramienta.
          El equipo ve la respuesta y el estado de la cita en el mismo embudo.
        </p>

        <ol className="mt-5 space-y-3">
          {FLOW.map((step, index) => {
            const Icon = step.icon;

            return (
              <li
                key={step.title}
                className="flex gap-3 rounded-2xl border border-brand-gray-200 bg-white p-3.5"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand-blue-light text-primary">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-brand-gray-700">
                    {String(index + 1).padStart(2, '0')} · {step.title}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-brand-gray-500">
                    {step.detail}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>

        <p className="mt-4 flex items-start gap-2 rounded-2xl bg-brand-yellow-tint px-4 py-3 text-[11px] leading-relaxed text-brand-gray-600">
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          Conversación ilustrativa. El envío requiere consentimiento, plantillas aprobadas y datos
          de cita disponibles; la automatización desde VetPraxis está pendiente de validación.
        </p>
      </div>
    </div>
  );
}
