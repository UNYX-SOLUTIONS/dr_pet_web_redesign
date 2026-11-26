import {
  Bot,
  Cable,
  Clock,
  Database,
  Globe,
  HeartPulse,
  Layers,
  MessageSquare,
  Monitor,
  ShieldCheck,
  ShoppingBag,
  Stethoscope,
  TrendingUp,
  Tv,
  Users,
  Volume2,
  Wallet,
  Workflow,
  Wrench,
} from 'lucide-react';
import type {
  AiExchange,
  IntegrationRow,
  PackagePreset,
  PackageSelection,
  ProposalBenefit,
  ProposalPhase,
  ProposalSolution,
} from '../types/proposal.types';

export const PROPOSAL_META = {
  client: 'Dr. Pet',
  provider: 'UNYX SOLUTIONS S.A.S.',
  version: 'Versión 3',
  period: 'Noviembre de 2026',
  disclaimer:
    'Documento preliminar para revisión. No constituye una cotización definitiva hasta confirmar alcance, integraciones y condiciones.',
} as const;

export const PRICING = {
  ai: { implementation: 1500, monthly: 90 },
  crm: { implementation: 500, monthly: 30, licensePerUser: 30 },
  lobby: { implementation: 650, monthly: 40, equipment: 2340 },
  web: {
    landing: {
      implementation: 300,
      annualService: 144,
      datafastCertification: 0,
      datafastAnnual: 0,
    },
    commerce: {
      implementation: 850,
      annualService: 360,
      datafastCertification: 80,
      datafastAnnual: 144,
    },
  },
} as const;

export const TRANSACTION_FEE = 0.2;

