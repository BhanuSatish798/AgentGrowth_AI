import React, { useState, useEffect } from 'react';
import { useAgent } from '../context/AgentContext';
import {
  X,
  Sliders,
  Sparkles,
  Battery,
  Cpu,
  Eye,
  Feather,
} from 'lucide-react';

export const RefineGoalModal: React.FC = () => {
  const {
    isRefineModalOpen,
    setIsRefineModalOpen,
    directive,
    updateDirective,
    startAgentScan,
    formatPrice,
  } = useAgent();

  const getPriorityWeight = (nameSub: string, fallback: number) => {
    const found = directive.priorities.find((p) =>
      p.name.toLowerCase().includes(nameSub.toLowerCase())
    );
    return found ? found.weight : fallback;
  };

  const [budget, setBudget] = useState(directive.budgetLimit);
  const [batteryWeight, setBatteryWeight] = useState(getPriorityWeight('battery', 35));
  const [perfWeight, setPerfWeight] = useState(getPriorityWeight('performance', 30));
  const [displayWeight, setDisplayWeight] = useState(getPriorityWeight('display', 20));
  const [portabilityWeight, setPortabilityWeight] = useState(getPriorityWeight('portability', 15));
  const [minRam, setMinRam] = useState(
    directive.mustHaveSpecs.find((s) => s.includes('RAM')) || '16GB'
  );

  // Sync state whenever modal opens or directive changes
  useEffect(() => {
    if (isRefineModalOpen) {
      setBudget(directive.budgetLimit);
      setBatteryWeight(getPriorityWeight('battery', 35));
      setPerfWeight(getPriorityWeight('performance', 30));
      setDisplayWeight(getPriorityWeight('display', 20));
      setPortabilityWeight(getPriorityWeight('portability', 15));
    }
  }, [isRefineModalOpen, directive]);

  if (!isRefineModalOpen) return null;

  const handleApply = () => {
    const updatedPriorities = [
      { name: 'Battery Endurance (>10 hrs)', weight: batteryWeight },
      { name: 'Multitasking Performance (16GB+ RAM / 8+ Cores)', weight: perfWeight },
      { name: 'Display & Eye Comfort (OLED/High DPI)', weight: displayWeight },
      { name: 'Portability (<1.5kg)', weight: portabilityWeight },
    ];

    const updatedMustHaves = [
      minRam.includes('RAM') ? minRam : `${minRam} RAM`,
      'Fast NVMe SSD',
      'Type-C Power Delivery',
      'Comfortable Keyboard',
    ];

    updateDirective({
      budgetLimit: budget,
      priorities: updatedPriorities,
      mustHaveSpecs: updatedMustHaves,
      parsedContext: `Goal: Developer Workstation · Budget: ≤ ₹${budget.toLocaleString()} · Weighted: ${batteryWeight}% Bat, ${perfWeight}% Perf, ${displayWeight}% Disp, ${portabilityWeight}% Port`,
    });

    setIsRefineModalOpen(false);
    startAgentScan(
      `Developer laptop under ₹${budget.toLocaleString()} with ${minRam} RAM and prioritized battery (${batteryWeight}%) & performance (${perfWeight}%).`
    );
  };

  const totalWeights = batteryWeight + perfWeight + displayWeight + portabilityWeight;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#0A0B1E] rounded-xl border border-purple-500/40 w-full max-w-lg p-5 sm:p-6 shadow-2xl shadow-purple-950/60 relative space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#1E1F35] pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-300">
              <Sliders className="w-4 h-4 text-purple-400" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-display font-bold text-white tracking-tight">
                Refine Shopping Directive
              </h2>
              <p className="text-[11px] text-slate-400 font-mono">
                Adjust multi-dimensional weighting matrix & constraints
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsRefineModalOpen(false)}
            className="text-slate-400 hover:text-white p-1 rounded-md hover:bg-[#1E1F35] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Budget Limit Slider */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-slate-400">Budget Ceiling</span>
            <span className="text-base font-bold text-white font-mono">{formatPrice(budget)}</span>
          </div>
          <input
            type="range"
            min={50000}
            max={120000}
            step={2000}
            value={budget}
            onChange={(e) => setBudget(Number(e.target.value))}
            className="w-full h-1.5 bg-[#050610] rounded-lg appearance-none cursor-pointer accent-purple-500 border border-[#1E1F35]"
          />
          <div className="flex justify-between text-[10px] font-mono text-slate-500">
            <span>₹50,000</span>
            <span>₹80,000 (Baseline)</span>
            <span>₹1,20,000</span>
          </div>
        </div>

        {/* Minimum RAM Selector */}
        <div className="space-y-1.5">
          <span className="text-xs font-mono text-slate-400 block">Minimum Memory (RAM)</span>
          <div className="grid grid-cols-3 gap-2 text-xs font-mono">
            {['8GB', '16GB', '32GB'].map((ram) => (
              <button
                key={ram}
                onClick={() => setMinRam(ram)}
                className={`py-1.5 px-2.5 rounded-md border transition-all ${
                  minRam.startsWith(ram)
                    ? 'bg-purple-600/30 text-purple-300 border-purple-500 font-bold'
                    : 'bg-[#050610] text-slate-400 border-[#1E1F35] hover:border-slate-700'
                }`}
              >
                {ram} {ram === '16GB' && '(Rec)'}
              </button>
            ))}
          </div>
        </div>

        {/* Priority Weighting Sliders */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400">
            <span>Priority Weight Allocation</span>
            <span className="text-[10px] text-purple-300">Total: {totalWeights}%</span>
          </div>
          
          <div className="space-y-2.5 text-xs font-mono bg-[#050610] p-3 rounded-lg border border-[#1E1F35]">
            {/* Battery */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="flex items-center gap-1.5 text-slate-300">
                  <Battery className="w-3.5 h-3.5 text-green-400" />
                  Battery Endurance (&gt;10h)
                </span>
                <span className="text-green-400 font-bold">{batteryWeight}%</span>
              </div>
              <input
                type="range"
                min={5}
                max={60}
                value={batteryWeight}
                onChange={(e) => setBatteryWeight(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded appearance-none accent-green-500"
              />
            </div>

            {/* Performance */}
            <div className="pt-1">
              <div className="flex items-center justify-between mb-1">
                <span className="flex items-center gap-1.5 text-slate-300">
                  <Cpu className="w-3.5 h-3.5 text-purple-400" />
                  Performance (VS Code/Docker)
                </span>
                <span className="text-purple-400 font-bold">{perfWeight}%</span>
              </div>
              <input
                type="range"
                min={5}
                max={60}
                value={perfWeight}
                onChange={(e) => setPerfWeight(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded appearance-none accent-purple-500"
              />
            </div>

            {/* Display */}
            <div className="pt-1">
              <div className="flex items-center justify-between mb-1">
                <span className="flex items-center gap-1.5 text-slate-300">
                  <Eye className="w-3.5 h-3.5 text-indigo-400" />
                  Display Comfort (OLED / High DPI)
                </span>
                <span className="text-indigo-400 font-bold">{displayWeight}%</span>
              </div>
              <input
                type="range"
                min={5}
                max={50}
                value={displayWeight}
                onChange={(e) => setDisplayWeight(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded appearance-none accent-indigo-500"
              />
            </div>

            {/* Portability */}
            <div className="pt-1">
              <div className="flex items-center justify-between mb-1">
                <span className="flex items-center gap-1.5 text-slate-300">
                  <Feather className="w-3.5 h-3.5 text-amber-400" />
                  Portability (&lt;1.5kg Chassis)
                </span>
                <span className="text-amber-400 font-bold">{portabilityWeight}%</span>
              </div>
              <input
                type="range"
                min={5}
                max={40}
                value={portabilityWeight}
                onChange={(e) => setPortabilityWeight(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded appearance-none accent-amber-500"
              />
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-2.5 pt-1">
          <button
            onClick={() => setIsRefineModalOpen(false)}
            className="px-3.5 py-1.5 text-xs font-mono text-slate-400 hover:text-slate-200"
          >
            Cancel
          </button>
          <button
            onClick={handleApply}
            className="flex items-center gap-1.5 px-4 py-2 rounded-md text-xs font-semibold bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white shadow-md shadow-purple-600/30 transition-all font-display"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Re-Synthesize Evaluation</span>
          </button>
        </div>
      </div>
    </div>
  );
};
