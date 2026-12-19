import { AlertTriangle } from 'lucide-react';

export function ErrorState({ title = 'Something went wrong', message, onRetry }: {
  title?: string; message: string; onRetry?: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-red-500/30 bg-red-500/5 p-10 text-center">
      <AlertTriangle className="h-8 w-8 text-red-400" />
      <h3 className="text-lg font-semibold text-red-300">{title}</h3>
      <p className="max-w-md text-sm text-muted-foreground">{message}</p>
      {onRetry && (
        <button onClick={onRetry} className="mt-2 rounded-lg bg-red-500/20 px-4 py-2 text-sm font-medium text-red-200 hover:bg-red-500/30">
          Retry
        </button>
      )}
    </div>
  );
}