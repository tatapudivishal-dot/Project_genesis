import { useLocation } from 'react-router-dom';

const titleMap: Record<string, string> = {
  '/': 'Genesis Overview',
  '/challenge': 'Challenge Workspace',
  '/agents': 'Agent Control Room',
  '/arena': 'Business Arena',
  '/market': 'Market Research',
  '/financial': 'Financial Intelligence',
  '/evaluation': 'Level 1 Evaluation',
};

export function Header({ onToggleSidebar }: { onToggleSidebar: () => void }) {
  const { pathname } = useLocation();
  const title = titleMap[pathname] ?? 'Project Genesis';

  return (
    <header className="flex h-16 items-center justify-between border-b border-border bg-background/80 px-4 backdrop-blur lg:px-6">
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="rounded-lg border border-border p-2 text-muted-foreground hover:bg-muted lg:hidden"
          aria-label="Toggle navigation"
        >
          <span className="block h-0.5 w-4 bg-current" />
        </button>
        <div>
          <h1 className="text-lg font-semibold">{title}</h1>
          <p className="text-xs text-muted-foreground">Project Genesis / {title}</p>
        </div>
      </div>
    </header>
  );
}