import React from 'react';
import { useAgent } from '../context/AgentContext';
import {
  Cpu,
  StopCircle,
  Sparkles,
  Server,
  Activity,
  CheckCircle2,
  Clock,
  Database,
  Search,
  Zap,
  Globe,
} from 'lucide-react';

export const AgentResearchView: React.FC = () => {
  const {
    directive,
    scanNodes,
    groundingSources,
    isScanning,
    scanProgress,
    elapsedSeconds,
    haltAgentScan,
    navigateTo,
  } = useAgent();

  return (
    <div className="py-6 sm:py-8 max-w-5xl mx-auto px-4 sm:px-6">
      {/* Header Banner */}
      <div className="bg-[#0A0B1E] rounded-xl border border-purple-500/30 p-5 shadow-2xl shadow-purple-950/20 mb-6 relative overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="relative flex items-center justify-center w-9 h-9 rounded-lg bg-purple-600/20 border border-purple-500/40 text-purple-300">
              <Cpu className="w-4 h-4 animate-pulse" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-green-400 border-2 border-[#0A0B1E] rounded-full"></span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-display font-bold text-white tracking-tight">
                  Agent Research Engine
                </h1>
                <span className="px-2 py-0.5 rounded bg-green-500/15 border border-green-500/30 text-green-400 text-[10px] font-mono font-bold">
                  {isScanning ? 'EXECUTING DIRECTIVE' : 'SYNTHESIS COMPLETE'}
                </span>
              </div>
              <p className="text-xs text-slate-400 font-mono">
                Multi-Node Parallel Processing Pipeline &bull; Cluster Grid 04
              </p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2">
            {isScanning ? (
              <button
                onClick={haltAgentScan}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-mono bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 border border-rose-500/30 transition-all"
              >
                <StopCircle className="w-3.5 h-3.5 text-rose-400" />
                <span>Halt Process</span>
              </button>
            ) : (
              <button
                onClick={() => navigateTo('evaluation')}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-semibold bg-purple-600 hover:bg-purple-500 text-white shadow-md shadow-purple-600/30 transition-all font-display"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>View Recommendations</span>
              </button>
            )}
          </div>
        </div>

        {/* Active Directive Display */}
        <div className="bg-[#050610] rounded-lg p-3.5 border border-[#1E1F35] font-mono text-xs text-slate-300 space-y-2 mb-4">
          <div className="flex items-center justify-between text-slate-400 border-b border-[#1E1F35] pb-1.5">
            <span className="text-purple-400 font-semibold flex items-center gap-1.5">
              <Zap className="w-3 h-3" />
              ACTIVE DIRECTIVE
            </span>
            <span className="text-[10px] text-slate-500">ID: {directive.id}</span>
          </div>
          <p className="text-white text-xs sm:text-sm font-sans pt-0.5">
            "{directive.rawQuery}"
          </p>
          <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
            <span className="bg-[#11122D] border border-[#1E1F35] px-2 py-0.5 rounded text-slate-300 text-[10px]">
              Budget: &le; ₹{directive.budgetLimit.toLocaleString()}
            </span>
            <span className="bg-[#11122D] border border-[#1E1F35] px-2 py-0.5 rounded text-slate-300 text-[10px]">
              RAM: &ge; 16GB
            </span>
            <span className="bg-[#11122D] border border-[#1E1F35] px-2 py-0.5 rounded text-slate-300 text-[10px]">
              Battery: &gt;10h Target
            </span>
            <span className="bg-purple-950/60 text-purple-300 border border-purple-500/30 px-2 py-0.5 rounded text-[10px]">
              Verified Benchmarks
            </span>
            <span className="bg-green-950/50 text-green-300 border border-green-500/30 px-2 py-0.5 rounded text-[10px] flex items-center gap-1 font-mono">
              <Globe className="w-2.5 h-2.5 text-green-400" />
              Live Google Search Grounding
            </span>
          </div>
        </div>

        {/* Live Telemetry Progress Bar & Metrics */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-slate-400 flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-purple-400" />
              Autonomous Convergence: {scanProgress}%
            </span>
            <div className="flex items-center gap-3 text-slate-400">
              <span className="flex items-center gap-1 text-[11px]">
                <Clock className="w-3 h-3 text-slate-500" />
                Elapsed: <strong className="text-white">{elapsedSeconds.toFixed(2)}s</strong>
              </span>
              <span className="flex items-center gap-1 text-[11px]">
                <Database className="w-3 h-3 text-slate-500" />
                SKUs: <strong className="text-green-400">42 / 42</strong>
              </span>
            </div>
          </div>

          {/* Progress track */}
          <div className="w-full h-2 bg-[#050610] rounded-full overflow-hidden border border-[#1E1F35] relative">
            <div
              className="h-full bg-gradient-to-r from-purple-500 via-indigo-500 to-green-400 transition-all duration-300"
              style={{ width: `${scanProgress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Cluster Node Grid */}
      <div className="mb-6">
        <h2 className="text-xs font-mono font-semibold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
          <Server className="w-3.5 h-3.5 text-purple-400" />
          <span>Active Worker Node Telemetry</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {scanNodes.map((node) => (
            <div
              key={node.id}
              className="bg-[#0A0B1E] border border-[#1E1F35] rounded-xl p-3.5 hover:border-purple-500/40 transition-all space-y-2.5"
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                    <h3 className="font-mono text-xs sm:text-sm font-bold text-white">
                      {node.name}
                    </h3>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-0.5 font-mono">{node.role}</p>
                </div>
                <span className="text-[10px] font-mono bg-purple-950/40 text-purple-300 border border-purple-800/40 px-2 py-0.5 rounded">
                  {node.speed}
                </span>
              </div>

              <div className="bg-[#050610] p-2 rounded-lg border border-[#1E1F35] text-xs font-mono text-slate-300 flex items-start gap-2">
                <Search className="w-3.5 h-3.5 text-purple-400 shrink-0 mt-0.5" />
                <span className="line-clamp-2 text-[11px]">{node.currentAction}</span>
              </div>

              <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 pt-1 border-t border-[#1E1F35]">
                <span>Processed: <strong className="text-slate-200">{node.itemsProcessed.toLocaleString()} records</strong></span>
                <span className="text-green-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  Synced
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Action CTA */}
      <div className="flex items-center justify-center pt-2">
        <button
          onClick={() => navigateTo('evaluation')}
          className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 shadow-lg shadow-purple-600/30 transition-all font-display"
        >
          <Sparkles className="w-4 h-4" />
          <span>Proceed to Candidate Evaluation</span>
        </button>
      </div>
    </div>
  );
};
