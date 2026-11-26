import { PRICING, TRANSACTION_FEE } from '../data/proposal.data';
import type { EstimateLine, PackageEstimate, PackageSelection } from '../types/proposal.types';

const usdFormatter = new Intl.NumberFormat('es-EC', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

export function formatUsd(value: number): string {
  return usdFormatter.format(value);
}

function sum(lines: EstimateLine[]): number {
  return lines.reduce((total, line) => total + line.amount, 0);
}

export function calculateEstimate(selection: PackageSelection): PackageEstimate {
  const initialLines: EstimateLine[] = [];
  const monthlyUnixLines: EstimateLine[] = [];
  const monthlyLicenseLines: EstimateLine[] = [];
  const annualLines: EstimateLine[] = [];

  if (selection.ai) {
    initialLines.push({
      id: 'ai-implementation',
      label: 'Dr. Pet AI',
      detail: 'Implementación y conocimiento',
      amount: PRICING.ai.implementation,
    });
    monthlyUnixLines.push({
      id: 'ai-monthly',
      label: 'Dr. Pet AI',
      detail: 'Operación mensual',
      amount: PRICING.ai.monthly,
    });
  }

  if (selection.crm) {
    initialLines.push({
      id: 'crm-implementation',
      label: 'Kommo CRM',
      detail: 'Configuración y automatización',
      amount: PRICING.crm.implementation,
    });
    monthlyUnixLines.push({
      id: 'crm-monthly',
      label: 'Kommo CRM',
      detail: 'Operación mensual',
      amount: PRICING.crm.monthly,
    });

    const users = Math.max(1, selection.kommoUsers);
    monthlyLicenseLines.push({
      id: 'crm-licenses',
      label: 'Licencias Kommo',
      detail: `${users} ${users === 1 ? 'usuario' : 'usuarios'} × $30`,
      amount: users * PRICING.crm.licensePerUser,
    });
  }

  if (selection.web === 'landing') {
    initialLines.push({
      id: 'web-implementation',
      label: 'Landing Page',
      detail: 'Implementación',
      amount: PRICING.web.landing.implementation,
    });
    annualLines.push({
      id: 'web-annual',
      label: 'Landing Page',
      detail: 'Servicio anual anticipado',
      amount: PRICING.web.landing.annualService,
    });
  }

  if (selection.web === 'commerce') {
    initialLines.push({
      id: 'web-implementation',
      label: 'E-commerce',
      detail: 'Implementación',
      amount: PRICING.web.commerce.implementation,
    });
    initialLines.push({
      id: 'datafast-certification',
      label: 'Certificación Datafast',
      detail: 'Pago único',
      amount: PRICING.web.commerce.datafastCertification,
    });
    annualLines.push({
      id: 'web-annual',
      label: 'Dr. Pet Commerce',
      detail: 'Servicio anual anticipado',
      amount: PRICING.web.commerce.annualService,
    });
    annualLines.push({
      id: 'datafast-annual',
      label: 'Conexión Datafast',
      detail: 'Derecho anual',
      amount: PRICING.web.commerce.datafastAnnual,
    });
  }

  if (selection.lobby) {
    initialLines.push({
      id: 'lobby-implementation',
      label: 'Smart Lobby',
      detail: 'Implementación de software',
      amount: PRICING.lobby.implementation,
    });
    monthlyUnixLines.push({
      id: 'lobby-monthly',
      label: 'Smart Lobby',
      detail: 'Operación mensual',
      amount: PRICING.lobby.monthly,
    });

    if (selection.lobbyEquipment) {
      initialLines.push({
        id: 'lobby-equipment',
        label: 'Equipamiento Smart Lobby',
        detail: 'Kiosco, TV, parlante e instalación',
        amount: PRICING.lobby.equipment,
      });
    }
  }

  const initialTotal = sum(initialLines);
  const monthlyUnixTotal = sum(monthlyUnixLines);
  const monthlyLicenseTotal = sum(monthlyLicenseLines);
  const monthlyTotal = monthlyUnixTotal + monthlyLicenseTotal;
  const annualTotal = sum(annualLines);

  return {
    initialLines,
    monthlyUnixLines,
    monthlyLicenseLines,
    annualLines,
    initialTotal,
    monthlyUnixTotal,
    monthlyLicenseTotal,
    monthlyTotal,
    annualTotal,
    firstYearTotal: initialTotal + annualTotal + monthlyTotal * 12,
    recurringYearTotal: annualTotal + monthlyTotal * 12,
    transactionFee: selection.web === 'commerce' ? TRANSACTION_FEE : null,
  };
}

export function buildSummaryText(selection: PackageSelection, estimate: PackageEstimate): string {
  if (estimate.initialLines.length === 0 && estimate.annualLines.length === 0) {
    return 'Propuesta Dr. Pet — aun no hay soluciones seleccionadas.';
  }

  const lines: string[] = ['Propuesta Dr. Pet — resumen del paquete', ''];

  if (estimate.initialLines.length > 0) {
    lines.push('Inversión inicial:');
    estimate.initialLines.forEach((line) => {
      lines.push(
        `- ${line.label}${line.detail ? ` (${line.detail})` : ''}: ${formatUsd(line.amount)}`
      );
    });
    lines.push('');
  }

  if (estimate.monthlyUnixTotal > 0) {
    lines.push(`Mensualidad UNYX: ${formatUsd(estimate.monthlyUnixTotal)} / mes`);
  }

  if (estimate.monthlyLicenseTotal > 0) {
    lines.push(
      `Licencias Kommo (${selection.kommoUsers} × $30): ${formatUsd(estimate.monthlyLicenseTotal)} / mes`
    );
  }

  if (estimate.annualTotal > 0) {
    lines.push(`Anualidad web y Datafast: ${formatUsd(estimate.annualTotal)} / año`);
  }

  lines.push('', `Total fijo primer año: ${formatUsd(estimate.firstYearTotal)}`);
  lines.push(`Renovación desde el segundo año: ${formatUsd(estimate.recurringYearTotal)}`);

  if (estimate.transactionFee !== null) {
    lines.push('Datafast: adicional $0,20 por transacción aprobada o negada.');
  }

  lines.push('', 'Valores en USD + IVA. Sin consumos variables de OpenAI o WhatsApp.');

  return lines.join('\n');
}
