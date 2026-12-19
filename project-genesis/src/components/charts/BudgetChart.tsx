import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import type { BudgetAllocation } from '@/types';

export function BudgetChart({ data }: { data: BudgetAllocation[] }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie data={data} dataKey="value" nameKey="label" innerRadius={70} outerRadius={110} paddingAngle={2}>
          {data.map((d) => <Cell key={d.label} fill={d.color} />)}
        </Pie>
        <Tooltip formatter={(v) => `₹${Number(v).toLocaleString('en-IN')}`}
          contentStyle={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 8, fontSize: 12 }} />
        <Legend wrapperStyle={{ fontSize: 12 }} />
      </PieChart>
    </ResponsiveContainer>
  );
}