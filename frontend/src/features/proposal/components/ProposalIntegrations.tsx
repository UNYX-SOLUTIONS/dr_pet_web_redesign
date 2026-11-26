import { ArrowUpRight, Database, Info, ShieldCheck, Workflow } from 'lucide-react';
import { INTEGRATIONS } from '../data/proposal.data';

const VETPRAXIS_LINKS = [
  { href: 'https://vetpraxis.app/funcionalidades/', label: 'Funcionalidades' },
  { href: 'https://vetpraxis.app/integraciones/', label: 'Integraciones' },
  { href: 'https://vetpraxis.app/precios/', label: 'Planes' },
];

export function ProposalIntegrations() {
  return (
    <section id="integraciones" className="scroll-mt-24 bg-canvas py-16 lg:py-24">
      <div className="container-page">
        <div className="max-w-3xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/10 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            Integración con VetPraxis
          </div>
          <h2 className="text-3xl font-black tracking-tight text-primary sm:text-4xl lg:text-5xl">
            VetPraxis sigue siendo el centro clínico
          </h2>
          <p className="mt-3 text-base leading-relaxed text-brand-gray/75 sm:text-lg">
            La propuesta agrega una capa de atención y automatización, no un reemplazo. Cada
            integración se habilita solo con acceso autorizado, trazabilidad y minimización de
            datos.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          <div className="rounded-3xl border border-brand-gray-200 bg-white p-5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-blue-light text-primary">
              <Workflow className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-3 text-base font-black text-primary">n8n como motor</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-brand-gray/75">
              Orquesta los eventos entre canales, CRM y VetPraxis con acceso autorizado y
              trazabilidad de cada operación.
            </p>
          </div>
          <div className="rounded-3xl border border-brand-gray-200 bg-white p-5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-blue-light text-primary">
              <Database className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-3 text-base font-black text-primary">Datos bajo control</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-brand-gray/75">
              No se presupone acceso a historias clínicas ni se contempla su transferencia al CRM o
              a la IA.
            </p>
          </div>
          <div className="rounded-3xl border border-brand-gray-200 bg-white p-5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-blue-light text-primary">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-3 text-base font-black text-primary">Un solo WhatsApp</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-brand-gray/75">
              Se evita duplicar mensajes o conectar un número de forma incompatible con VetPraxis y
              Kommo.
            </p>
          </div>
        </div>

        <div className="mt-6 overflow-hidden rounded-3xl border border-brand-gray-200 bg-white">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-brand-gray-100 px-5 py-4">
            <h3 className="text-base font-black text-primary">Capacidades por validar</h3>
            <span className="rounded-full bg-amber-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-700 ring-1 ring-amber-200">
              Requiere acceso técnico
            </span>
          </div>

          <div className="hidden md:block">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-brand-gray-100 bg-canvas text-[10px] uppercase tracking-[0.16em] text-brand-gray-400">
                  <th scope="col" className="px-5 py-3 font-bold">
                    Integración potencial
                  </th>
                  <th scope="col" className="px-5 py-3 font-bold">
                    Dependencia
                  </th>
                  <th scope="col" className="px-5 py-3 font-bold">
                    Estado
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-gray-100">
                {INTEGRATIONS.map((row) => (
                  <tr key={row.capability} className="transition-colors hover:bg-canvas/60">
                    <th
                      scope="row"
                      className="px-5 py-3 text-left font-semibold text-brand-gray-700"
                    >
                      {row.capability}
                    </th>
                    <td className="px-5 py-3 text-brand-gray-500">{row.dependency}</td>
                    <td className="px-5 py-3">
                      <span className="inline-flex rounded-full bg-amber-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-700 ring-1 ring-amber-200">
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ul className="divide-y divide-brand-gray-100 md:hidden">
            {INTEGRATIONS.map((row) => (
              <li key={row.capability} className="px-4 py-3.5">
                <p className="text-sm font-bold text-brand-gray-700">{row.capability}</p>
                <p className="mt-0.5 text-xs text-brand-gray-500">{row.dependency}</p>
                <span className="mt-1.5 inline-flex rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-700 ring-1 ring-amber-200">
                  {row.status}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-12">
          <div className="flex items-start gap-3 rounded-3xl bg-brand-yellow-tint p-5 lg:col-span-8">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-brand-gray-600" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-brand-gray-700">
              No se dispone de documentación técnica oficial de API ni de credenciales de prueba
              verificadas para este proyecto. Las capacidades concretas y el plan de Dr. Pet deben
              confirmarse con VetPraxis antes de comprometer la integración.
            </p>
          </div>

          <div className="rounded-3xl border border-brand-gray-200 bg-white p-5 lg:col-span-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-gray-400">
              Referencias
            </p>
            <ul className="mt-2 space-y-1.5">
              {VETPRAXIS_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-brand-blue-deep"
                  >
                    VetPraxis · {link.label}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
