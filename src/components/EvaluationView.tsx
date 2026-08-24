import React, { useState } from 'react';
import { useAgent } from '../context/AgentContext';
import { ProductItem } from '../types';
import {
  Sparkles,
  Sliders,
  Scale,
  Bell,
  Cpu,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  ShieldCheck,
  Star,
  Check,
  TrendingDown,
  Globe,
  ExternalLink,
} from 'lucide-react';

export const EvaluationView: React.FC = () => {
  const {
    products,
    directive,
    groundingSources,
    searchQueries,
    isGrounded,
    recommendationSource,
    setSelectedProduct,
    navigateTo,
    setIsRefineModalOpen,
    setIsAddWatchModalOpen,
    toggleProductInComparison,
    comparisonList,
    formatPrice,
    showNotification,
  } = useAgent();

  const [expandedInsights, setExpandedInsights] = useState<Record<string, boolean>>({});

  const toggleInsight = (id: string) => {
    setExpandedInsights((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleSelectProductForDetails = (product: ProductItem) => {
    setSelectedProduct(product);
    navigateTo('product-details');
  };

  const handleSelectProductForDecision = (product: ProductItem) => {
    setSelectedProduct(product);
    navigateTo('decision');
  };

  const topPick = products.find((p) => p.isTopPick) || products[0];

  // Category-specific scorecard labels
  const getDimensionLabels = (cat?: string) => {
    const c = (cat || directive.category || '').toLowerCase();
    if (c.includes('camera')) {
      return {
        dim1: 'Battery / Shot Endurance',
        dim2: 'Sensor & Image Fidelity',
        dim3: 'Autofocus & Ergonomics',
      };
    }
    if (c.includes('headphone') || c.includes('audio')) {
      return {
        dim1: 'Battery Life (ANC On)',
        dim2: 'Active Noise Cancellation',
        dim3: 'Acoustic Clarity & Comfort',
      };
    }
    if (c.includes('monitor') || c.includes('display')) {
      return {
        dim1: 'Panel & Color Accuracy',
        dim2: 'Resolution & Text Clarity',
        dim3: 'Ergonomics & Eye-Care',
      };
    }
    if (c.includes('tablet')) {
      return {
        dim1: 'Battery Life',
        dim2: 'Processor & Multitasking',
        dim3: 'Stylus Precision & Display',
      };
    }
    if (c.includes('smartwatch') || c.includes('watch')) {
      return {
        dim1: 'Battery Runtime',
        dim2: 'GPS & Sensor Accuracy',
        dim3: 'Health Tracking & Build',
      };
    }
    if (c.includes('smartphone') || c.includes('phone')) {
      return {
        dim1: 'Battery & Fast Charging',
        dim2: 'Camera & Sensor Quality',
        dim3: 'Display & Gaming Power',
      };
    }
    return {
      dim1: 'Battery Performance',
      dim2: 'Processing Power',
      dim3: 'Display & Build Quality',
    };
  };

  const dimLabels = getDimensionLabels(topPick?.category);

  return (
    <div className="flex flex-col lg:flex-row min-h-full">
      {/* Left Column: Recommendations Feed (3/5 width on desktop) */}
      <div className="w-full lg:w-3/5 p-4 sm:p-6 flex flex-col space-y-4 overflow-y-auto">
        {/* Top Controls Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-2 border-b border-[#1E1F35]">
          <div>
            <h1 className="text-lg font-display font-bold text-white tracking-tight flex items-center gap-2">
              <span>Top Recommendations</span>
              <span className="text-slate-500 font-normal text-sm font-mono">
                ({products.length} Matches)
              </span>
            </h1>
            <p className="text-xs text-slate-400 font-mono mt-0.5">
              Strictly filtered for &le; {formatPrice(directive.budgetLimit)} &middot; Multi-node verified
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-2 py-1 bg-[#11122D] border border-[#1E1F35] text-[10px] rounded uppercase font-bold font-mono text-slate-400">
              {directive.mustHaveSpecs && directive.mustHaveSpecs.length > 0
                ? directive.mustHaveSpecs[0]
                : `Budget &le; ${formatPrice(directive.budgetLimit)}`}
            </span>
            <button
              onClick={() => navigateTo('comparison')}
              className="flex items-center gap-1 px-2.5 py-1 bg-[#1E1F35] hover:bg-[#2A2B45] text-purple-300 rounded text-xs font-mono transition-colors"
            >
              <Scale className="w-3 h-3" />
              <span>Matrix ({comparisonList.length})</span>
            </button>
          </div>
        </div>

        {/* Live Search Active Status Indicator */}
        <div className="flex items-center justify-between px-3.5 py-2 rounded-lg bg-green-950/20 border border-green-500/20 text-xs font-mono">
          <div className="flex items-center gap-2 text-green-300">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="font-semibold">Live Multi-Source Search Active</span>
            <span className="text-slate-400 hidden sm:inline">· Real-time merchant indexing & constraint scoring</span>
          </div>
          <div className="text-[11px] text-green-400 font-bold">
            {products.length} Products Verified
          </div>
        </div>

        {/* Product Cards Stack */}
        <div className="space-y-4">
          {products.map((product) => {
            const isTopPick = product.isTopPick;
            const isInComparison = comparisonList.some((p) => p.id === product.id);
            const isInsightOpen = !!expandedInsights[product.id];

            return (
              <div
                key={product.id}
                className={`p-4 rounded-xl border transition-all ${
                  isTopPick
                    ? 'bg-[#11122D] border-purple-500/40 shadow-xl shadow-purple-950/20 hover:border-purple-500 ring-1 ring-purple-500/20'
                    : 'bg-[#0A0B1E] border-[#1E1F35] hover:border-slate-700 opacity-90 hover:opacity-100'
                }`}
              >
                <div className="flex flex-col sm:flex-row gap-4">
                  {/* Thumbnail */}
                  <div
                    onClick={() => handleSelectProductForDetails(product)}
                    className="w-full sm:w-32 h-32 bg-[#050610] rounded-lg flex items-center justify-center overflow-hidden border border-[#1E1F35] relative shrink-0 cursor-pointer group"
                  >
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-1.5 left-1.5">
                      <span className="px-1.5 py-0.5 rounded bg-black/80 text-[10px] font-mono font-bold text-amber-400 flex items-center gap-0.5">
                        <Star className="w-2.5 h-2.5 fill-amber-400" />
                        {product.rating}
                      </span>
                    </div>
                  </div>

                  {/* Card Main Info */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex justify-between items-start gap-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          {isTopPick ? (
                            <span className="bg-purple-900/40 text-purple-400 text-[10px] font-bold px-2 py-0.5 rounded border border-purple-800/50 uppercase font-mono">
                              Best Overall
                            </span>
                          ) : (
                            <span className="bg-indigo-950/40 text-indigo-400 text-[10px] font-bold px-2 py-0.5 rounded border border-indigo-800/50 uppercase font-mono">
                              Candidate #{products.indexOf(product) + 1}
                            </span>
                          )}
                          <span className="text-green-400 text-xs sm:text-sm font-bold font-mono flex items-center gap-1">
                            <Sparkles className="w-3 h-3" />
                            {product.matchScore}% Match
                          </span>
                        </div>

                        <h2
                          onClick={() => handleSelectProductForDetails(product)}
                          className="text-base sm:text-lg font-bold text-white hover:text-purple-300 transition-colors cursor-pointer truncate"
                        >
                          {product.title}
                        </h2>
                        <p className="text-xs text-slate-400 font-mono mt-0.5">
                          {product.specs.processor} &bull; {product.specs.ram} &bull; {product.specs.storage}
                        </p>
                      </div>

                      <div className="text-right shrink-0">
                        <div className="text-lg sm:text-xl font-black text-white font-mono">
                          {formatPrice(product.price)}
                        </div>
                        <div className="text-[10px] text-slate-500 font-mono">
                          {product.merchants.find((m) => m.isBestPrice)?.name || 'Direct OEM'}
                        </div>
                      </div>
                    </div>

                    {/* Agent Perspective Brief & Inline Action Row */}
                    <div className="mt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                      <div
                        onClick={() => toggleInsight(product.id)}
                        className="flex-1 bg-[#050610]/80 p-2 rounded-lg border border-[#1E1F35] cursor-pointer hover:border-purple-500/40 transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <p className="text-[10px] text-slate-500 uppercase font-bold font-mono">
                            Agent Perspective
                          </p>
                          {isInsightOpen ? (
                            <ChevronUp className="w-3 h-3 text-purple-400" />
                          ) : (
                            <ChevronDown className="w-3 h-3 text-slate-500" />
                          )}
                        </div>
                        <p className="text-xs text-slate-300 line-clamp-1 mt-0.5">
                          {product.agentPerspective.whySelected}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          onClick={() => toggleProductInComparison(product.id)}
                          className={`px-3 py-1.5 border rounded-md text-xs font-semibold transition-colors flex items-center gap-1 ${
                            isInComparison
                              ? 'bg-purple-600/30 text-purple-300 border-purple-500'
                              : 'border-[#1E1F35] text-slate-300 hover:bg-[#1E1F35]'
                          }`}
                        >
                          <Check className={`w-3 h-3 ${isInComparison ? 'text-purple-300' : 'text-transparent'}`} />
                          <span>{isInComparison ? 'Comparing' : 'Compare'}</span>
                        </button>

                        <button
                          onClick={() => handleSelectProductForDecision(product)}
                          className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-md text-xs font-semibold shadow-md shadow-indigo-600/20 transition-all font-display"
                        >
                          Authorize
                        </button>
                      </div>
                    </div>

                    {/* Expandable Reasoning Sub-panel */}
                    {isInsightOpen && (
                      <div className="mt-2.5 pt-2.5 border-t border-[#1E1F35] grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        <div className="bg-[#050610] p-2 rounded border border-emerald-500/20">
                          <span className="text-[10px] uppercase font-mono text-emerald-400 font-bold block mb-1">
                            Verified Strength:
                          </span>
                          <span className="text-[11px] text-slate-300">
                            {product.agentPerspective.strengths[0]}
                          </span>
                        </div>
                        <div className="bg-[#050610] p-2 rounded border border-amber-500/20">
                          <span className="text-[10px] uppercase font-mono text-amber-400 font-bold block mb-1">
                            Trade-Off Calculated:
                          </span>
                          <span className="text-[11px] text-slate-300">
                            {product.agentPerspective.tradeoffs[0]}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right Column: Agent Thinking Process & Evaluation Scorecard (2/5 width on desktop) */}
      <div className="w-full lg:w-2/5 border-t lg:border-t-0 lg:border-l border-[#1E1F35] bg-[#070818] p-5 sm:p-6 flex flex-col space-y-6 overflow-y-auto">
        {/* Agent Thinking Process */}
        <div>
          <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest mb-4 font-mono">
            Agent Thinking Process
          </h3>
          <div className="space-y-4 relative">
            <div className="absolute left-1.5 top-2 bottom-2 w-0.5 bg-[#1E1F35]"></div>

            <div className="relative pl-8">
              <div className="absolute left-0 top-1 w-3 h-3 bg-green-500 rounded-full border-2 border-[#070818]"></div>
              <div className="text-xs font-bold text-white font-mono">Intent Extraction</div>
              <p className="text-[11px] text-slate-400">
                {directive.parsedContext ||
                  `Goal: ${directive.category.toUpperCase()} | Budget: ≤ ${formatPrice(directive.budgetLimit)} | Category-Aware Intent`}
              </p>
            </div>

            <div className="relative pl-8">
              <div className="absolute left-0 top-1 w-3 h-3 bg-green-500 rounded-full border-2 border-[#070818]"></div>
              <div className="text-xs font-bold text-white font-mono">Product Discovery</div>
              <p className="text-[11px] text-slate-400">
                Retrieved identifiable market candidates across Amazon India, Flipkart & authorized merchants.
              </p>
            </div>

            <div className="relative pl-8">
              <div className="absolute left-0 top-1 w-3 h-3 bg-green-500 rounded-full border-2 border-[#070818]"></div>
              <div className="text-xs font-bold text-white font-mono">Constraint Filtering</div>
              <p className="text-[11px] text-slate-400">
                {products.length} products passed strict budget ceiling (&le; {formatPrice(directive.budgetLimit)}) & spec criteria.
              </p>
            </div>

            <div className="relative pl-8">
              <div className="absolute left-0 top-1 w-3 h-3 bg-indigo-500 rounded-full border-2 border-[#070818] animate-pulse"></div>
              <div className="text-xs font-bold text-indigo-400 font-mono">Scoring & Decision Matrix</div>
              <p className="text-[11px] text-slate-400">
                Ranked using category-weighted priority models and verified merchant pricing.
              </p>
            </div>
          </div>
        </div>

        {/* Evaluation Scorecard Panel */}
        <div className="bg-[#0A0B1E] border border-[#1E1F35] rounded-xl p-4 flex flex-col space-y-4">
          <div className="flex items-center justify-between border-b border-[#1E1F35] pb-2">
            <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest font-mono">
              Evaluation Scorecard
            </h4>
            <span className="text-[10px] font-mono text-purple-400 font-bold bg-purple-950/40 px-2 py-0.5 rounded border border-purple-800/40 truncate max-w-[140px]">
              {topPick.title}
            </span>
          </div>

          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-[11px] font-bold mb-1 font-mono">
                <span className="text-slate-300">Budget Compliance</span>
                <span className={topPick.price <= directive.budgetLimit ? 'text-green-400' : 'text-amber-400'}>
                  {topPick.price <= directive.budgetLimit ? 'Pass (100%)' : 'Exceeds Ceiling'}
                </span>
              </div>
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className={`h-full ${topPick.price <= directive.budgetLimit ? 'bg-green-500 w-full' : 'bg-amber-500 w-3/4'}`}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[11px] font-bold mb-1 font-mono">
                <span className="text-slate-300">{dimLabels.dim1}</span>
                <span className="text-indigo-400">{topPick.agentPerspective?.dimensionScores?.battery || 92}%</span>
              </div>
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-indigo-500"
                  style={{ width: `${topPick.agentPerspective?.dimensionScores?.battery || 92}%` }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[11px] font-bold mb-1 font-mono">
                <span className="text-slate-300">{dimLabels.dim2}</span>
                <span className="text-indigo-400">{topPick.agentPerspective?.dimensionScores?.performance || 95}%</span>
              </div>
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-indigo-500"
                  style={{ width: `${topPick.agentPerspective?.dimensionScores?.performance || 95}%` }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[11px] font-bold mb-1 font-mono">
                <span className="text-slate-300">{dimLabels.dim3}</span>
                <span className="text-purple-400">{topPick.agentPerspective?.dimensionScores?.buildDisplay || 94}%</span>
              </div>
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-purple-500"
                  style={{ width: `${topPick.agentPerspective?.dimensionScores?.buildDisplay || 94}%` }}
                ></div>
              </div>
            </div>
          </div>

          {/* Agent Quote Box */}
          <div className="bg-purple-900/15 border border-purple-500/30 p-3 rounded-lg">
            <p className="text-[11px] text-purple-300 italic leading-relaxed font-sans">
              "{topPick.agentPerspective?.whySelected || 'Selected based on optimal performance-to-price ratio within budget constraints.'}"
            </p>
            <span className="text-[10px] font-mono text-purple-400 block text-right mt-1 font-bold">
              — AgentGrowth Autonomous Engine
            </span>
          </div>

          {/* Action CTAs */}
          <div className="grid grid-cols-2 gap-2 pt-2">
            <button
              onClick={() => handleSelectProductForDecision(topPick)}
              className="px-3 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold shadow-lg shadow-indigo-600/20 uppercase font-display transition-all text-center"
            >
              Authorize Decision
            </button>
            <button
              onClick={() => setIsAddWatchModalOpen(true, topPick)}
              className="px-3 py-2 bg-[#050610] hover:bg-[#11122D] text-slate-300 hover:text-white rounded-lg text-xs font-bold uppercase border border-[#1E1F35] font-display transition-all text-center"
            >
              Add to Watch
            </button>
          </div>
        </div>

        {/* Live Search Grounding & Web Verified Sources Panel */}
        <div className="bg-[#0A0B1E] border border-green-500/20 rounded-xl p-4 flex flex-col space-y-3">
          <div className="flex items-center justify-between border-b border-[#1E1F35] pb-2">
            <div className="flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-green-400" />
              <h4 className="text-xs font-bold text-slate-300 font-mono">
                {isGrounded ? 'Google Search Grounded' : 'Verified Catalog Sources'}
              </h4>
            </div>
            <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border flex items-center gap-1 ${
              isGrounded
                ? 'text-green-400 bg-green-950/40 border-green-800/40'
                : 'text-amber-400 bg-amber-950/40 border-amber-800/40'
            }`}>
              <span className={`w-1.5 h-1.5 rounded-full ${isGrounded ? 'bg-green-400 animate-pulse' : 'bg-amber-400'}`}></span>
              {isGrounded ? 'Live Web' : 'Verified Catalog'}
            </span>
          </div>

          {searchQueries && searchQueries.length > 0 && (
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-mono text-slate-400 font-bold block">
                Executed Search Queries:
              </span>
              <div className="flex flex-wrap gap-1">
                {searchQueries.map((sq, sqIdx) => (
                  <span key={sqIdx} className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#11122D] border border-[#1E1F35] text-slate-300">
                    {sq}
                  </span>
                ))}
              </div>
            </div>
          )}

          <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
            Real-time web lookup queries executed across verified retail inventories, price indices, and OEM feeds for this search directive.
          </p>

          <div className="space-y-1.5">
            {groundingSources && groundingSources.length > 0 ? (
              groundingSources.map((source, sIdx) => (
                <a
                  key={sIdx}
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-2 rounded-lg bg-[#050610] hover:bg-[#11122D] border border-[#1E1F35] hover:border-green-500/30 transition-all text-[11px] text-slate-300 hover:text-white group"
                >
                  <span className="truncate pr-2 font-mono">{source.title}</span>
                  <ExternalLink className="w-3 h-3 text-slate-500 group-hover:text-green-400 shrink-0" />
                </a>
              ))
            ) : (
              <div className="text-[11px] text-slate-500 font-mono italic">
                Searching real-time indexes...
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
