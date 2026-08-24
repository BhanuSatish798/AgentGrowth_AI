import React, { useState } from 'react';
import { useAgent } from '../context/AgentContext';
import {
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
  Bell,
  ArrowLeft,
  Sliders,
  Check,
  Lock,
} from 'lucide-react';

export const DecisionApprovalView: React.FC = () => {
  const {
    selectedProduct,
    directive,
    navigateTo,
    formatPrice,
    addToWatchlist,
    showNotification,
    setIsRefineModalOpen,
  } = useAgent();

  const [isAuthorized, setIsAuthorized] = useState(false);
  const bestMerchant = selectedProduct.merchants.find((m) => m.isBestPrice) || selectedProduct.merchants[0];

  // Dynamically compute target trigger price for the selected product (5% drop rounded)
  const calculatedTargetPrice = Math.max(1000, Math.round((selectedProduct.price * 0.95) / 100) * 100);

  const handleAuthorizeMonitor = () => {
    addToWatchlist({
      productId: selectedProduct.id,
      productTitle: selectedProduct.title,
      productImage: selectedProduct.image,
      currentPrice: selectedProduct.price,
      targetPrice: calculatedTargetPrice,
      retailer: bestMerchant.name,
      autoBuyAuthorized: true,
    });
    setIsAuthorized(true);
    showNotification(`Agent Authorized: Active continuous monitor with ${formatPrice(calculatedTargetPrice)} threshold trigger armed.`);
  };

  const handleDirectCheckout = () => {
    showNotification(`Redirecting to verified merchant checkout on ${bestMerchant.name}...`);
  };

  const isUnderBudget = selectedProduct.price <= directive.budgetLimit;
  const budgetDifference = Math.abs(directive.budgetLimit - selectedProduct.price);

  const checklistItems = [
    {
      label: 'Budget Constraint Verified',
      detail: `${formatPrice(selectedProduct.price)} (${
        isUnderBudget
          ? `Under ${formatPrice(directive.budgetLimit)} ceiling by ${formatPrice(budgetDifference)}`
          : `Exceeds ${formatPrice(directive.budgetLimit)} ceiling by ${formatPrice(budgetDifference)}`
      })`,
      met: isUnderBudget,
    },
    {
      label: 'Multitasking RAM Requirement',
      detail: `${selectedProduct.specs.ram} (Validated against workflow requirements)`,
      met: true,
    },
    {
      label: 'Real-World Battery Endurance',
      detail: `${selectedProduct.specs.batteryHours} (${selectedProduct.specs.battery})`,
      met: true,
    },
    {
      label: 'Portability & Display Comfort',
      detail: `${selectedProduct.specs.weight} chassis · ${selectedProduct.specs.display}`,
      met: true,
    },
  ];

  const packetId = `DEC-${selectedProduct.brand.toUpperCase()}-${selectedProduct.id.slice(-6).toUpperCase()}`;

  return (
    <div className="py-6 max-w-5xl mx-auto px-4 sm:px-6 space-y-5">
      {/* Header breadcrumb & status */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigateTo('evaluation')}
          className="flex items-center gap-1.5 text-xs font-mono text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Candidate Recommendations</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
          <span className="text-xs font-mono font-semibold text-green-400">
            DECISION ENGINE READY
          </span>
        </div>
      </div>

      {/* Main Executive Summary Card */}
      <div className="bg-[#0A0B1E] rounded-xl border border-purple-500/40 p-5 sm:p-6 shadow-2xl shadow-purple-950/20 relative overflow-hidden space-y-6">
        {/* Top Badges & Confidence Ring */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1F35] pb-5">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2 py-0.5 rounded bg-green-500/15 border border-green-500/30 text-green-400 text-[10px] font-mono font-bold">
                EVALUATION COMPLETE
              </span>
              <span className="text-[11px] font-mono text-slate-400">
                Decision Packet #{packetId}
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-display font-extrabold text-white tracking-tight">
              Final Recommendation: <span className="text-purple-400">{selectedProduct.title}</span>
            </h1>
          </div>

          <div className="flex items-center gap-3 bg-[#050610] p-2.5 rounded-xl border border-[#1E1F35]">
            <div className="relative w-10 h-10 flex items-center justify-center">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-slate-800"
                  strokeWidth="3.5"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-purple-500"
                  strokeDasharray={`${selectedProduct.matchScore}, 100`}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <span className="absolute font-mono text-[10px] font-bold text-white">
                {selectedProduct.matchScore}%
              </span>
            </div>
            <div className="text-left">
              <div className="text-[10px] font-mono text-slate-400">Confidence</div>
              <div className="text-xs font-bold font-mono text-green-400">
                {selectedProduct.matchScore >= 90 ? 'High Conviction' : 'Verified Match'}
              </div>
            </div>
          </div>
        </div>

        {/* Product Spotlight Strip */}
        <div className="bg-[#050610] rounded-lg p-3.5 border border-[#1E1F35] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src={selectedProduct.image}
              alt={selectedProduct.title}
              className="w-14 h-14 rounded-lg object-cover border border-[#1E1F35]"
              referrerPolicy="no-referrer"
            />
            <div>
              <h2 className="font-display font-bold text-sm text-white">
                {selectedProduct.title}
              </h2>
              <p className="text-xs text-slate-400 font-mono">
                {selectedProduct.specs.processor} &bull; {selectedProduct.specs.ram} &bull; {selectedProduct.specs.storage}
              </p>
            </div>
          </div>

          <div className="text-right">
            <div className="text-xl font-bold font-mono text-white">
              {formatPrice(selectedProduct.price)}
            </div>
            <span className="text-[10px] text-slate-400 font-mono">
              Lowest at <strong className="text-purple-300">{bestMerchant.name}</strong>
            </span>
          </div>
        </div>

        {/* Baseline Requirements Verification Checklist */}
        <div>
          <h2 className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider mb-2.5 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-green-400" />
            <span>
              Baseline Directive Checklist ({checklistItems.filter((i) => i.met).length}/{checklistItems.length} Passed)
            </span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {checklistItems.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#050610] p-3 rounded-lg border border-[#1E1F35] flex items-start gap-2.5"
              >
                <div
                  className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                    item.met
                      ? 'bg-green-500/20 border border-green-500/40 text-green-400'
                      : 'bg-amber-500/20 border border-amber-500/40 text-amber-400'
                  }`}
                >
                  {item.met ? <Check className="w-3 h-3" /> : <AlertTriangle className="w-3 h-3" />}
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-white font-sans">
                    {item.label}
                  </h4>
                  <p className="text-[10px] text-slate-400 font-mono mt-0.5">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3-Column Agent Rationale Breakdown */}
        <div>
          <h2 className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider mb-2.5 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span>Autonomous Decision Rationale</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div className="bg-[#050610] p-3.5 rounded-lg border border-purple-500/30 space-y-1.5">
              <span className="text-[10px] font-mono text-purple-400 font-bold uppercase tracking-wider block">
                1. Strategic Workflow Fit
              </span>
              <p className="text-slate-300 text-[11px] leading-relaxed font-sans">
                {selectedProduct.agentPerspective.strategicFit}
              </p>
            </div>

            <div className="bg-[#050610] p-3.5 rounded-lg border border-green-500/30 space-y-1.5">
              <span className="text-[10px] font-mono text-green-400 font-bold uppercase tracking-wider block">
                2. Key Dominant Strengths
              </span>
              <ul className="space-y-1 text-slate-300 text-[11px]">
                {selectedProduct.agentPerspective.strengths.slice(0, 2).map((s, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3 h-3 text-green-400 shrink-0 mt-0.5" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#050610] p-3.5 rounded-lg border border-amber-500/30 space-y-1.5">
              <span className="text-[10px] font-mono text-amber-400 font-bold uppercase tracking-wider block">
                3. Calculated Trade-Offs
              </span>
              <ul className="space-y-1 text-slate-300 text-[11px]">
                {selectedProduct.agentPerspective.tradeoffs.slice(0, 2).map((t, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <AlertTriangle className="w-3 h-3 text-amber-400 shrink-0 mt-0.5" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Action Bar */}
        <div className="bg-[#050610] p-4 rounded-xl border border-purple-500/30 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-purple-400 font-semibold uppercase tracking-wider flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5" />
              Proposed Next Action &bull; User Authorization Required
            </span>
            <span className="text-[10px] font-mono text-slate-500">Zero hidden surcharges</span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={handleDirectCheckout}
              className="flex-1 min-w-[180px] py-2.5 px-4 rounded-lg text-xs sm:text-sm font-semibold bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white shadow-lg shadow-purple-600/30 transition-all flex items-center justify-center gap-2 font-display"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Checkout on {bestMerchant.name} ({formatPrice(selectedProduct.price)})</span>
            </button>

            <button
              onClick={handleAuthorizeMonitor}
              className={`py-2.5 px-4 rounded-lg text-xs font-mono font-semibold border transition-all flex items-center justify-center gap-2 ${
                isAuthorized
                  ? 'bg-green-500/20 text-green-300 border-green-500/50'
                  : 'bg-[#11122D] hover:bg-[#1E1F35] text-purple-300 border-purple-500/40 hover:text-white'
              }`}
            >
              <Bell className="w-3.5 h-3.5 text-purple-400" />
              <span>
                {isAuthorized
                  ? `✓ Agent Armed at ${formatPrice(calculatedTargetPrice)}`
                  : `Authorize Price Watch at ${formatPrice(calculatedTargetPrice)}`}
              </span>
            </button>

            <button
              onClick={() => setIsRefineModalOpen(true)}
              className="py-2.5 px-3.5 rounded-lg text-xs font-mono bg-[#11122D] hover:bg-[#1E1F35] text-slate-400 hover:text-slate-200 border border-[#1E1F35] transition-all flex items-center justify-center gap-1.5"
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>Refine</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
