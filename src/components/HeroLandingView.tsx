import React, { useState } from 'react';
import { useAgent } from '../context/AgentContext';
import { SAMPLE_QUERIES } from '../data/mockData';
import {
  Sparkles,
  ArrowRight,
  Mic,
  Paperclip,
  Cpu,
  Layers,
  Activity,
  ShieldCheck,
  Zap,
  TrendingDown,
  Terminal,
  CheckCircle2,
} from 'lucide-react';

export const HeroLandingView: React.FC = () => {
  const { startAgentScan, directive, navigateTo, showNotification } = useAgent();
  const [inputText, setInputText] = useState(directive.rawQuery);
  const [isRecording, setIsRecording] = useState(false);

  const handleSynthesize = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim()) {
      showNotification('Please enter a shopping goal or directive.');
      return;
    }
    startAgentScan(inputText);
  };

  const handleVoiceToggle = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      showNotification('Voice Synthesizer listening... Say your product requirements.');
      setTimeout(() => {
        setInputText('I need a lightweight developer laptop under ₹80,000 with 16GB RAM and long battery life.');
        setIsRecording(false);
        showNotification('Voice input transcribed successfully.');
      }, 2500);
    }
  };

  const handleAttachData = () => {
    showNotification('System Specs Schema attached (16GB RAM, 1TB NVMe, Type-C PD).');
  };

  return (
    <div className="py-6 sm:py-10 max-w-5xl mx-auto px-4 sm:px-6">
      {/* Hero Header Section */}
      <div className="text-center max-w-3xl mx-auto mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/40 border border-purple-500/30 text-purple-300 text-xs font-mono mb-3 backdrop-blur-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>
          <span>System Online. Awaiting Intent.</span>
        </div>
        
        <h1 className="text-2xl sm:text-4xl font-display font-extrabold tracking-tight text-white mb-3 leading-tight">
          The Future of <span className="bg-gradient-to-r from-purple-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">Decision-Making</span>.
        </h1>
        
        <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
          Express high-level requirements in plain natural language. AgentGrowth deploys autonomous multi-node crawlers to verify hardware benchmarks, synthesize real reviews, and formulate auditable trade-off recommendations.
        </p>
      </div>

      {/* Main Directive Synthesizer Prompt Card */}
      <div className="bg-[#0A0B1E] rounded-xl border border-purple-500/30 p-4 sm:p-5 shadow-2xl shadow-purple-950/30 relative overflow-hidden mb-8">
        {/* Ambient Top Accent Line */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-purple-500 to-transparent"></div>

        <form onSubmit={handleSynthesize} className="space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
            <span className="flex items-center gap-1.5 text-purple-400 font-semibold">
              <Terminal className="w-3.5 h-3.5" />
              DIRECTIVE INPUT
            </span>
            <span className="text-[11px]">Target Currency: ₹ INR</span>
          </div>

          <div className="relative">
            <textarea
              id="main-directive-input"
              rows={3}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="What are you looking to achieve? e.g. I need a laptop for programming under ₹80,000 with good battery life..."
              className="w-full bg-[#050610] border border-[#1E1F35] rounded-lg p-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all resize-none font-sans"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSynthesize();
                }
              }}
            />
          </div>

          {/* Action Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-2">
              <button
                type="button"
                id="btn-voice-synth"
                onClick={handleVoiceToggle}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-mono transition-all border ${
                  isRecording
                    ? 'bg-rose-500/20 text-rose-300 border-rose-500/50 animate-pulse'
                    : 'bg-[#11122D] hover:bg-[#1E1F35] text-slate-300 border-[#1E1F35] hover:text-white'
                }`}
                title="Voice Input"
              >
                <Mic className={`w-3.5 h-3.5 ${isRecording ? 'text-rose-400 animate-bounce' : 'text-slate-400'}`} />
                <span>{isRecording ? 'Listening...' : 'Voice Synth'}</span>
              </button>

              <button
                type="button"
                id="btn-attach-specs"
                onClick={handleAttachData}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-mono bg-[#11122D] hover:bg-[#1E1F35] text-slate-300 border-[#1E1F35] hover:text-white transition-all"
                title="Attach Hardware Specifications Schema"
              >
                <Paperclip className="w-3.5 h-3.5 text-slate-400" />
                <span>Attach Specs</span>
              </button>
            </div>

            <button
              type="submit"
              id="btn-synthesize-directive"
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 shadow-lg shadow-purple-600/30 transition-all font-display"
            >
              <Sparkles className="w-4 h-4" />
              <span>Synthesize Directive</span>
              <span className="text-[10px] font-mono text-purple-200 bg-white/10 px-1 py-0.5 rounded hidden sm:inline">
                ↵ Enter
              </span>
            </button>
          </div>
        </form>

        {/* Sample Directives Quick Select */}
        <div className="mt-4 pt-3 border-t border-[#1E1F35]">
          <div className="text-xs text-slate-400 font-mono mb-2 flex items-center gap-1.5">
            <Zap className="w-3 h-3 text-amber-400" />
            <span>Sample Directives:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {SAMPLE_QUERIES.map((q, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setInputText(q);
                  startAgentScan(q);
                }}
                className="text-left text-xs bg-[#050610] hover:bg-[#11122D] text-slate-300 hover:text-purple-300 border border-[#1E1F35] hover:border-purple-500/40 px-2.5 py-1 rounded-md transition-all font-sans"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bento Core Competencies Grid */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="text-sm font-display font-bold text-white uppercase tracking-wider font-mono">
              Autonomous Commerce Architecture
            </h2>
            <p className="text-xs text-slate-400 font-sans">
              Deterministic multi-agent pipeline from intent formulation to post-purchase surveillance.
            </p>
          </div>
          <button
            onClick={() => navigateTo('activity')}
            className="text-xs text-purple-400 hover:text-purple-300 font-mono flex items-center gap-1"
          >
            <span>View Logs</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Card 1: Autonomous Evaluation */}
          <div 
            onClick={() => navigateTo('evaluation')}
            className="bg-[#0A0B1E] hover:bg-[#11122D] border border-[#1E1F35] hover:border-purple-500/50 rounded-xl p-4 transition-all cursor-pointer group shadow-sm"
          >
            <div className="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/30 flex items-center justify-center mb-2.5 group-hover:scale-105 transition-transform">
              <Layers className="w-4 h-4 text-purple-400" />
            </div>
            <h3 className="text-xs font-bold text-white group-hover:text-purple-300 transition-colors mb-1 font-display">
              Autonomous Evaluation
            </h3>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Multi-dimensional trade-off matrix computed across 2,400+ data points and benchmark results.
            </p>
            <div className="mt-2.5 flex items-center gap-1.5 text-[10px] text-purple-400 font-mono">
              <span>98% Confidence Rating</span>
              <CheckCircle2 className="w-3 h-3 text-green-400" />
            </div>
          </div>

          {/* Card 2: Live Multi-Node Scanning */}
          <div 
            onClick={() => navigateTo('research')}
            className="bg-[#0A0B1E] hover:bg-[#11122D] border border-[#1E1F35] hover:border-purple-500/50 rounded-xl p-4 transition-all cursor-pointer group shadow-sm"
          >
            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center mb-2.5 group-hover:scale-105 transition-transform">
              <Cpu className="w-4 h-4 text-indigo-400" />
            </div>
            <h3 className="text-xs font-bold text-white group-hover:text-indigo-300 transition-colors mb-1 font-display">
              Multi-Node Scanning
            </h3>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Real-time scrapers sweep Flipkart, Amazon India, Croma, and direct OEM portals simultaneously.
            </p>
            <div className="mt-2.5 flex items-center gap-1.5 text-[10px] text-indigo-400 font-mono">
              <span>4 Nodes &bull; 18 SKUs/s</span>
            </div>
          </div>

          {/* Card 3: Continuous Agent Watch */}
          <div 
            onClick={() => navigateTo('watchlist')}
            className="bg-[#0A0B1E] hover:bg-[#11122D] border border-[#1E1F35] hover:border-purple-500/50 rounded-xl p-4 transition-all cursor-pointer group shadow-sm"
          >
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mb-2.5 group-hover:scale-105 transition-transform">
              <TrendingDown className="w-4 h-4 text-emerald-400" />
            </div>
            <h3 className="text-xs font-bold text-white group-hover:text-emerald-300 transition-colors mb-1 font-display">
              Continuous Price Watch
            </h3>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Autonomous cron daemon tracks price oscillations, flash sales, and bank discounts 24/7.
            </p>
            <div className="mt-2.5 flex items-center gap-1.5 text-[10px] text-emerald-400 font-mono">
              <span>Auto-Buy Trigger</span>
            </div>
          </div>

          {/* Card 4: Auditable Decision Engine */}
          <div 
            onClick={() => navigateTo('decision')}
            className="bg-[#0A0B1E] hover:bg-[#11122D] border border-[#1E1F35] hover:border-purple-500/50 rounded-xl p-4 transition-all cursor-pointer group shadow-sm"
          >
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mb-2.5 group-hover:scale-105 transition-transform">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
            </div>
            <h3 className="text-xs font-bold text-white group-hover:text-amber-300 transition-colors mb-1 font-display">
              Auditable Decisions
            </h3>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Transparent, explainable reasoning with explicit trade-offs and verifiable benchmark citations.
            </p>
            <div className="mt-2.5 flex items-center gap-1.5 text-[10px] text-amber-400 font-mono">
              <span>Cryptographic Logs</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
