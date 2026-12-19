import { Building2, Users, Target, Lightbulb, FileSearch } from 'lucide-react';
import { EmptyState } from '@/components/common/EmptyState';

const competitors = [
  { name: 'IndiaMART', type: 'B2B Marketplace', focus: 'Broad B2B listings', status: 'Pending research' },
  { name: 'TradeIndia', type: 'B2B Marketplace', focus: 'B2B trade listings', status: 'Pending research' },
  { name: 'Genesis Concept', type: 'Capacity Intelligence', focus: 'Unused production capacity matching', status: 'Concept' },
];

export function MarketResearch() {
  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-border bg-card p-6">
        <h2 className="text-xl font-bold">Market Research</h2>
        <p className="mt-1 text-sm text-muted-foreground">Market intelligence will be populated by the Market Research Agent. Unavailable findings are marked as pending research — no statistics are fabricated.</p>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-5"><h3 className="flex items-center gap-2 text-sm font-semibold"><Building2 className="h-4 w-4 text-primary" /> Industry Overview</h3><EmptyState title="Pending research" message="Industry overview will appear once the Market Research Agent runs." icon={Building2} /></div>
        <div className="rounded-xl border border-border bg-card p-5"><h3 className="flex items-center gap-2 text-sm font-semibold"><Users className="h-4 w-4 text-primary" /> Target Customer Segments</h3><EmptyState title="Pending research" message="Customer segments will appear once the Market Research Agent runs." icon={Users} /></div>
        <div className="rounded-xl border border-border bg-card p-5"><h3 className="flex items-center gap-2 text-sm font-semibold"><Target className="h-4 w-4 text-primary" /> Existing Market Gaps</h3><EmptyState title="Pending research" message="Market gaps will appear once the Market Research Agent runs." icon={Target} /></div>
        <div className="rounded-xl border border-border bg-card p-5"><h3 className="flex items-center gap-2 text-sm font-semibold"><Lightbulb className="h-4 w-4 text-primary" /> Market Opportunities</h3><EmptyState title="Pending research" message="Market opportunities will appear once the Market Research Agent runs." icon={Lightbulb} /></div>
      </div>
      <div className="rounded-xl border border-border bg-card p-5">
        <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold"><FileSearch className="h-4 w-4 text-primary" /> Competitor Analysis</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-border bg-muted/30 text-left text-xs uppercase tracking-wide text-muted-foreground"><th className="p-3">Competitor</th><th className="p-3">Type</th><th className="p-3">Focus</th><th className="p-3">Status</th></tr></thead>
            <tbody>
              {competitors.map((c) => (
                <tr key={c.name} className="border-b border-border last:border-0">
                  <td className="p-3 font-medium">{c.name}</td>
                  <td className="p-3 text-muted-foreground">{c.type}</td>
                  <td className="p-3 text-muted-foreground">{c.focus}</td>
                  <td className="p-3"><span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 text-xs font-medium text-amber-300">{c.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="rounded-xl border border-border bg-card p-5">
        <h3 className="mb-3 text-sm font-semibold">Research Findings & Sources</h3>
        <EmptyState title="No findings yet" message="Findings and sources will be listed here once the Market Research Agent completes." />
      </div>
    </div>
  );
}
