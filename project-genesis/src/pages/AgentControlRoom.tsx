import { useState } from 'react';
import { AgentCard } from '@/components/agents/AgentCard';
import type { Agent } from '@/types';

const agents: Agent[] = [
  { id: 'opportunity', name: 'Opportunity Discovery Agent', responsibility: 'Identifies viable business opportunities from the challenge.', status: 'Waiting', icon: 'lightbulb' },
  { id: 'market', name: 'Market Research Agent', responsibility: 'Researches markets, competitors and customer segments.', status: 'Waiting', icon: 'chart' },
  { id: 'strategy', name: 'Business Strategy Agent', responsibility: 'Generates competing business models and strategy options.', status: 'Waiting', icon: 'target' },
  { id: 'financial', name: 'Financial Intelligence Agent', responsibility: 'Evaluates financial feasibility and budget allocation.', status: 'Waiting', icon: 'dollar' },
  { id: 'redteam', name: 'Business Red Team Agent', responsibility: 'Stress-tests models and identifies critical risks.', status: 'Waiting', icon: 'shield' },
  { id: 'coordinator', name: 'Innovation Coordinator Agent', responsibility: 'Coordinates all agents and consolidates outputs.', status: 'Waiting', icon: 'sparkles' },
  { id: 'architect', name: 'Product Architect Agent', responsibility: 'Designs product architecture and roadmap.', status: 'Waiting', icon: 'wrench' },
  { id: 'business', name: 'Business Development Agent', responsibility: 'Plans go-to-market strategy, partnerships and growth.', status: 'Waiting', icon: 'code' },
  { id: 'testing', name: 'Testing Agent', responsibility: 'Plans validation and testing coverage.', status: 'Waiting', icon: 'test' },
  { id: 'simulation', name: 'Market Simulation Agent', responsibility: 'Simulates market response and adoption scenarios.', status: 'Waiting', icon: 'line' },
];

export function AgentControlRoom() {
  const [selected, setSelected] = useState<Agent | null>(null);
  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-border bg-card p-6">
        <h2 className="text-xl font-bold">Agent Control Room</h2>
        <p className="mt-1 text-sm text-muted-foreground">Monitor the ten specialized AI agents. Statuses are derived from backend execution — no agent is marked completed before the backend reports it.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {agents.map((a) => <AgentCard key={a.id} agent={a} onView={setSelected} />)}
      </div>
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={() => setSelected(null)}>
          <div className="w-full max-w-lg rounded-xl border border-border bg-card p-6" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-semibold">{selected.name}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{selected.responsibility}</p>
            <p className="mt-3 text-xs text-muted-foreground">Status: {selected.status}</p>
            <button onClick={() => setSelected(null)} className="mt-4 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">Close</button>
          </div>
        </div>
      )}
    </div>
  );
}