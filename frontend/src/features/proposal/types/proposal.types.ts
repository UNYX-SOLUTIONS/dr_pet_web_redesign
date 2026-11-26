import type { LucideIcon } from 'lucide-react';

export type SolutionId = 'ai' | 'crm' | 'web' | 'lobby';

export type WebOptionId = 'landing' | 'commerce';

export interface ProposalSolution {
  id: SolutionId;
  name: string;
  kicker: string;
  icon: LucideIcon;
  summary: string;
  capabilities: string[];
  outcomes: string[];
  investment: string;
  recurring: string;
  badge: string;
}

export interface WebOption {
  id: WebOptionId;
  name: string;
  tagline: string;
  implementation: number;
  annualService: number;
  datafastCertification: number;
  datafastAnnual: number;
  features: string[];
  includes: string;
  note: string;
}

export interface AiExchange {
  question: string;
  answer: string;
}

export interface ProposalBenefit {
  icon: LucideIcon;
  title: string;
  description: string;
  solutions: SolutionId[];
}

export interface IntegrationRow {
  capability: string;
  dependency: string;
  status: string;
}

export interface ProposalPhase {
  title: string;
  description: string;
  items: string[];
}

export interface PackageSelection {
  ai: boolean;
  crm: boolean;
  web: WebOptionId | 'none';
  lobby: boolean;
  lobbyEquipment: boolean;
  kommoUsers: number;
}

export interface PackagePreset {
  id: string;
  label: string;
  description: string;
  selection: PackageSelection;
}

export interface EstimateLine {
  id: string;
  label: string;
  detail?: string;
  amount: number;
}

export interface PackageEstimate {
  initialLines: EstimateLine[];
  monthlyUnixLines: EstimateLine[];
  monthlyLicenseLines: EstimateLine[];
  annualLines: EstimateLine[];
  initialTotal: number;
  monthlyUnixTotal: number;
  monthlyLicenseTotal: number;
  monthlyTotal: number;
  annualTotal: number;
  firstYearTotal: number;
  recurringYearTotal: number;
  transactionFee: number | null;
}