export const SOLUTIONS: ProposalSolution[] = [
  {
    id: 'ai',
    name: 'Dr. Pet AI',
    kicker: 'Asesor virtual 24/7',
    icon: Bot,
    badge: 'Atención continua',
    summary:
      'Un asesor virtual entrenado con la información aprobada de Dr. Pet que responde consultas, orienta a la sede adecuada y deriva a una persona cuando la conversación lo requiere.',
    capabilities: [
      'Atención automatizada 24/7 de horarios, sucursales, servicios y preguntas frecuentes.',
      'Orientación hacia la sede más cercana según ubicación, horarios y disponibilidad conocida.',
      'Orientación inicial de emergencias con protocolos aprobados y derivación inmediata.',
      'Derivación a atención humana e integración con los canales contratados.',
      'Plataforma de conocimiento incluida: sedes, horarios, servicios, FAQs y criterios de derivación.',
      'Monitoreo de consumo y alertas presupuestarias.',
    ],
    outcomes: [
      'Respuesta inmediata incluso fuera de horario.',
      'Menos consultas repetitivas para recepción y Call Center.',
      'Mensajes alineados a los protocolos y al tono de marca de Dr. Pet.',
    ],
    investment: 'Implementación $1.500',
    recurring: '$90 / mes',
  },
  {
    id: 'crm',
    name: 'Dr. Pet CRM',
    kicker: 'Kommo omnicanal',
    icon: MessageSquare,
    badge: 'Un solo equipo',
    summary:
      'WhatsApp, redes sociales y correo en una sola bandeja, con responsables, embudos de atención y automatizaciones de seguimiento para que ninguna conversación quede suelta.',
    capabilities: [
      'Centralización de WhatsApp, Instagram, Facebook, TikTok y correo según conectores y planes.',
      'Gestión de contactos, conversaciones, responsables y embudos de atención.',
      'Automatización de seguimientos, recordatorios y promociones con consentimiento.',
      'Recordatorios de citas, vacunas y controles cuando los datos estén disponibles.',
      'Integración con el asesor virtual y reportes de atención.',
      'Correos salientes mediante la funcionalidad existente de Kommo.',
    ],
    outcomes: [
      'Una sola bandeja para todo el equipo de atención.',
      'Cada contacto con responsable y próximo paso claro.',
      'Seguimiento comercial y de fidelización sin depender de la memoria.',
    ],
    investment: 'Implementación $500',
    recurring: '$30 / mes + licencias',
  },
  {
    id: 'web',
    name: 'Dr. Pet Web',
    kicker: 'Landing o e-commerce',
    icon: Globe,
    badge: 'Alternativas excluyentes',
    summary:
      'Dos caminos según el objetivo de Dr. Pet: una presencia digital renovada para generar confianza o una tienda en línea con catálogo y pagos para abrir un nuevo canal de venta.',
    capabilities: [
      'Diseño adaptable, cálido y profesional para drpet.com.ec.',
      'Servicios, especialidades, sucursales, horarios, mapas, promociones y novedades.',
      'SEO básico, rendimiento, SSL y accesos a WhatsApp y redes sociales.',
      'Integración con IA y CRM si se contratan; enlace de agenda VetPraxis si está habilitado.',
      'E-commerce: catálogo, búsqueda, filtros, carrito, pedidos y panel administrativo.',
      'Botón de pago Datafast sujeto a certificación y contratación del proveedor.',
    ],
    outcomes: [
      'Una primera impresión digital a la altura de la clínica.',
      'Más confianza antes de la visita presencial.',
      'Un canal adicional de venta para pet shop y farmacia.',
    ],
    investment: 'Landing $300 · E-commerce $850',
    recurring: '$144 o $360 / año',
  },
  {
    id: 'lobby',
    name: 'Smart Lobby',
    kicker: 'Turnos y experiencia en sala',
    icon: Monitor,
    badge: 'Experiencia presencial',
    summary:
      'Un sistema de turnos y una pantalla para la sala de espera que ordena la atención, reduce interrupciones en recepción y comunica los llamados de forma clara y consistente.',
    capabilities: [
      'Registro de llegadas, turnos, pacientes en espera, llamados y asistencia.',
      'Asignación de consultorios y actualización de estados de atención.',
      'Pantalla de lobby con turnos, avisos y contenido institucional o promocional.',
      'Anuncios automáticos por voz con tecnología local, sin API de voz de pago prevista.',
      'Indicadores de tiempo de espera, atención y demanda según datos disponibles.',
      'Priorización de emergencias por personal autorizado, con identificadores mínimos.',
    ],
    outcomes: [
      'Sala de espera más ordenada y predecible.',
      'Menos interrupciones y llamados manuales en recepción.',
      'Una experiencia presencial coherente con la marca Dr. Pet.',
    ],
    investment: 'Implementación $650',
    recurring: '$40 / mes + equipamiento',
  },
];

export const WEB_OPTIONS = [
  {
    id: 'landing',
    name: 'Landing Page',
    tagline: 'Presencia digital profesional para generar confianza y facilitar el contacto.',
    implementation: PRICING.web.landing.implementation,
    annualService: PRICING.web.landing.annualService,
    datafastCertification: 0,
    datafastAnnual: 0,
    features: [
      'Información institucional, servicios y especialidades.',
      'Sedes, horarios, mapas, promociones y novedades.',
      'Accesos a WhatsApp y redes sociales.',
      'SEO básico, rendimiento y SSL.',
      'Integración con IA y CRM si se contratan.',
      'Enlace de agenda VetPraxis si está habilitado.',
    ],
    includes:
      'La anualidad incluye hosting, SSL, respaldos, mantenimiento correctivo, seguridad y soporte remoto de funcionalidades existentes.',
    note: 'No incluye nuevos módulos, rediseños ni administración de contenidos.',
  },
  {
    id: 'commerce',
    name: 'E-commerce',
    tagline: 'Todo lo de la Landing, más catálogo, carrito, pedidos y pagos en línea.',
    implementation: PRICING.web.commerce.implementation,
    annualService: PRICING.web.commerce.annualService,
    datafastCertification: PRICING.web.commerce.datafastCertification,
    datafastAnnual: PRICING.web.commerce.datafastAnnual,
    features: [
      'Todo lo incluido en la Landing Page.',
      'Catálogo por categorías y marcas, con búsqueda y filtros.',
      'Fichas, precios, promociones y disponibilidad.',
      'Carrito, registro de clientes y pedidos.',
      'Retiro en sucursal o entrega a domicilio según configuración.',
      'Panel de productos, inventario web, pedidos y reportes básicos.',
      'Botón de pago Datafast, sujeto a certificación.',
    ],
    includes:
      'La anualidad incluye hosting, SSL, respaldos, mantenimiento correctivo, seguridad y soporte remoto de funcionalidades existentes.',
    note: 'Sincronización con VetPraxis por cotizar. No incluye facturación electrónica automatizada, carga masiva ni logística avanzada.',
  },
] as const;

