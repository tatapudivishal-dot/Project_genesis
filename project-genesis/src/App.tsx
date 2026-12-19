import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MainLayout } from '@/components/layout/MainLayout';
import { Overview } from '@/pages/Overview';
import { ChallengeWorkspace } from '@/pages/ChallengeWorkspace';
import { AgentControlRoom } from '@/pages/AgentControlRoom';
import { BusinessArena } from '@/pages/BusinessArena';
import { MarketResearch } from '@/pages/MarketResearch';
import { FinancialIntelligence } from '@/pages/FinancialIntelligence';


export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Overview />} />
          <Route path="/challenge" element={<ChallengeWorkspace />} />
          <Route path="/agents" element={<AgentControlRoom />} />
          <Route path="/arena" element={<BusinessArena />} />
          <Route path="/market" element={<MarketResearch />} />
          <Route path="/financial" element={<FinancialIntelligence />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}