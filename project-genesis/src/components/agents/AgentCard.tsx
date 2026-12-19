import { ArrowRight, Bot, Lightbulb, BarChart3, Target, DollarSign, ShieldAlert, Sparkles, Wrench, Code2, TestTube2, LineChart } from 'lucide-react';
import { StatusBadge } from './StatusBadge';
import type { ComponentType } from 'react';
import type { Agent } from '@/types';

const iconMap: Record<string, ComponentType<{ className?: string }>> = {
  bot: Bot, lightbulb: Lightbulb, chart: BarChart3, target: Target, dollar: DollarSign,
  shield: ShieldAlert, sparkles: Sparkles, wrench: Wrench, code: Code2, test: TestTube2, line: LineChart,
};

export function AgentCard({ agent, onView }: { agent: Agent; onView: (a: Agent) => void }) {
  const Icon = iconMap[agent.icon] ?? Bot;
  return (
    <div className="flex flex-col rounded-xl border border-border bg-card p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/15">
          <Icon className="h-5 w-5 text-primary" />
        </div>
        <StatusBadge status={agent.status} />
      </div>
      <h3 className="mt-3 text-sm font-semibold">{agent.name}</h3>
      <p className="mt-1 text-xs text-muted-foreground">{agent.responsibility}</p>
      <div className="mt-3 flex-1 rounded-lg border border-border bg-muted/30 p-3">
        <p className="text-[11px] uppercase tracking-wide text-muted-foreground">Output preview</p>
        <p className="mt-1 text-xs text-foreground/80">
          {agent.outputPreview ?? 'No output yet — awaiting backend execution.'}
        </p>
      </div>
      <button onClick={() => onView(agent)}
        className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-blue-400 hover:text-blue-300">
        View Details <ArrowRight className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}