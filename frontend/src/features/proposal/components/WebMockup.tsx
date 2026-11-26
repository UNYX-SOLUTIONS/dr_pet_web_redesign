import Image from 'next/image';
import {
  Bone,
  MapPin,
  PawPrint,
  Pill,
  ScanLine,
  Search,
  ShoppingCart,
  Sparkles,
  Stethoscope,
} from 'lucide-react';

const PRODUCTS = [
  {
    name: 'Alimento premium 3 kg',
    price: '$24,90',
    icon: Bone,
    tone: 'bg-brand-yellow-tint text-brand-gray-600',
  },
  {
    name: 'Shampoo dermatológico',
    price: '$12,50',
    icon: Sparkles,
    tone: 'bg-brand-blue-light text-primary',
  },
  {
    name: 'Juguete mordedor',
    price: '$6,90',
    icon: PawPrint,
    tone: 'bg-rose-50 text-rose-500',
  },
  {
    name: 'Vitaminas articulares',
    price: '$18,75',
    icon: Pill,
    tone: 'bg-emerald-50 text-emerald-600',
  },
];

const SERVICES = [
  { icon: Stethoscope, label: 'Consulta' },
  { icon: ScanLine, label: 'Diagnóstico' },
  { icon: MapPin, label: 'Sedes' },
];

function BrowserChrome({
  path,
  label,
  children,
}: {
  path: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className="overflow-hidden rounded-2xl border border-brand-gray-200 bg-white shadow-sm"
    >
      <div
        className="flex items-center gap-1.5 border-b border-brand-gray-200 bg-brand-gray-100 px-3 py-2"
        aria-hidden="true"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
        <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
        <span className="ml-2 flex-1 truncate rounded-md bg-white px-2 py-0.5 text-[8px] text-brand-gray-400">
          {path}
        </span>
      </div>
      <div aria-hidden="true">{children}</div>
    </div>
  );
}

function LandingPreview() {
  return (
    <div className="bg-white">
      <div className="flex items-center justify-between gap-2 border-b border-brand-gray-100 px-3 py-2">
        <Image
          src="/images/brand/logo.png"
          alt=""
          width={451}
          height={232}
          className="h-4 w-auto"
        />
        <div className="flex items-center gap-2 text-[7px] font-bold uppercase tracking-wide text-brand-gray-400">
          <span>Inicio</span>
          <span>Servicios</span>
          <span>Sedes</span>
        </div>
        <span className="rounded-full bg-accent px-2 py-1 text-[7px] font-black text-brand-gray-700">
          Agendar
        </span>
      </div>

      <div className="grid grid-cols-2 items-center gap-2 px-3 py-3">
        <div>
          <p className="text-[6px] font-bold uppercase tracking-[0.18em] text-primary/60">
            Clínica veterinaria
          </p>
          <p className="mt-1 text-[14px] font-black leading-[1.05] text-primary">
            Quiérelo por completo.
          </p>
          <p className="mt-1 text-[7px] leading-relaxed text-brand-gray-500">
            Tres sedes en Guayaquil, especialidades y emergencias.
          </p>
          <div className="mt-2 flex flex-wrap gap-1">
            <span className="rounded-full bg-primary px-2 py-1 text-[6px] font-bold text-white">
              Ver servicios
            </span>
            <span className="rounded-full border border-primary/20 px-2 py-1 text-[6px] font-bold text-primary">
              WhatsApp
            </span>
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-brand-blue-light">
          <Image
            src="/images/hero/drpet-pets.jpg"
            alt=""
            width={1280}
            height={1024}
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-1.5 px-3 pb-3">
        {SERVICES.map((service) => {
          const Icon = service.icon;

          return (
            <div
              key={service.label}
              className="flex items-center gap-1.5 rounded-lg bg-canvas px-2 py-1.5"
            >
              <Icon className="h-3 w-3 text-primary" />
              <span className="text-[7px] font-bold text-brand-gray-600">{service.label}</span>
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between bg-brand-blue-900 px-3 py-1.5 text-[6px] font-semibold text-white/70">
        <span>Plan Consentido Protegido</span>
        <span>3 sedes · Emergencias 24/7</span>
      </div>
    </div>
  );
}

function CommercePreview() {
  return (
    <div className="bg-white">
      <div className="flex items-center gap-2 border-b border-brand-gray-100 px-3 py-2">
        <Image
          src="/images/brand/logo.png"
          alt=""
          width={451}
          height={232}
          className="h-4 w-auto"
        />
        <div className="flex flex-1 items-center gap-1 rounded-full bg-canvas px-2 py-1 text-[7px] text-brand-gray-400">
          <Search className="h-2.5 w-2.5" />
          Buscar productos
        </div>
        <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-primary text-white">
          <ShoppingCart className="h-3 w-3" />
          <span className="absolute -right-1 -top-1 flex h-3 w-3 items-center justify-center rounded-full bg-accent text-[6px] font-black text-brand-gray-700">
            2
          </span>
        </span>
      </div>

      <div className="mx-3 mt-2 rounded-lg bg-gradient-to-r from-brand-blue-900 to-brand-blue-700 px-3 py-2 text-white">
        <p className="text-[8px] font-black">10% en tu primera compra online</p>
        <p className="text-[6px] text-white/60">Retiro en sucursal o entrega a domicilio.</p>
      </div>

      <div className="flex gap-1 px-3 pt-2">
        {['Todos', 'Alimentos', 'Farmacia', 'Juguetes'].map((category, index) => (
          <span
            key={category}
            className={
              index === 0
                ? 'rounded-full bg-primary px-2 py-0.5 text-[6px] font-bold text-white'
                : 'rounded-full border border-brand-gray-200 px-2 py-0.5 text-[6px] font-semibold text-brand-gray-500'
            }
          >
            {category}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-1.5 px-3 py-2">
        {PRODUCTS.map((product) => {
          const Icon = product.icon;

          return (
            <div key={product.name} className="rounded-lg border border-brand-gray-100 p-1.5">
              <div className={`flex h-8 items-center justify-center rounded-md ${product.tone}`}>
                <Icon className="h-4 w-4" />
              </div>
              <p className="mt-1 line-clamp-2 text-[6px] font-bold leading-tight text-brand-gray-600">
                {product.name}
              </p>
              <div className="mt-0.5 flex items-center justify-between">
                <span className="text-[7px] font-black text-brand-gray-700">{product.price}</span>
                <span className="rounded-full bg-accent px-1.5 py-0.5 text-[6px] font-black text-brand-gray-700">
                  +
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between border-t border-brand-gray-100 px-3 py-1.5 text-[6px] font-semibold text-brand-gray-400">
        <span>Retiro en sucursal · Delivery</span>
        <span className="rounded-full bg-brand-blue-light px-1.5 py-0.5 text-[6px] font-bold text-primary">
          Pago Datafast
        </span>
      </div>
    </div>
  );
}

export function WebMockup({ variant }: { variant: 'landing' | 'commerce' }) {
  return (
    <BrowserChrome
      path={variant === 'landing' ? 'drpet.com.ec' : 'tienda.drpet.com.ec'}
      label={
        variant === 'landing'
          ? 'Vista previa de la Landing Page de Dr. Pet'
          : 'Vista previa de la tienda en línea de Dr. Pet'
      }
    >
      {variant === 'landing' ? <LandingPreview /> : <CommercePreview />}
    </BrowserChrome>
  );
}
