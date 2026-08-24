import React, { useState } from 'react';
import { useAgent } from '../context/AgentContext';
import { PriceWatchItem } from '../types';
import { generatePriceSparklinePoints } from '../utils/chartUtils';
import {
  Bell,
  Plus,
  TrendingDown,
  Trash2,
  Clock,
  Zap,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';

export const WatchlistDashboardView: React.FC = () => {
  const {
    watchlist,
    removeFromWatchlist,
    formatPrice,
    setIsAddWatchModalOpen,
    showNotification,
    navigateTo,
  } = useAgent();

  const [activeTab, setActiveTab] = useState<'ALL' | 'ACTIVE' | 'TRIGGERED' | 'SAVED'>('ALL');

  const activeWatchesCount = watchlist.filter((w) => w.status === 'MONITORING').length;
  const triggeredCount = watchlist.filter((w) => w.status === 'TRIGGERED' || w.currentPrice <= w.targetPrice).length;
  const savedCount = watchlist.filter((w) => w.status === 'PAUSED').length;

  const handleTriggerBuy = (item: PriceWatchItem) => {
    showNotification(`Executing automated checkout trigger for ${item.productTitle} at ${formatPrice(item.currentPrice)}...`);
  };

  const displayedItems = watchlist.filter((item) => {
    if (activeTab === 'ALL') return true;
    if (activeTab === 'ACTIVE') return item.status === 'MONITORING';
    if (activeTab === 'TRIGGERED') return item.status === 'TRIGGERED' || item.currentPrice <= item.targetPrice;
    if (activeTab === 'SAVED') return item.status === 'PAUSED';
    return true;
  });

  return (
    <div className="py-6 max-w-6xl mx-auto px-4 sm:px-6 space-y-5">
      {/* Header & New Watch Trigger */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2 py-0.5 rounded bg-green-500/15 border border-green-500/30 text-green-400 text-[10px] font-mono font-semibold">
              CONTINUOUS PRICE SURVEILLANCE
            </span>
            <span className="text-xs text-slate-400 font-mono">5-Minute Daemon Sweeps</span>
          </div>
          <h1 className="text-xl font-display font-bold text-white tracking-tight">
            Agent Watch Dashboard
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsAddWatchModalOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-semibold bg-purple-600 hover:bg-purple-500 text-white shadow-md shadow-purple-600/30 transition-all font-display"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add New Watch</span>
          </button>
        </div>
      </div>

      {/* Dynamic Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-[#0A0B1E] p-3 rounded-xl border border-[#1E1F35] flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400">
            <Bell className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[10px] font-mono text-slate-400">Total Tracked</div>
            <div className="text-base font-mono font-bold text-white">{watchlist.length}</div>
          </div>
        </div>

        <div className="bg-[#0A0B1E] p-3 rounded-xl border border-[#1E1F35] flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
            <Clock className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[10px] font-mono text-slate-400">Active Monitors</div>
            <div className="text-base font-mono font-bold text-indigo-400">{activeWatchesCount}</div>
          </div>
        </div>

        <div className="bg-[#0A0B1E] p-3 rounded-xl border border-[#1E1F35] flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-green-500/10 border border-green-500/30 flex items-center justify-center text-green-400">
            <Zap className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[10px] font-mono text-slate-400">Target Met / Triggered</div>
            <div className="text-base font-mono font-bold text-green-400">{triggeredCount}</div>
          </div>
        </div>

        <div className="bg-[#0A0B1E] p-3 rounded-xl border border-[#1E1F35] flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <TrendingDown className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[10px] font-mono text-slate-400">Saved for Later</div>
            <div className="text-base font-mono font-bold text-amber-400">{savedCount}</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[#1E1F35] pb-2.5 font-mono text-xs">
        <button
          onClick={() => setActiveTab('ALL')}
          className={`px-3 py-1.5 rounded-md transition-all flex items-center gap-1.5 ${
            activeTab === 'ALL'
              ? 'bg-purple-950/50 text-purple-300 border border-purple-500/40 font-bold'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Bell className="w-3.5 h-3.5" />
          <span>All Items ({watchlist.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('ACTIVE')}
          className={`px-3 py-1.5 rounded-md transition-all flex items-center gap-1.5 ${
            activeTab === 'ACTIVE'
              ? 'bg-purple-950/50 text-purple-300 border border-purple-500/40 font-bold'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Clock className="w-3.5 h-3.5" />
          <span>Active Monitors ({activeWatchesCount})</span>
        </button>

        <button
          onClick={() => setActiveTab('TRIGGERED')}
          className={`px-3 py-1.5 rounded-md transition-all flex items-center gap-1.5 ${
            activeTab === 'TRIGGERED'
              ? 'bg-purple-950/50 text-purple-300 border border-purple-500/40 font-bold'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Zap className="w-3.5 h-3.5" />
          <span>Triggered Deals ({triggeredCount})</span>
        </button>

        <button
          onClick={() => setActiveTab('SAVED')}
          className={`px-3 py-1.5 rounded-md transition-all flex items-center gap-1.5 ${
            activeTab === 'SAVED'
              ? 'bg-purple-950/50 text-purple-300 border border-purple-500/40 font-bold'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Saved for Later ({savedCount})</span>
        </button>
      </div>

      {/* Watches List */}
      {displayedItems.length === 0 ? (
        <div className="py-14 text-center max-w-md mx-auto bg-[#0A0B1E] rounded-xl border border-[#1E1F35] p-6 space-y-3">
          <Bell className="w-7 h-7 text-slate-500 mx-auto" />
          <h2 className="text-sm font-display font-bold text-white mb-1">
            {activeTab === 'ALL' ? 'No Active Price Watches' : `No items in ${activeTab} filter`}
          </h2>
          <p className="text-xs text-slate-400">
            Add products to your continuous agent watch to receive real-time alerts and trigger automated buys.
          </p>
          <div className="pt-2 flex items-center justify-center gap-2">
            <button
              onClick={() => setIsAddWatchModalOpen(true)}
              className="px-3.5 py-1.5 bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold rounded-md"
            >
              + Add Custom Watch
            </button>
            <button
              onClick={() => navigateTo('evaluation')}
              className="px-3.5 py-1.5 bg-[#11122D] hover:bg-[#1E1F35] text-slate-300 text-xs font-mono rounded-md border border-[#1E1F35]"
            >
              Explore Candidates
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {displayedItems.map((item) => {
            const isTriggered = item.status === 'TRIGGERED' || item.currentPrice <= item.targetPrice;
            const sparklinePoints = generatePriceSparklinePoints(item.priceHistory, 100, 30, 4);

            return (
              <div
                key={item.id}
                className={`bg-[#0A0B1E] rounded-xl border transition-all p-4 shadow-lg space-y-3 relative overflow-hidden ${
                  isTriggered
                    ? 'border-green-500/50 ring-1 ring-green-500/20'
                    : 'border-[#1E1F35] hover:border-purple-500/40'
                }`}
              >
                {/* Status Pill */}
                <div className="flex items-center justify-between">
                  <span
                    className={`px-2 py-0.2 rounded text-[10px] font-mono font-bold flex items-center gap-1 ${
                      isTriggered
                        ? 'bg-green-500/20 text-green-300 border border-green-500/40'
                        : 'bg-purple-950/40 text-purple-300 border border-purple-800/40'
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse"></span>
                    {isTriggered ? 'TRIGGERED' : item.status}
                  </span>

                  <button
                    onClick={() => removeFromWatchlist(item.id)}
                    className="text-slate-500 hover:text-rose-400 transition-colors p-1"
                    title="Remove watch"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Product Thumbnail & Title */}
                <div className="flex items-center gap-3">
                  <img
                    src={item.productImage}
                    alt={item.productTitle}
                    className="w-12 h-12 rounded-lg object-cover bg-[#050610] border border-[#1E1F35] shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  <div className="min-w-0">
                    <h3 className="font-display font-bold text-xs sm:text-sm text-white line-clamp-1">
                      {item.productTitle}
                    </h3>
                    <span className="text-[10px] font-mono text-slate-400">
                      Tracking on {item.retailer}
                    </span>
                  </div>
                </div>

                {/* Price Metrics Grid */}
                <div className="bg-[#050610] p-2.5 rounded-lg border border-[#1E1F35] grid grid-cols-2 gap-2 text-xs font-mono">
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase block">Current Price</span>
                    <span className="text-white font-bold text-xs sm:text-sm">{formatPrice(item.currentPrice)}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase block">Target Trigger</span>
                    <span className="text-green-400 font-bold text-xs sm:text-sm">{formatPrice(item.targetPrice)}</span>
                  </div>
                </div>

                {/* Dynamic Sparkline Trend */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                    <span>Price Trajectory ({item.priceHistory?.length || 0} pts)</span>
                    <span className="text-green-400 flex items-center gap-0.5 font-bold">
                      <TrendingDown className="w-3 h-3" />
                      -{item.priceDropPercentage}%
                    </span>
                  </div>

                  {/* SVG Sparkline */}
                  <div className="h-8 w-full bg-[#050610] rounded-lg p-1 border border-[#1E1F35] flex items-center">
                    <svg className="w-full h-full" viewBox="0 0 100 30" preserveAspectRatio="none">
                      <polyline
                        fill="none"
                        stroke={isTriggered ? '#22c55e' : '#a855f7'}
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        points={sparklinePoints}
                      />
                    </svg>
                  </div>
                </div>

                {/* Action CTA */}
                <div className="pt-0.5">
                  {isTriggered ? (
                    <button
                      onClick={() => handleTriggerBuy(item)}
                      className="w-full py-2 px-3 rounded-md text-xs font-semibold bg-green-600 hover:bg-green-500 text-white shadow-md shadow-green-600/30 transition-all flex items-center justify-center gap-1.5 font-display"
                    >
                      <Zap className="w-3.5 h-3.5" />
                      <span>Target Reached! Buy Now</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => showNotification(`Status: Scanning every 5 minutes. Target price ${formatPrice(item.targetPrice)}.`)}
                      className="w-full py-1.5 px-3 rounded-md text-xs font-mono bg-[#11122D] hover:bg-[#1E1F35] text-slate-300 border border-[#1E1F35] transition-all flex items-center justify-center gap-1.5"
                    >
                      <Clock className="w-3.5 h-3.5 text-purple-400" />
                      <span>Monitoring ({item.lastChecked})</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
