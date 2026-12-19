import { Link } from 'react-router-dom';
import { Bot, Boxes, Layers, IndianRupee, ArrowRight, Activity } from 'lucide-react';
import { MetricCard } from '@/components/dashboard/MetricCard';
import { WorkflowVisualization } from '@/components/dashboard/WorkflowVisualization';
import { StatusBadge } from '@/components/agents/StatusBadge';

const recent = [
  { agent: 'Opportunity Discovery Agent', time: '10:52 AM', status: 'Waiting' as const },
  { agent: 'Market Research Agent', time: '10:52 AM', status: 'Waiting' as const },
  { agent: 'Business Strategy Agent', time: '10:52 AM', status: 'Waiting' as const },
  { agent: 'Financial Intelligence Agent', time: '10:52 AM', status: 'Waiting' as const },
];

export function Overview() {
  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-border bg-card p-6">
        <h2 className="text-2xl font-bold">Welcome to Project Genesis</h2>
        <p className="mt-1 text-sm text-muted-foreground">Transforming business challenges into intelligent business opportunities.</p>
        <Link to="/challenge" className="mt-4 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
          Start New Business Challenge <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="AI Agents" value="10" icon={Bot} tone="primary" hint="Project configuration" />
        <MetricCard label="Business Models" value="3" icon={Boxes} tone="primary" hint="Competing concepts" />
        <MetricCard label="Evaluation Levels" value="3" icon={Layers} tone="emerald" hint="Level 1 active" />
        <MetricCard label="Initial Challenge Budget" value="₹5,00,000" icon={IndianRupee} tone="amber" hint="Configuration value" />
      </div>
      <WorkflowVisualization />
      <div className="rounded-xl border border-border bg-card p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="flex items-center gap-2 text-base font-semibold"><Activity className="h-4 w-4 text-primary" /> Recent Activity</h3>
          <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-medium text-amber-300">Demonstration data</span>
        </div>
        <ul className="divide-y divide-border">
          {recent.map((r) => (
            <li key={r.agent} className="flex items-center justify-between py-3 text-sm">
              <span className="font-medium">{r.agent}</span>
              <div className="flex items-center gap-3">
                <span className="text-xs text-muted-foreground">{r.time}</span>
                <StatusBadge status={r.status} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
