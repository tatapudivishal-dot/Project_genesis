import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Rocket, Loader2 } from 'lucide-react';
import { submitOpportunity } from '@/services/api';
import { LoadingState } from '@/components/common/LoadingState';
import { ErrorState } from '@/components/common/ErrorState';

interface FormValues { challenge: string; budget: number; industry: string; geography: string; constraints?: string; }

export function ChallengeWorkspace() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Record<string, unknown> | null>(null);
  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>({
    defaultValues: {
      challenge: 'Build a low-cost digital service that helps small manufacturing businesses identify unused production capacity and connect with other businesses that need manufacturing services.',
      budget: 500000, industry: 'Manufacturing', geography: 'India', constraints: '',
    },
  });
  const onSubmit = async (data: FormValues) => {
    setLoading(true); setError(null); setResult(null);
    try {
      const res = await submitOpportunity({ challenge: data.challenge, budget: Number(data.budget) });
      setResult(res);
    } catch (e: unknown) {
      const msg = (e as { response?: { data?: { detail?: string } }; message?: string })?.response?.data?.detail
        ?? (e as { message?: string })?.message
        ?? 'Unable to reach the backend at http://localhost:8000.';
      setError(msg);
    } finally { setLoading(false); }
  };
  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-border bg-card p-6">
        <h2 className="text-xl font-bold">Business Challenge Workspace</h2>
        <p className="mt-1 text-sm text-muted-foreground">Describe your business challenge and initial development budget.</p>
        <form onSubmit={handleSubmit(onSubmit)} className="mt-5 space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">Business Challenge</label>
            <textarea {...register('challenge', { required: 'Challenge is required', minLength: { value: 20, message: 'Please provide at least 20 characters' } })} rows={4} className="w-full rounded-lg border border-border bg-muted/30 p-3 text-sm outline-none focus:border-primary" />
            {errors.challenge && <p className="mt-1 text-xs text-red-400">{errors.challenge.message}</p>}
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium">Initial Development Budget (₹)</label>
              <input type="number" {...register('budget', { required: true, min: { value: 1, message: 'Budget must be positive' }, valueAsNumber: true })} className="w-full rounded-lg border border-border bg-muted/30 p-2.5 text-sm outline-none focus:border-primary" />
              {errors.budget && <p className="mt-1 text-xs text-red-400">{errors.budget.message}</p>}
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Industry</label>
              <select {...register('industry', { required: true })} className="w-full rounded-lg border border-border bg-muted/30 p-2.5 text-sm outline-none focus:border-primary">
                <option>Manufacturing</option><option>Retail</option><option>Healthcare</option><option>Education</option><option>Logistics</option><option>Agriculture</option><option>Other</option>
              </select>
            </div>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Target Geography</label>
            <input {...register('geography')} className="w-full rounded-lg border border-border bg-muted/30 p-2.5 text-sm outline-none focus:border-primary" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Additional Constraints (optional)</label>
            <textarea {...register('constraints')} rows={2} className="w-full rounded-lg border border-border bg-muted/30 p-3 text-sm outline-none focus:border-primary" />
          </div>
          <button type="submit" disabled={loading} className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-60">
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Rocket className="h-4 w-4" />}
            INITIATE BUSINESS INNOVATION
          </button>
        </form>
      </div>
      {loading && <LoadingState message="Submitting challenge to the backend…" />}
      {error && <ErrorState title="Backend unavailable" message={error} onRetry={() => handleSubmit(onSubmit)()} />}
      {result && !loading && !error && (
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-6">
          <h3 className="text-base font-semibold text-emerald-300">Opportunity Analysis Received</h3>
          <pre className="mt-3 max-h-96 overflow-auto rounded-lg bg-background p-4 text-xs text-foreground/80">{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}
