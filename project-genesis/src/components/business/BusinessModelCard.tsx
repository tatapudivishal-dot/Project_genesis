import { ArrowRight, Check, X } from 'lucide-react';
import type { BusinessModel } from '@/types';

export function BusinessModelCard({ model, onView }: { model: BusinessModel; onView: (m: BusinessModel) => void }) {
  return (
    <div className="flex flex-col rounded-xl border border-border bg-card p-5 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-sm font-semibold">{model.name}</h3>
        {model.score != null ? (
          <span className="rounded-full bg-primary/15 px-2.5 py-0.5 text-xs font-semibold text-blue-300">{model.score}/100</span>
        ) : (
          <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs text-muted-foreground">Pending</span>
        )}
      </div>
      {model.isIllustrative && (
        <p className="mt-1 text-[11px] text-amber-400">Illustrative concept — not yet evaluated by backend</p>
      )}
      <p className="mt-2 text-xs text-muted-foreground">{model.description}</p>
      <dl className="mt-3 space-y-2 text-xs">
        <div><dt className="font-medium text-foreground/80">Target audience</dt><dd className="text-muted-foreground">{model.targetAudience}</dd></div>
        <div><dt className="font-medium text-foreground/80">Revenue model</dt><dd className="text-muted-foreground">{model.revenueModel}</dd></div>
        <div><dt className="font-medium text-foreground/80">Value proposition</dt><dd className="text-muted-foreground">{model.valueProposition}</dd></div>
      </dl>
      <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
        <div>
          <p className="mb-1 font-medium text-emerald-400">Advantages</p>
          <ul className="space-y-1">{model.advantages.map((a) => (
            <li key={a} className="flex gap-1 text-muted-foreground"><Check className="mt-0.5 h-3 w-3 shrink-0 text-emerald-400" />{a}</li>
          ))}</ul>
        </div>
        <div>
          <p className="mb-1 font-medium text-red-400">Disadvantages</p>
          <ul className="space-y-1">{model.disadvantages.map((d) => (
            <li key={d} className="flex gap-1 text-muted-foreground"><X className="mt-0.5 h-3 w-3 shrink-0 text-red-400" />{d}</li>
          ))}</ul>
        </div>
      </div>
      <button onClick={() => onView(model)} className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-blue-400 hover:text-blue-300">
        View Details <ArrowRight className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}