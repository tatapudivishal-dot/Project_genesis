import axios from 'axios';
import type { OpportunityRequest, OpportunityResponse } from '@/types';

const api = axios.create({
  baseURL: 'http://localhost:8000',
  timeout: 30000,
  headers: { 'Content-Type': 'application/json' },
});

export async function submitOpportunity(payload: OpportunityRequest): Promise<OpportunityResponse> {
  const { data } = await api.post<OpportunityResponse>('/api/opportunity', payload);
  return data;
}
export async function runGenesis(payload: OpportunityRequest) { return (await api.post('/api/run-genesis', payload)).data; }
export async function getAgentStatus() { return (await api.get('/api/agents/status')).data; }
export async function getBusinessModels() { return (await api.get('/api/business-models')).data; }
export async function getFinancialAnalysis() { return (await api.get('/api/financial-analysis')).data; }
export default api;