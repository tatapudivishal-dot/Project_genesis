import { useState } from 'react';
import { ChartCard } from '@/components/charts/ChartCard';
import { BudgetChart } from '@/components/charts/BudgetChart';
import { RevenueChart } from '@/components/charts/RevenueChart';
import type { BudgetAllocation, RevenuePoint } from '@/types';

const budget: BudgetAllocation[] = [
  { label: 'Development', value: 150000, color: '#3b82f6' },
  { label: 'Infrastructure', value: 40000, color: '#10b981' },
  { label: 'Marketing', value: 80000, color: '#f59e0b' },
  { label: 'Operations', value: 80000, color: '#8b5cf6' },
  { label: 'Customer Acquisition', value: 50000, color: '#ec4899' },
  { label: 'Contingency', value: 100000, color: '#64748b' },
];

const scenarios: Record<string, RevenuePoint[]> = {
  optimistic: [{ month: 'M1', revenue: 0, expenses: 60000 }, { month: 'M2', revenue: 40000, expenses: 60000 }, { month: 'M3', revenue: 90000, expenses: 60000 }, { month: 'M4', revenue: 150000, expenses: 60000 }, { month: 'M5', revenue: 220000, expenses: 60000 }, { month: 'M6', revenue: 300000, expenses: 60000 }],
  expected: [{ month: 'M1', revenue: 0, expenses: 60000 }, { month: 'M2', revenue: 15000, expenses: 60000 }, { month: 'M3', revenue: 45000, expenses: 60000 }, { month: 'M4', revenue: 80000, expenses: 60000 }, { month: 'M5', revenue: 120000, expenses: 60000 }, { month: 'M6', revenue: 170000, expenses: 60000 }],
  pessimistic: [{ month: 'M1', revenue: 0, expenses: 60000 }, { month: 'M2', revenue: 5000, expenses: 60000 }, { month: 'M3', revenue: 15000, expenses: 60000 }, { month: 'M4', revenue: 25000, expenses: 60000 }, { month: 'M5', revenue: 40000, expenses: 60000 }, { month: 'M6', revenue: 55000, expenses: 60000 }],
};

export function FinancialIntelligence() {
  const [scenario, setScenario] = useState<'optimistic' | 'expected' | 'pessimistic'>('expected');
  const data = scenarios[scenario];
  const totalBudget = budget.reduce((s, b) => s + b.value, 0);
  const breakEven = data.find((d) => d.revenue >= d.expenses);
  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-border bg-card p-6">
        <h2 className="text-xl font-bold">Financial Intelligence</h2>
        <p className="mt-1 text-sm text-muted-foreground">All financial figures are illustrative until calculated by the Financial Intelligence Agent.</p>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <ChartCard title="Budget Allocation" subtitle={`₹${totalBudget.toLocaleString('en-IN')} total — illustrative`}><BudgetChart data={budget} /></ChartCard>
        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="mb-4 text-sm font-semibold">Expense Breakdown</h3>
          <ul className="space-y-3">
            {budget.map((b) => (
              <li key={b.label} className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2"><span className="h-3 w-3 rounded-full" style={{ background: b.color }} />{b.label}</span>
                <span className="font-medium">₹{b.value.toLocaleString('en-IN')}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-sm font-semibold"><span>Total</span><span>₹{totalBudget.toLocaleString('en-IN')}</span></div>
        </div>
      </div>
      <div className="rounded-xl border border-border bg-card p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-sm font-semibold">Revenue Projection</h3>
          <div className="flex gap-1 rounded-lg border border-border p-1">
            {(['optimistic', 'expected', 'pessimistic'] as const).map((s) => (
              <button key={s} onClick={() => setScenario(s)} className={`rounded-md px-3 py-1.5 text-xs font-medium capitalize ${scenario === s ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted'}`}>{s}</button>
            ))}
          </div>
        </div>
        <RevenueChart data={data} />
      </div>
      <div className="rounded-xl border border-border bg-card p-5">
        <h3 className="mb-3 text-sm font-semibold">Break-Even Analysis</h3>
        {breakEven ? (
          <p className="text-sm text-muted-foreground">Illustrative break-even reached around <span className="font-semibold text-emerald-400">{breakEven.month}</span> under the <span className="capitalize">{scenario}</span> scenario.</p>
        ) : (
          <p className="text-sm text-muted-foreground">No break-even reached within the 6-month illustrative projection under the <span className="capitalize">{scenario}</span> scenario.</p>
        )}
      </div>
    </div>
  );
}