export const AI_EXCHANGES: AiExchange[] = [
  {
    question: '¿Dónde queda la sede de Urdesa?',
    answer:
      'La sede Urdesa está en Circunvalación Sur 216, entre Todos los Santos y Calle Única. Puedo compartirte el mapa y los canales de contacto de esa sede. ¿Quieres que te oriente con otra ubicación?',
  },
  {
    question: 'Quiero agendar una cita para mi mascota',
    answer:
      'Puedo ayudarte a identificar la sede y el servicio que necesitas. El agendamiento en línea se habilita cuando la agenda de VetPraxis esté conectada; mientras tanto, te derivo con el equipo de la sede para confirmar disponibilidad.',
  },
  {
    question: 'Mi mascota tiene una emergencia',
    answer:
      'Te derivo de inmediato con el equipo. Emergencias: Urdesa 098 636 3000 · El Dorado 096 252 3743 · Vía a la Costa 099 841 7725. Si la situación es crítica, llama ahora a la sede más cercana. Esta orientación no sustituye al veterinario ni emite diagnósticos.',
  },
];

export const BENEFITS: ProposalBenefit[] = [
  {
    icon: Clock,
    title: 'Atención que no duerme',
    description:
      'Consultas frecuentes resueltas a cualquier hora, con derivación humana cuando la conversación lo necesita.',
    solutions: ['ai'],
  },
  {
    icon: Users,
    title: 'Menos carga en recepción',
    description:
      'La información repetitiva y los llamados de sala dejan de consumir el tiempo del equipo presencial.',
    solutions: ['ai', 'lobby'],
  },
  {
    icon: MessageSquare,
    title: 'Ninguna conversación perdida',
    description:
      'Todos los canales en una bandeja, con responsable, embudo y seguimiento para cada contacto.',
    solutions: ['crm'],
  },
  {
    icon: ShoppingBag,
    title: 'Más confianza antes de venir',
    description:
      'Una web clara, cálida y rápida que transmite la calidad de la clínica desde la primera búsqueda.',
    solutions: ['web'],
  },
  {
    icon: HeartPulse,
    title: 'Una sala más tranquila',
    description:
      'Turnos, llamados y pantalla ordenan la espera y reducen la fricción en el momento presencial.',
    solutions: ['lobby'],
  },
  {
    icon: TrendingUp,
    title: 'Decisiones con datos',
    description:
      'Reportes de atención, tiempos de espera y demanda para ajustar horarios, personal y campañas.',
    solutions: ['ai', 'crm', 'lobby'],
  },
];

export const INTEGRATIONS: IntegrationRow[] = [
  {
    capability: 'Enlace de agenda desde la web',
    dependency: 'Portal de reservas habilitado',
    status: 'Por validar',
  },
  {
    capability: 'Consulta de citas y disponibilidad desde la IA',
    dependency: 'API de lectura y autenticación',
    status: 'Por validar',
  },
  {
    capability: 'Agendamiento desde WhatsApp',
    dependency: 'API de escritura y reglas de agenda',
    status: 'Por validar',
  },
  {
    capability: 'Sincronización de contactos con Kommo',
    dependency: 'API, permisos y deduplicación',
    status: 'Por validar',
  },
  {
    capability: 'Recordatorios de citas y vacunas',
    dependency: 'Datos y eventos autorizados',
    status: 'Por validar',
  },
  {
    capability: 'Confirmación de asistencia',
    dependency: 'Actualización de estados vía API',
    status: 'Por validar',
  },
  {
    capability: 'Pantalla y voz de turnos',
    dependency: 'Eventos o consulta de estados',
    status: 'Por validar',
  },
  {
    capability: 'Seguimiento posconsulta',
    dependency: 'Eventos de finalización',
    status: 'Por validar',
  },
];

