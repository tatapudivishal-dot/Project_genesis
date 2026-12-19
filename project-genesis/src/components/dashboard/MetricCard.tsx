import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

export function MetricCard({ label, value, icon: Icon, hint, tone = 'default' }: {
  label: string; value: string; icon: LucideIcon; hint?: string;
  tone?: 'default' | 'primary' | 'emerald' | 'amber';
}) {
  const toneMap = { default: 'text-foreground', primary: 'text-blue-400', emerald: 'text-emerald-400', amber: 'text-amber-400' };
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{label}</p>
        <Icon className={cn('h-5 w-5', toneMap[tone])} />
      </div>
      <p className="mt-2 text-3xl font-bold tracking-tight">{value}</p>
      {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}