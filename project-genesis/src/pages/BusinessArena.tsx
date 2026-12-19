import { useState } from 'react';
import { BusinessModelCard } from '@/components/business/BusinessModelCard';
import { ComparisonTable } from '@/components/business/ComparisonTable';
import { ChartCard } from '@/components/charts/ChartCard';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import type { BusinessModel } from '@/types';

const models: BusinessModel[] = [
  { id: 'a', name: 'Model A: Subscription-Based Manufacturing Marketplace', description: 'A marketplace where manufacturers pay a recurring subscription to list and discover unused production capacity.', targetAudience: 'Small and medium manufacturing businesses', revenueModel: 'Monthly subscription fees', valueProposition: 'Predictable cost for continuous capacity discovery and leads.', advantages: ['Recurring revenue', 'Predictable for customers', 'Encourages retention'], disadvantages: ['Barrier to entry for small businesses', 'Needs strong network effects'], score: null, isIllustrative: true },
  { id: 'b', name: 'Model B: Commission-Based Manufacturing Marketplace', description: 'A marketplace that charges a commission on transactions completed between businesses.', targetAudience: 'Manufacturers with idle capacity and buyers of manufacturing services', revenueModel: 'Commission per transaction', valueProposition: 'Pay only when you transact — low risk for both sides.', advantages: ['Aligned incentives', 'Low entry barrier', 'Scales with transactions'], disadvantages: ['Revenue depends on transaction volume', 'Commission disputes possible'], score: null, isIllustrative: true },
  { id: 'c', name: 'Model C: Manufacturing Capacity Intelligence SaaS', description: 'A SaaS platform that helps manufacturers analyze idle capacity and get intelligence on matching demand.', targetAudience: 'Manufacturing businesses and industry clusters', revenueModel: 'Tiered SaaS subscriptions', valueProposition: 'Insight-driven capacity utilization and demand matching.', advantages: ['Higher value per customer', 'Data moat potential', 'Upsell opportunities'], disadvantages: ['Requires analytics maturity', 'Longer sales cycle'], score: null, isIllustrative: true },
];

export function BusinessArena() {
  const [selected, setSelected] = useState<BusinessModel | null>(null);
  const chartData = models.map((m) => ({ name: m.name.split(':')[0], score: m.score ?? 0 }));
  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-border bg-card p-6">
        <h2 className="text-xl font-bold">Business Arena</h2>
        <p className="mt-1 text-sm text-muted-foreground">Compare three competing business models. Initial concepts and scores are illustrative until generated and evaluated by the backend.</p>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        {models.map((m) => <BusinessModelCard key={m.id} model={m} onView={setSelected} />)}
      </div>
      <ComparisonTable models={models} />
      <ChartCard title="Business Model Comparison" subtitle="Illustrative scores — pending backend evaluation">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis dataKey="name" stroke="#64748b" fontSize={12} />
            <YAxis stroke="#64748b" fontSize={12} domain={[0, 100]} />
            <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 8, fontSize: 12 }} />
            <Bar dataKey="score" radius={[6, 6, 0, 0]}>
              {chartData.map((_, i) => <Cell key={i} fill={['#3b82f6', '#10b981', '#f59e0b'][i]} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={() => setSelected(null)}>
          <div className="w-full max-w-lg rounded-xl border border-border bg-card p-6" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-semibold">{selected.name}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{selected.description}</p>
            <button onClick={() => setSelected(null)} className="mt-4 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">Close</button>
          </div>
        </div>
      )}
    </div>
  );
}
