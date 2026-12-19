import { ArrowRight, Lightbulb, BarChart3, Target, DollarSign, ShieldAlert, Sparkles } from 'lucide-react';

const steps = [
  { label: 'Opportunity Discovery', icon: Lightbulb },
  { label: 'Market Research', icon: BarChart3 },
  { label: 'Business Strategy', icon: Target },
  { label: 'Financial Intelligence', icon: DollarSign },
  { label: 'Business Red Team', icon: ShieldAlert },
  { label: 'Innovation Coordinator', icon: Sparkles },
];

export function WorkflowVisualization() {
  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <h3 className="mb-4 text-base font-semibold">Business Innovation Workflow</h3>
      <div className="flex flex-wrap items-center gap-3">
        {steps.map((step, i) => (
          <div key={step.label} className="flex items-center gap-3">
            <div className="flex items-center gap-2 rounded-lg border border-border bg-muted/40 px-3 py-2">
              <step.icon className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">{step.label}</span>
            </div>
            {i < steps.length - 1 && <ArrowRight className="h-4 w-4 text-muted-foreground" />}
          </div>
        ))}
      </div>
      <p className="mt-4 text-xs text-muted-foreground">
        Workflow stages are illustrative of the planned multi-agent pipeline. Actual execution is driven by the backend.
      </p>
    </div>
  );
}