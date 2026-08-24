import React, { useState } from 'react';
import { useAgent } from '../context/AgentContext';
import { ViewMode } from '../types';
import {
  Sparkles,
  Search,
  Scale,
  FileCheck,
  Activity,
  Bell,
  Cpu,
  Layers,
  Sliders,
  ShieldCheck,
  Menu,
  X,
  Zap,
} from 'lucide-react';

interface SidebarProps {
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ mobileOpen, setMobileOpen }) => {
  const { currentView, navigateTo, watchlist, isScanning, directive } = useAgent();

  const navItems: { id: ViewMode; label: string; icon: React.FC<{ className?: string }>; badge?: number }[] = [
    { id: 'home', label: 'Home & Intent', icon: Sparkles },
    { id: 'research', label: 'Live Research', icon: Search },
    { id: 'evaluation', label: 'Evaluations', icon: Layers },
    { id: 'comparison', label: 'Comparisons', icon: Scale },
    { id: 'product-details', label: 'Perspective', icon: Cpu },
    { id: 'decision', label: 'Decision & Approval', icon: FileCheck },
    { id: 'watchlist', label: 'Watchlist', icon: Bell, badge: watchlist.length },
    { id: 'activity', label: 'Activity Log', icon: Activity },
  ];

  const handleNavClick = (id: ViewMode) => {
    navigateTo(id);
    setMobileOpen(false);
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={`fixed md:static inset-y-0 left-0 z-50 w-64 bg-[#0A0B1E] border-r border-[#1E1F35] flex flex-col transition-transform duration-200 ease-in-out ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Brand Header */}
        <div className="p-5 flex items-center justify-between border-b border-[#1E1F35]">
          <div
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-8 h-8 bg-gradient-to-tr from-purple-600 to-indigo-600 rounded-lg flex items-center justify-center font-bold text-white text-xs shadow-md shadow-purple-600/30 group-hover:scale-105 transition-transform">
              AG
            </div>
            <div>
              <span className="font-display font-bold text-base tracking-tight text-white group-hover:text-purple-300 transition-colors block">
                AgentGrowth
              </span>
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block -mt-1">
                Autonomous Commerce
              </span>
            </div>
          </div>

          <button
            onClick={() => setMobileOpen(false)}
            className="md:hidden text-slate-400 hover:text-white p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation List */}
        <nav className="flex-1 px-3 space-y-1 py-4 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#1E1F35] text-white shadow-sm font-semibold'
                    : 'text-slate-400 hover:bg-[#1E1F35]/60 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-purple-400' : 'text-slate-500'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge !== undefined && item.badge > 0 && (
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded font-mono font-bold ${
                      isActive
                        ? 'bg-purple-600 text-white'
                        : 'bg-purple-900/40 text-purple-300 border border-purple-800/50'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Agent Status Pill */}
        <div className="p-4 border-t border-[#1E1F35]">
          <div className="flex items-center gap-3 p-3 bg-indigo-900/20 rounded-lg border border-indigo-500/30">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <div className="flex-1 min-w-0">
              <div className="text-[10px] text-indigo-400 font-bold uppercase tracking-wider font-mono">
                Agent Status
              </div>
              <div className="text-xs font-semibold text-white truncate">
                {isScanning
                  ? `Researching ${
                      directive.category
                        ? directive.category.charAt(0).toUpperCase() + directive.category.slice(1)
                        : 'Products'
                    }...`
                  : 'Ready & Monitoring'}
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export const Header: React.FC<{ onToggleMobile: () => void }> = ({ onToggleMobile }) => {
  const {
    directive,
    setIsRefineModalOpen,
    startAgentScan,
    currency,
    setCurrency,
    notificationMessage,
  } = useAgent();

  return (
    <header className="border-b border-[#1E1F35] bg-[#0A0B1E]/90 backdrop-blur-md sticky top-0 z-30 shrink-0">
      {/* Toast Notification Banner */}
      {notificationMessage && (
        <div className="bg-gradient-to-r from-purple-900/90 via-indigo-900/90 to-purple-900/90 border-b border-purple-500/30 text-purple-200 text-xs font-medium py-1.5 px-4 text-center flex items-center justify-center gap-2 shadow-lg animate-fadeIn">
          <ShieldCheck className="w-3.5 h-3.5 text-purple-300" />
          <span>{notificationMessage}</span>
        </div>
      )}

      <div className="h-16 flex items-center justify-between px-4 sm:px-6 gap-4">
        {/* Mobile menu trigger + Current Goal Info */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            onClick={onToggleMobile}
            className="md:hidden text-slate-400 hover:text-white p-1.5 rounded-lg bg-[#11122D] border border-[#1E1F35]"
            title="Open Menu"
          >
            <Menu className="w-4 h-4" />
          </button>

          <div className="min-w-0">
            <h2 className="text-[10px] text-slate-400 uppercase tracking-widest font-bold font-mono">
              Current Goal
            </h2>
            <p className="text-white font-semibold text-xs sm:text-sm truncate max-w-[200px] sm:max-w-md lg:max-w-lg">
              "{directive.rawQuery}"
            </p>
          </div>
        </div>

        {/* Right Header Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          {/* Quick Simulation Trigger */}
          <button
            onClick={() => startAgentScan()}
            className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 bg-[#11122D] hover:bg-[#1A1B3D] text-slate-300 hover:text-white border border-[#1E1F35] rounded-md text-xs font-mono transition-colors"
            title="Run Multi-Node Search"
          >
            <Zap className="w-3 h-3 text-indigo-400" />
            <span>Simulate Scan</span>
          </button>

          {/* Currency Toggle */}
          <div className="flex items-center bg-[#050610] p-0.5 rounded-md border border-[#1E1F35] text-xs font-mono">
            <button
              onClick={() => setCurrency('INR')}
              className={`px-2 py-0.5 rounded text-[10px] font-semibold transition-all ${
                currency === 'INR'
                  ? 'bg-purple-600 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              ₹ INR
            </button>
            <button
              onClick={() => setCurrency('USD')}
              className={`px-2 py-0.5 rounded text-[10px] font-semibold transition-all ${
                currency === 'USD'
                  ? 'bg-purple-600 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              $ USD
            </button>
          </div>

          {/* Strategy / Refine Directive Button */}
          <button
            onClick={() => setIsRefineModalOpen(true)}
            className="px-3.5 py-1.5 bg-purple-600 hover:bg-purple-700 text-white rounded-md text-xs font-semibold transition-colors flex items-center gap-1.5 font-display shadow-md shadow-purple-600/20"
          >
            <Sliders className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">View Strategy</span>
            <span className="sm:hidden">Strategy</span>
          </button>
        </div>
      </div>
    </header>
  );
};