export const PHASES: ProposalPhase[] = [
  {
    title: 'Diagnóstico y validación',
    description:
      'Confirmamos el alcance real de cada solución y el estado de acceso a VetPraxis antes de comprometer fechas.',
    items: [
      'Plan de VetPraxis, módulos activos y credenciales de prueba.',
      'Canales, números de WhatsApp y coexistencia con la operación actual.',
      'Sedes, consultorios y flujo de atención presencial.',
      'Protocolos veterinarios, privacidad y responsables de datos.',
    ],
  },
  {
    title: 'Configuración',
    description:
      'Se construye cada módulo sobre información aprobada por Dr. Pet y se integra la capa de automatización.',
    items: [
      'Base de conocimiento del asesor virtual y criterios de derivación.',
      'Embudos, responsables y automatizaciones en Kommo.',
      'Sitio web o e-commerce, según la alternativa elegida.',
      'Turnos, pantalla y anuncios de Smart Lobby.',
    ],
  },
  {
    title: 'Pruebas y lanzamiento',
    description:
      'Validamos con el equipo de Dr. Pet en condiciones reales antes de abrir cada canal a los clientes.',
    items: [
      'Pilotos de conversación y revisión de respuestas.',
      'Pruebas de reproducción de voz y compatibilidad de equipos.',
      'Certificación Datafast, si se contrata e-commerce.',
      'Aprobación de contenidos y activación por etapas.',
    ],
  },
  {
    title: 'Operación y soporte',
    description:
      'La mensualidad cubre la operación de lo contratado, con mejoras fuera de alcance cotizadas aparte.',
    items: [
      'Monitoreo, respaldos y mantenimiento correctivo.',
      'Actualizaciones de seguridad y soporte remoto.',
      'Revisión de consumos y presupuestos de IA y WhatsApp.',
      'Reportes de atención y evolución del servicio.',
    ],
  },
];

export const MONTHLY_INCLUDES = [
  'Hosting de las soluciones contratadas.',
  'Monitoreo y respaldos.',
  'Mantenimiento correctivo y actualizaciones de seguridad.',
  'Soporte remoto dentro del alcance acordado.',
];

export const WEB_INCLUDES = [
  'Hosting, SSL y respaldos.',
  'Mantenimiento correctivo y seguridad.',
  'Soporte remoto de funcionalidades existentes.',
];

export const NOT_INCLUDED = [
  'Nuevos módulos, complementos o rediseños.',
  'Integraciones adicionales fuera del alcance.',
  'Administración del catálogo o de contenidos por UNYX.',
  'Equipos adicionales, visitas presenciales o ampliaciones.',
  'Adecuaciones eléctricas o de red y consumibles.',
];

export const PAYMENT_TERMS = [
  {
    title: '30% de anticipo',
    detail: 'Al confirmar el alcance y aprobar la propuesta.',
  },
  {
    title: '30% en entrega para validación',
    detail: 'Con los módulos listos para las pruebas de Dr. Pet.',
  },
  {
    title: '40% en puesta en producción',
    detail: 'Al activar las soluciones contratadas.',
  },
  {
    title: 'Mensualidad desde la activación',
    detail: 'Permanencia inicial de 12 meses para el paquete integral.',
  },
];

export const CONSUMPTION_NOTES = [
  {
    concept: 'OpenAI API',
    detail: 'Consumo efectivo de tokens y modelo, con presupuesto y alertas configurables.',
  },
  {
    concept: 'WhatsApp Business API',
    detail: 'Según consumo efectivo y tarifas aplicables del proveedor.',
  },
  {
    concept: 'Licencias Kommo',
    detail: '$30 por usuario/mes, además de la mensualidad de configuración y automatización.',
  },
  {
    concept: 'Datafast (solo e-commerce)',
    detail: '$0,20 por transacción aprobada o negada, más cargos bancarios por confirmar.',
  },
  {
    concept: 'Correos y voz',
    detail: 'Sin costo adicional previsto; la voz queda sujeta a pruebas de compatibilidad.',
  },
];

