import { cn } from '@/lib/utils';
import type { AgentStatus } from '@/types';

const styles: Record<AgentStatus, string> = {
  Waiting: 'bg-slate-500/15 text-slate-300 border-slate-500/30',
  Running: 'bg-blue-500/15 text-blue-300 border-blue-500/30',
  Completed: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  Failed: 'bg-red-500/15 text-red-300 border-red-500/30',
};

export function StatusBadge({ status, className }: { status: AgentStatus; className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium', styles[status], className)}>
      <span className={cn('h-1.5 w-1.5 rounded-full',
        status === 'Running' && 'bg-blue-400 animate-pulse',
        status === 'Waiting' && 'bg-slate-400',
        status === 'Completed' && 'bg-emerald-400',
        status === 'Failed' && 'bg-red-400')} />
      {status}
    </span>
  );
}