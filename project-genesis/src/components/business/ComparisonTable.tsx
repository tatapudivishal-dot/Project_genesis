import type { BusinessModel } from '@/types';

export function ComparisonTable({ models }: { models: BusinessModel[] }) {
  const rows: { label: string; render: (m: BusinessModel) => string }[] = [
    { label: 'Target audience', render: (m) => m.targetAudience },
    { label: 'Revenue model', render: (m) => m.revenueModel },
    { label: 'Score', render: (m) => (m.score != null ? `${m.score}/100` : 'Pending') },
  ];
  return (
    <div className="overflow-x-auto rounded-xl border border-border bg-card">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border bg-muted/30 text-left text-xs uppercase tracking-wide text-muted-foreground">
            <th className="p-3">Attribute</th>
            {models.map((m) => <th key={m.id} className="p-3">{m.name}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className="border-b border-border last:border-0">
              <td className="p-3 font-medium text-foreground/80">{row.label}</td>
              {models.map((m) => <td key={m.id} className="p-3 text-muted-foreground">{row.render(m)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}