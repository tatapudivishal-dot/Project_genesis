export type AgentStatus = 'Waiting' | 'Running' | 'Completed' | 'Failed';

export interface Agent {
  id: string; name: string; responsibility: string;
  status: AgentStatus; outputPreview?: string; icon: string;
}
export interface BusinessModel {
  id: string; name: string; description: string; targetAudience: string;
  revenueModel: string; valueProposition: string; advantages: string[];
  disadvantages: string[]; score?: number | null; isIllustrative?: boolean;
}
export interface OpportunityRequest { challenge: string; budget: number; }
export type OpportunityResponse = Record<string, unknown>;
export interface BudgetAllocation { label: string; value: number; color: string; }
export interface RevenuePoint { month: string; revenue: number; expenses: number; }