export const BUDGET_CONTROL = [
  'Presupuestos independientes para OpenAI y WhatsApp definidos por Dr. Pet.',
  'Alertas al 70% y 90% del presupuesto autorizado.',
  'Bloqueo preventivo de nuevas operaciones facturables controladas por UNYX al alcanzar el límite.',
  'Facturación del consumo efectivo, no del presupuesto asignado.',
  'Ampliaciones siempre con autorización de Dr. Pet.',
];

export const LOBBY_EQUIPMENT = [
  {
    id: 'kiosco',
    name: 'Kiosco GP215B',
    detail: 'Windows · registro de llegada y turno digital o impreso.',
    price: 1600,
    icon: Monitor,
  },
  {
    id: 'tv',
    name: 'Smart TV 43”',
    detail: 'Pantalla de turnos, avisos y contenido institucional.',
    price: 385,
    icon: Tv,
  },
  {
    id: 'parlante',
    name: 'Parlante activo ambiental',
    detail: 'Anuncios por voz con tecnología local.',
    price: 140,
    icon: Volume2,
  },
  {
    id: 'accesorios',
    name: 'Soporte, cables y accesorios',
    detail: 'Montaje de TV, cableado y accesorios de instalación.',
    price: 65,
    icon: Cable,
  },
  {
    id: 'instalacion',
    name: 'Instalación y configuración física',
    detail: 'Puesta en marcha en la sucursal.',
    price: 150,
    icon: Wrench,
  },
];

export const INTEGRAL_SELECTION: PackageSelection = {
  ai: true,
  crm: true,
  web: 'landing',
  lobby: true,
  lobbyEquipment: true,
  kommoUsers: 3,
};

export const PACKAGE_PRESETS: PackagePreset[] = [
  {
    id: 'integral',
    label: 'Paquete integral',
    description: 'IA, CRM, web y Smart Lobby con equipamiento para una sucursal.',
    selection: INTEGRAL_SELECTION,
  },
  {
    id: 'atencion',
    label: 'Atención inteligente',
    description: 'IA y CRM para automatizar la conversación y el seguimiento.',
    selection: {
      ai: true,
      crm: true,
      web: 'none',
      lobby: false,
      lobbyEquipment: false,
      kommoUsers: 3,
    },
  },
  {
    id: 'digital',
    label: 'Presencia digital',
    description: 'Solo landing page para renovar la presencia de drpet.com.ec.',
    selection: {
      ai: false,
      crm: false,
      web: 'landing',
      lobby: false,
      lobbyEquipment: false,
      kommoUsers: 1,
    },
  },
];

export const TRUST_ITEMS = [
  { icon: Stethoscope, label: 'VetPraxis intacto', detail: 'Fuente clínica y de agenda' },
  { icon: Layers, label: '4 soluciones modulares', detail: 'Contrata por etapas' },
  { icon: ShieldCheck, label: 'Datos protegidos', detail: 'Sin historias clínicas en el CRM' },
  { icon: Wallet, label: 'Presupuesto controlado', detail: 'Alertas de consumo' },
];

export const ARCHITECTURE_ITEMS = [
  { icon: Bot, label: 'Dr. Pet AI', detail: 'Atención 24/7' },
  { icon: MessageSquare, label: 'Kommo CRM', detail: 'Conversaciones y seguimiento' },
  { icon: Globe, label: 'Dr. Pet Web', detail: 'Presencia o e-commerce' },
  { icon: Monitor, label: 'Smart Lobby', detail: 'Turnos y sala de espera' },
];

export const INTEGRATION_LAYER_ITEMS = [
  { icon: Workflow, label: 'n8n', detail: 'Motor de integración' },
  { icon: Database, label: 'VetPraxis', detail: 'Datos clínicos y agenda' },
];
