import React, { useState } from 'react';
import { AgentProvider, useAgent } from './context/AgentContext';
import { Sidebar, Header } from './components/Navbar';
import { HeroLandingView } from './components/HeroLandingView';
import { AgentResearchView } from './components/AgentResearchView';
import { EvaluationView } from './components/EvaluationView';
import { ComparisonView } from './components/ComparisonView';
import { ProductDetailView } from './components/ProductDetailView';
import { DecisionApprovalView } from './components/DecisionApprovalView';
import { ActivityTimelineView } from './components/ActivityTimelineView';
import { WatchlistDashboardView } from './components/WatchlistDashboardView';
import { RefineGoalModal } from './components/RefineGoalModal';
import { AddWatchModal } from './components/AddWatchModal';

const MainContent: React.FC = () => {
  const { currentView } = useAgent();
  const [mobileOpen, setMobileOpen] = useState(false);

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <HeroLandingView />;
      case 'research':
        return <AgentResearchView />;
      case 'evaluation':
        return <EvaluationView />;
      case 'comparison':
        return <ComparisonView />;
      case 'product-details':
        return <ProductDetailView />;
      case 'decision':
        return <DecisionApprovalView />;
      case 'activity':
        return <ActivityTimelineView />;
      case 'watchlist':
        return <WatchlistDashboardView />;
      default:
        return <HeroLandingView />;
    }
  };

  return (
    <div className="flex h-screen w-full bg-[#050610] text-[#E2E8F0] font-sans overflow-hidden">
      {/* High Density Navigation Sidebar */}
      <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

      {/* Main High Density Content Deck */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header onToggleMobile={() => setMobileOpen(true)} />

        <main className="flex-1 overflow-y-auto bg-[#050610]">
          {renderView()}
        </main>
      </div>

      {/* Global Action Modals */}
      <RefineGoalModal />
      <AddWatchModal />
    </div>
  );
};

export default function App() {
  return (
    <AgentProvider>
      <MainContent />
    </AgentProvider>
  );
}
