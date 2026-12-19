import { NavLink } from 'react-router-dom';
import { LayoutDashboard, MessageSquarePlus, Bot, Swords, BarChart3, DollarSign, ClipboardCheck, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

const nav = [
  { to: '/', label: 'Genesis Overview', icon: LayoutDashboard },
  { to: '/challenge', label: 'Challenge Workspace', icon: MessageSquarePlus },
  { to: '/agents', label: 'Agent Control Room', icon: Bot },
  { to: '/arena', label: 'Business Arena', icon: Swords },
  { to: '/market', label: 'Market Research', icon: BarChart3 },
  { to: '/financial', label: 'Financial Intelligence', icon: DollarSign },
];

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <aside className="flex h-full w-64 flex-col border-r border-border bg-card/60">
      <div className="flex items-center gap-2 border-b border-border px-5 py-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/20">
          <Sparkles className="h-5 w-5 text-primary" />
        </div>
        <div>
          <p className="text-sm font-bold leading-tight">Project Genesis</p>
          <p className="text-[11px] text-muted-foreground">AI Innovation Platform</p>
        </div>
      </div>
      <nav className="flex-1 space-y-1 p-3">
        {nav.map((item) => (
          <NavLink key={item.to} to={item.to} end={item.to === '/'} onClick={onNavigate}
            className={({ isActive }) => cn('flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
              isActive ? 'bg-primary/15 text-blue-300' : 'text-muted-foreground hover:bg-muted hover:text-foreground')}>
            <item.icon className="h-4 w-4" />
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}