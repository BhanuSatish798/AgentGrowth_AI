import React, { useState } from 'react';
import { useAgent } from '../context/AgentContext';
import {
  Sparkles,
  ArrowLeft,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
  Bell,
} from 'lucide-react';

export const ProductDetailView: React.FC = () => {
  const {
    selectedProduct,
    navigateTo,
    formatPrice,
    setIsAddWatchModalOpen,
    toggleProductInComparison,
    comparisonList,
    showNotification,
  } = useAgent();

  const [activeTab, setActiveTab] = useState<'perspective' | 'specs' | 'merchants' | 'highlights'>('perspective');

  const isInComparison = comparisonList.some((p) => p.id === selectedProduct.id);

  return (
    <div className="py-6 max-w-5xl mx-auto px-4 sm:px-6 space-y-6">
      {/* Top Breadcrumb Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigateTo('evaluation')}
          className="flex items-center gap-1.5 text-xs font-mono text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Candidate Recommendations</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => toggleProductInComparison(selectedProduct.id)}
            className={`px-3 py-1 rounded text-xs font-mono border transition-all ${
              isInComparison
                ? 'bg-purple-600/30 text-purple-300 border-purple-500'
                : 'bg-[#0A0B1E] text-slate-400 border-[#1E1F35] hover:text-white'
            }`}
          >
            {isInComparison ? '✓ In Compare Matrix' : '+ Add to Compare'}
          </button>
        </div>
      </div>

      {/* Main Spotlight Showcase Card */}
      <div className="bg-[#0A0B1E] rounded-xl border border-purple-500/30 p-5 sm:p-6 shadow-xl relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Gallery Image */}
          <div className="lg:col-span-5 bg-[#050610] rounded-xl p-4 border border-[#1E1F35] flex items-center justify-center relative">
            <img
              src={selectedProduct.image}
              alt={selectedProduct.title}
              className="w-full max-h-64 object-contain rounded-lg"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-3 left-3 flex flex-col gap-1.5">
              <span className="px-2 py-0.5 rounded bg-purple-950/80 border border-purple-800/60 text-purple-300 text-[10px] font-mono font-bold">
                {selectedProduct.matchScore}% MATCH
              </span>
            </div>
          </div>

          {/* Core Info & Price Snapshot */}
          <div className="lg:col-span-7 space-y-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-purple-400 mb-1">
                <span>{selectedProduct.brand}</span>
                <span>&bull;</span>
                <span className="text-slate-400">SKU #{selectedProduct.id}</span>
              </div>
              <h1 className="text-xl sm:text-2xl font-display font-extrabold text-white tracking-tight">
                {selectedProduct.title}
              </h1>
              <p className="text-xs text-slate-400 font-mono mt-1">
                {selectedProduct.specs.processor} &bull; {selectedProduct.specs.ram} &bull; {selectedProduct.specs.storage}
              </p>
            </div>

            <div className="flex flex-wrap items-baseline gap-3">
              <span className="text-2xl sm:text-3xl font-black font-mono text-white">
                {formatPrice(selectedProduct.price)}
              </span>
              <span className="text-xs text-slate-400 font-mono">
                Lowest verified at <strong className="text-purple-300">{selectedProduct.merchants[0].name}</strong>
              </span>
            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#1E1F35]">
              <div className="bg-[#050610] p-2 rounded-lg border border-[#1E1F35]">
                <span className="text-[10px] font-mono text-slate-500 block uppercase">Battery Bench</span>
                <span className="text-xs font-mono font-bold text-green-400">{selectedProduct.specs.batteryHours}</span>
              </div>
              <div className="bg-[#050610] p-2 rounded-lg border border-[#1E1F35]">
                <span className="text-[10px] font-mono text-slate-500 block uppercase">Chassis Weight</span>
                <span className="text-xs font-mono font-bold text-white">{selectedProduct.specs.weight}</span>
              </div>
              <div className="bg-[#050610] p-2 rounded-lg border border-[#1E1F35]">
                <span className="text-[10px] font-mono text-slate-500 block uppercase">Customer Rating</span>
                <span className="text-xs font-mono font-bold text-amber-400">★ {selectedProduct.rating} / 5.0</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <button
                onClick={() => navigateTo('decision')}
                className="flex-1 min-w-[160px] py-2.5 px-4 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-xs font-semibold shadow-lg shadow-purple-600/30 transition-all flex items-center justify-center gap-1.5 font-display"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Authorize & Proceed</span>
              </button>

              <button
                onClick={() => setIsAddWatchModalOpen(true, selectedProduct)}
                className="py-2.5 px-3.5 bg-[#050610] hover:bg-[#11122D] text-slate-300 hover:text-white border border-[#1E1F35] rounded-lg text-xs font-mono transition-all flex items-center gap-1.5"
              >
                <Bell className="w-3.5 h-3.5 text-purple-400" />
                <span>Price Watch</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Detail Navigation Tabs */}
      <div className="flex border-b border-[#1E1F35] text-xs font-mono gap-4 overflow-x-auto">
        <button
          onClick={() => setActiveTab('perspective')}
          className={`pb-2.5 font-semibold transition-colors relative ${
            activeTab === 'perspective' ? 'text-purple-400 border-b-2 border-purple-500' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Agent Perspective & Trade-Offs
        </button>
        <button
          onClick={() => setActiveTab('specs')}
          className={`pb-2.5 font-semibold transition-colors relative ${
            activeTab === 'specs' ? 'text-purple-400 border-b-2 border-purple-500' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Hardware Specifications
        </button>
        <button
          onClick={() => setActiveTab('merchants')}
          className={`pb-2.5 font-semibold transition-colors relative ${
            activeTab === 'merchants' ? 'text-purple-400 border-b-2 border-purple-500' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Verified Merchants ({selectedProduct.merchants.length})
        </button>
        <button
          onClick={() => setActiveTab('highlights')}
          className={`pb-2.5 font-semibold transition-colors relative ${
            activeTab === 'highlights' ? 'text-purple-400 border-b-2 border-purple-500' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Key Highlights ({selectedProduct.keyHighlights.length})
        </button>
      </div>

      {/* Tab Content 1: Perspective */}
      {activeTab === 'perspective' && (
        <div className="space-y-4">
          <div className="bg-[#0A0B1E] border border-purple-500/30 rounded-xl p-5 space-y-3">
            <h2 className="text-xs font-mono font-bold text-purple-400 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Autonomous Decision Logic & Why Selected
            </h2>
            <p className="text-xs sm:text-sm text-slate-200 font-sans leading-relaxed">
              {selectedProduct.agentPerspective.whySelected}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-[#0A0B1E] border border-green-500/30 rounded-xl p-4 space-y-2">
              <h3 className="text-xs font-mono font-bold text-green-400 uppercase tracking-wider flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Key Dominant Strengths
              </h3>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {selectedProduct.agentPerspective.strengths.map((s, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-green-400 shrink-0">&bull;</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#0A0B1E] border border-amber-500/30 rounded-xl p-4 space-y-2">
              <h3 className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5" />
                Calculated Trade-Offs
              </h3>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {selectedProduct.agentPerspective.tradeoffs.map((t, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-amber-400 shrink-0">&bull;</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Tab Content 2: Specs */}
      {activeTab === 'specs' && (
        <div className="bg-[#0A0B1E] border border-[#1E1F35] rounded-xl p-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
            <div className="space-y-2.5">
              <div className="flex justify-between border-b border-[#1E1F35] pb-1.5">
                <span className="text-slate-400">Processor / Engine</span>
                <span className="text-white font-semibold">{selectedProduct.specs.processor}</span>
              </div>
              <div className="flex justify-between border-b border-[#1E1F35] pb-1.5">
                <span className="text-slate-400">Memory / Buffer</span>
                <span className="text-white font-semibold">{selectedProduct.specs.ram}</span>
              </div>
              <div className="flex justify-between border-b border-[#1E1F35] pb-1.5">
                <span className="text-slate-400">Storage / Media</span>
                <span className="text-white font-semibold">{selectedProduct.specs.storage}</span>
              </div>
              <div className="flex justify-between border-b border-[#1E1F35] pb-1.5">
                <span className="text-slate-400">Display / Viewfinder</span>
                <span className="text-purple-300 font-semibold">{selectedProduct.specs.display}</span>
              </div>
              {selectedProduct.specs.sensor && (
                <div className="flex justify-between border-b border-[#1E1F35] pb-1.5">
                  <span className="text-slate-400">Sensor & Resolution</span>
                  <span className="text-white font-semibold">{selectedProduct.specs.sensor}</span>
                </div>
              )}
              {selectedProduct.specs.ancType && (
                <div className="flex justify-between border-b border-[#1E1F35] pb-1.5">
                  <span className="text-slate-400">ANC Architecture</span>
                  <span className="text-white font-semibold">{selectedProduct.specs.ancType}</span>
                </div>
              )}
              {selectedProduct.specs.stylusSupport && (
                <div className="flex justify-between border-b border-[#1E1F35] pb-1.5">
                  <span className="text-slate-400">Stylus / Pen Support</span>
                  <span className="text-white font-semibold">{selectedProduct.specs.stylusSupport}</span>
                </div>
              )}
            </div>
            <div className="space-y-2.5">
              <div className="flex justify-between border-b border-[#1E1F35] pb-1.5">
                <span className="text-slate-400">Battery Runtime</span>
                <span className="text-green-400 font-semibold">{selectedProduct.specs.batteryHours}</span>
              </div>
              <div className="flex justify-between border-b border-[#1E1F35] pb-1.5">
                <span className="text-slate-400">Unit Weight</span>
                <span className="text-white font-semibold">{selectedProduct.specs.weight}</span>
              </div>
              <div className="flex justify-between border-b border-[#1E1F35] pb-1.5">
                <span className="text-slate-400">Thermal / Build</span>
                <span className="text-white font-semibold">{selectedProduct.specs.thermals}</span>
              </div>
              <div className="flex justify-between border-b border-[#1E1F35] pb-1.5">
                <span className="text-slate-400">I/O Ports & Links</span>
                <span className="text-white font-semibold">{selectedProduct.specs.ports.join(', ')}</span>
              </div>
              {selectedProduct.specs.waterResistance && (
                <div className="flex justify-between border-b border-[#1E1F35] pb-1.5">
                  <span className="text-slate-400">Water Resistance</span>
                  <span className="text-white font-semibold">{selectedProduct.specs.waterResistance}</span>
                </div>
              )}
              {selectedProduct.specs.healthSensors && (
                <div className="flex justify-between border-b border-[#1E1F35] pb-1.5">
                  <span className="text-slate-400">Health Sensors</span>
                  <span className="text-white font-semibold">{selectedProduct.specs.healthSensors}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Tab Content 3: Merchants */}
      {activeTab === 'merchants' && (
        <div className="space-y-3">
          {selectedProduct.merchants.map((merchant, idx) => (
            <div
              key={idx}
              className="bg-[#0A0B1E] border border-[#1E1F35] rounded-xl p-4 flex items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-display font-bold text-sm text-white">{merchant.name}</span>
                  {merchant.isBestPrice && (
                    <span className="bg-green-500/15 border border-green-500/30 text-green-400 text-[10px] font-mono px-2 py-0.2 rounded font-bold">
                      LOWEST VERIFIED
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-400 font-mono">
                  {merchant.delivery} &bull; {selectedProduct.specs.warranty}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-right font-mono font-bold text-white text-base">
                  {formatPrice(merchant.price)}
                </div>
                <button
                  onClick={() => showNotification(`Redirecting to verified checkout on ${merchant.name}...`)}
                  className="p-2 bg-[#11122D] hover:bg-purple-600 text-slate-300 hover:text-white rounded-lg border border-[#1E1F35] transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab Content 4: Key Highlights */}
      {activeTab === 'highlights' && (
        <div className="bg-[#0A0B1E] border border-[#1E1F35] rounded-xl p-5 space-y-3">
          <h2 className="text-xs font-mono font-bold text-purple-400 uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            Verified Hardware & Performance Highlights
          </h2>
          <div className="space-y-2.5">
            {selectedProduct.keyHighlights.map((highlight, idx) => (
              <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-300 bg-[#050610] p-3 rounded-lg border border-[#1E1F35]">
                <span className="text-purple-400 font-bold font-mono">0{idx + 1}.</span>
                <span className="font-sans leading-relaxed">{highlight}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
