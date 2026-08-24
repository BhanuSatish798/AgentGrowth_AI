import React, { useState } from 'react';
import { useAgent } from '../context/AgentContext';
import { TimelineLogEvent } from '../types';
import {
  Activity,
  Clock,
  ChevronDown,
  ChevronUp,
  Code2,
} from 'lucide-react';

export const ActivityTimelineView: React.FC = () => {
  const { timelineEvents } = useAgent();
  const [filterStage, setFilterStage] = useState<string>('ALL');
  const [expandedPayloads, setExpandedPayloads] = useState<Record<string, boolean>>({});

  const togglePayload = (id: string) => {
    setExpandedPayloads((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const getStageBadge = (stage: TimelineLogEvent['stage']) => {
    switch (stage) {
      case 'INITIATED':
        return <span className="bg-sky-500/15 text-sky-300 border border-sky-500/30 px-2 py-0.2 rounded text-[10px] font-mono font-semibold">INITIATED</span>;
      case 'DISCOVERY':
        return <span className="bg-indigo-500/15 text-indigo-300 border border-indigo-500/30 px-2 py-0.2 rounded text-[10px] font-mono font-semibold">DISCOVERY</span>;
      case 'SPEC_VALIDATION':
        return <span className="bg-purple-500/15 text-purple-300 border border-purple-500/30 px-2 py-0.2 rounded text-[10px] font-mono font-semibold">SPEC_VALIDATION</span>;
      case 'SENTIMENT_SYNTHESIS':
        return <span className="bg-pink-500/15 text-pink-300 border border-pink-500/30 px-2 py-0.2 rounded text-[10px] font-mono font-semibold">SENTIMENT</span>;
      case 'EVALUATION_COMPLETE':
        return <span className="bg-purple-500/20 text-purple-300 border border-purple-500/40 px-2 py-0.2 rounded text-[10px] font-mono font-semibold">EVALUATION</span>;
      case 'DECISION_READY':
        return <span className="bg-green-500/20 text-green-300 border border-green-500/40 px-2 py-0.2 rounded text-[10px] font-mono font-semibold">DECISION_READY</span>;
      case 'PRICE_WATCH_ACTIVE':
        return <span className="bg-amber-500/20 text-amber-300 border border-amber-500/40 px-2 py-0.2 rounded text-[10px] font-mono font-semibold">PRICE_WATCH</span>;
      default:
        return <span className="bg-slate-800 text-slate-300 px-2 py-0.2 rounded text-[10px] font-mono">SYSTEM</span>;
    }
  };

  const filteredEvents = timelineEvents.filter((ev) => {
    if (filterStage === 'ALL') return true;
    if (filterStage === 'EVALUATION') return ev.stage === 'EVALUATION_COMPLETE' || ev.stage === 'DECISION_READY';
    if (filterStage === 'WATCH') return ev.stage === 'PRICE_WATCH_ACTIVE';
    if (filterStage === 'CRAWLER') return ev.stage === 'DISCOVERY' || ev.stage === 'SPEC_VALIDATION';
    return true;
  });

  return (
    <div className="py-6 max-w-5xl mx-auto px-4 sm:px-6 space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2 py-0.5 rounded bg-purple-950/40 border border-purple-800/40 text-purple-300 text-[10px] font-mono font-semibold">
              AUDITABLE EXECUTION LEDGER
            </span>
            <span className="text-xs text-slate-400 font-mono">Verifiable State Changes</span>
          </div>
          <h1 className="text-xl font-display font-bold text-white tracking-tight">
            Agent Activity & State Timeline
          </h1>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1 bg-[#0A0B1E] p-1 rounded-lg border border-[#1E1F35] text-xs font-mono">
          <button
            onClick={() => setFilterStage('ALL')}
            className={`px-2.5 py-1 rounded transition-all ${
              filterStage === 'ALL'
                ? 'bg-purple-600 text-white font-semibold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            All ({timelineEvents.length})
          </button>
          <button
            onClick={() => setFilterStage('EVALUATION')}
            className={`px-2.5 py-1 rounded transition-all ${
              filterStage === 'EVALUATION'
                ? 'bg-purple-600 text-white font-semibold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Evaluations
          </button>
          <button
            onClick={() => setFilterStage('CRAWLER')}
            className={`px-2.5 py-1 rounded transition-all ${
              filterStage === 'CRAWLER'
                ? 'bg-purple-600 text-white font-semibold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Crawlers
          </button>
          <button
            onClick={() => setFilterStage('WATCH')}
            className={`px-2.5 py-1 rounded transition-all ${
              filterStage === 'WATCH'
                ? 'bg-purple-600 text-white font-semibold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Watch Daemons
          </button>
        </div>
      </div>

      {/* Timeline Stream */}
      <div className="space-y-3 relative before:absolute before:inset-0 before:left-5 before:w-0.5 before:bg-[#1E1F35]">
        {filteredEvents.map((event) => {
          const isPayloadOpen = !!expandedPayloads[event.id];

          return (
            <div
              key={event.id}
              className="relative flex items-start gap-4 pl-1 group"
            >
              {/* Timeline Node Ring */}
              <div className="relative z-10 w-9 h-9 rounded-full bg-[#050610] border-2 border-purple-500/60 flex items-center justify-center text-purple-400 shadow-md shrink-0 group-hover:scale-105 transition-transform">
                <Activity className="w-3.5 h-3.5 text-purple-300" />
              </div>

              {/* Event Content Card */}
              <div className="flex-1 bg-[#0A0B1E] hover:bg-[#11122D] border border-[#1E1F35] hover:border-purple-500/40 rounded-xl p-4 transition-all shadow-md space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1E1F35] pb-2">
                  <div className="flex items-center gap-2">
                    {getStageBadge(event.stage)}
                    <span className="font-mono text-xs text-slate-400">
                      Trace: <strong className="text-purple-300">{event.traceId}</strong>
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-[11px] font-mono text-slate-500">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-slate-600" />
                      {event.timestamp} ({event.relativeTime})
                    </span>
                    <span className="bg-[#050610] px-1.5 py-0.5 rounded text-slate-400 border border-[#1E1F35]">
                      {event.latencyMs}ms
                    </span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <h2 className="text-xs sm:text-sm font-semibold text-white font-sans">
                      {event.title}
                    </h2>
                    <span className="text-[10px] font-mono text-slate-400">
                      via {event.node}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 font-sans mt-0.5 leading-relaxed">
                    {event.description}
                  </p>
                </div>

                {/* Inspectable Payload Drawer */}
                {event.payload && (
                  <div className="border-t border-[#1E1F35] pt-1.5">
                    <button
                      onClick={() => togglePayload(event.id)}
                      className="text-[10px] font-mono text-purple-400 hover:text-purple-300 flex items-center gap-1"
                    >
                      <Code2 className="w-3 h-3" />
                      <span>{isPayloadOpen ? 'Hide Payload Inspector' : 'Inspect Verifiable Payload'}</span>
                      {isPayloadOpen ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                    </button>

                    {isPayloadOpen && (
                      <pre className="mt-2 bg-[#050610] p-2.5 rounded-lg border border-[#1E1F35] text-[10px] font-mono text-slate-300 overflow-x-auto">
                        {JSON.stringify(event.payload, null, 2)}
                      </pre>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
